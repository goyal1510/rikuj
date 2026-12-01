import 'server-only';
import type { Sql, TransactionSql } from 'postgres';
import { newRecordUuid, requireRecordUuid } from './identifiers.ts';

const transactionBrand = Symbol('attributed-transaction');
export type WriteContext = Readonly<{ actorId: string; operationId: string; commandKey: string; dataSpaceId: string | null }>;
export type WriteTransaction = Readonly<{ sql: TransactionSql; context: WriteContext; [transactionBrand]: true }>;

/** Technical attribution, NOT Auth verification/permission evaluation. Never expose SQL or this context setter to clients. */
export async function withWriteContext<T>(client: Sql, context: WriteContext, work: (transaction: WriteTransaction) => Promise<T>): Promise<T> {
  requireRecordUuid(context.actorId); requireRecordUuid(context.operationId);
  if (context.dataSpaceId) requireRecordUuid(context.dataSpaceId);
  if (!/^[a-z][a-z0-9_.:-]{2,159}$/.test(context.commandKey)) throw new Error('Invalid operation key');
  const captured = Object.freeze({ ...context });
  return client.begin(async query => {
    await query`select set_config('rikuj.actor_id',${captured.actorId},true),set_config('rikuj.operation_id',${captured.operationId},true),set_config('rikuj.command_key',${captured.commandKey},true),set_config('rikuj.data_space_id',${captured.dataSpaceId ?? ''},true)`;
    await query`select platform.require_write_actor()`;
    return work(Object.freeze({ sql:query,context:captured,[transactionBrand]:true as const }));
  }) as Promise<T>;
}

export type AllocationRequest = Readonly<{ namespaceId: string; kindKey: string }>;
export type RecordIdentity = Readonly<{ id: string; public_id: string; identifier_namespace_id: string; public_sequence: string }>;

/** Allocate a whole command's identities in stable lock order. Caller must check durable idempotency FIRST and insert before commit. */
export async function allocateRecordIds(transaction: WriteTransaction, requests: readonly AllocationRequest[]): Promise<RecordIdentity[]> {
  if (transaction[transactionBrand] !== true || requests.length > 1000) throw new Error('Invalid allocation context');
  const results: RecordIdentity[] = [];
  const ordered = requests.map((request,index) => ({...request,index})).sort((a,b) =>
    a.namespaceId.localeCompare(b.namespaceId,'en') || a.kindKey.localeCompare(b.kindKey,'en') || a.index-b.index);
  for (const request of ordered) {
    requireRecordUuid(request.namespaceId);
    if (!/^[a-z_]+\.[a-z_0-9]+$/.test(request.kindKey)) throw new Error('Invalid registered kind');
    const [row] = await transaction.sql`select * from platform.allocate_public_number(${request.namespaceId}::uuid,${request.kindKey},${newRecordUuid()}::uuid)`;
    if (!row) throw new Error('No public number allocated');
    results[request.index] = {id:newRecordUuid(),public_id:String(row.public_id),identifier_namespace_id:request.namespaceId,public_sequence:String(row.public_sequence)};
  }
  return results;
}

type OperationInput = Omit<WriteContext,'operationId'> & { namespaceId:string; idempotencyKey:string; inputDigest:string; inputContractRevision:string };
type OperationResult = {resultReferenceId:string | null; outcomeKey:string};
/** One committed effect under a stable key. Input digests come from the owning command's canonical validated input. */
export async function executeIdempotentWrite(client: Sql, input: OperationInput, work: (transaction:WriteTransaction) => Promise<OperationResult>) {
  requireRecordUuid(input.namespaceId);
  if (!/^[a-f0-9]{64}$/.test(input.inputDigest) || !input.idempotencyKey.trim() || input.idempotencyKey.length>200 || !input.inputContractRevision.trim()) throw new Error('Invalid idempotent operation input');
  return withWriteContext(client,{actorId:input.actorId,operationId:newRecordUuid(),commandKey:input.commandKey,dataSpaceId:input.dataSpaceId},async transaction => {
    const q=transaction.sql;
    const lock=JSON.stringify([input.namespaceId,input.actorId,input.commandKey,input.idempotencyKey]);
    await q`select pg_advisory_xact_lock(hashtextextended(${lock},0))`;
    const [existing]=await q`select id,input_digest,input_contract_revision,data_space_id,completed_at,result_reference_id,safe_outcome_key from platform.logical_operations
      where identifier_namespace_id=${input.namespaceId}::uuid and acting_actor_id=${input.actorId}::uuid and command_key=${input.commandKey} and idempotency_key=${input.idempotencyKey}`;
    if (existing) {
      if (!Buffer.isBuffer(existing.input_digest) || existing.input_digest.toString('hex')!==input.inputDigest
        || existing.input_contract_revision!==input.inputContractRevision || existing.data_space_id!==input.dataSpaceId) throw new Error('Idempotency input conflict');
      if (!existing.completed_at) throw new Error('Operation requires explicit reconciliation');
      return {operationId:String(existing.id),resultReferenceId:existing.result_reference_id as string|null,outcomeKey:String(existing.safe_outcome_key),replayed:true};
    }
    const [reference,identity]=await allocateRecordIds(transaction,[{namespaceId:input.namespaceId,kindKey:'platform.record_references'},{namespaceId:input.namespaceId,kindKey:'platform.logical_operations'}]);
    if (!reference || !identity) throw new Error('Missing operation allocation');
    await q`insert into platform.record_references ${q({...reference,data_space_id:input.dataSpaceId,target_kind_key:'platform.logical_operations'})}`;
    await q`insert into platform.logical_operations ${q({...identity,id:transaction.context.operationId,data_space_id:input.dataSpaceId,acting_actor_id:input.actorId,
      command_key:input.commandKey,idempotency_key:input.idempotencyKey,input_contract_revision:input.inputContractRevision,input_digest:Buffer.from(input.inputDigest,'hex'),
      record_reference_id:reference.id,reference_kind_key:'platform.logical_operations'})}`;
    const result=await work(transaction);
    if (!/^[a-z][a-z0-9_.:-]{1,159}$/.test(result.outcomeKey)) throw new Error('Invalid safe operation outcome');
    if (result.resultReferenceId) {
      requireRecordUuid(result.resultReferenceId);
      const rows=await q`select 1 from platform.record_references where id=${result.resultReferenceId}::uuid and data_space_id is not distinct from ${input.dataSpaceId}::uuid`;
      if (!rows.length) throw new Error('Result reference scope mismatch');
    }
    await q`update platform.logical_operations set completed_at=statement_timestamp(),result_reference_id=${result.resultReferenceId}::uuid,safe_outcome_key=${result.outcomeKey} where id=${transaction.context.operationId}::uuid`;
    return {operationId:transaction.context.operationId,...result,replayed:false};
  });
}
