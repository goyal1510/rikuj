import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {withLocalMaintenance} from '@rikuj/database/local-maintenance';
import {withWriteContext,allocateRecordIds,executeIdempotentWrite} from '@rikuj/database/writes';
import {newRecordUuid} from '@rikuj/database/identifiers';
import {withProofDatabase} from './proof-database.mjs';
import {seedGuardFixtures} from './guard-fixtures.mjs';
import {checkMigrationFiles} from './migration-files.mjs';
import {physicalProbes} from './structure-probes.mjs';
const manifest=JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json','utf8'));
let stage='fixture';const cases=[];const pass=name=>cases.push(name);
const expectFailure=async(work,code)=>{
  let failed=false;try{await work();}catch(error){if(code)assert.equal(error.code??error.cause?.code,code);failed=true;}
  assert.ok(failed,'Expected rejection');
};
try {
  await withProofDatabase(async client=>{
    const native=await physicalProbes(client,manifest.tables);
    const fixture=await seedGuardFixtures(client);return {native,fixture};
  },async(connection,{native,fixture:f})=>withLocalMaintenance(connection,async client=>{
    await client`select setval('platform.sys_counter_public_sequence',(select max(public_sequence) from platform.identifier_counters),true)`;
    const inContext=work=>withWriteContext(client,f.context,work);
    const insertParty=async(tx,name='Fictional new organisation',overrides={})=>{
      const [root,party]=await allocateRecordIds(tx,[{namespaceId:f.id('namespace:RVP'),kindKey:'platform.record_references'},{namespaceId:f.id('namespace:RVP'),kindKey:'organisation.parties'}]);
      await tx.sql`insert into platform.record_references ${tx.sql({...root,data_space_id:f.id('space:RVP'),target_kind_key:'organisation.parties'})}`;
      const row={...party,data_space_id:f.id('space:RVP'),record_origin_code:'local_entry',record_origin_code_version_id:f.versions.record_origin,
        party_kind_code:'organisation',party_kind_code_version_id:f.versions.party_kind,recorded_name:name,party_record_state_code:'active',party_record_state_code_version_id:f.versions.party_record_state,
        record_reference_id:root.id,reference_kind_key:'organisation.parties',...overrides};
      const [saved]=await tx.sql`insert into organisation.parties ${tx.sql(row)} returning *`;
      return {party:saved,root};
    };
    stage='insert';
    const saved=await inContext(tx=>insertParty(tx,undefined,{created_by:f.id('actor-two'),updated_by:f.id('actor-two'),created_at:'2020-01-01',updated_at:'2020-01-01'}));
    assert.equal(saved.party.created_by,f.id('actor'));assert.equal(saved.party.updated_by,f.id('actor'));assert.equal(saved.party.created_at,saved.party.updated_at);assert.equal(saved.party.row_version,'1');pass('database_stamps_actual_writer_time');
    assert.match(saved.party.public_id,/^RVP-PTY-\d{8,}$/);pass('registered_public_reference');
    stage='updates';
    const second={...f.context,actorId:f.id('actor-two'),operationId:f.id('operation-two')};
    await withWriteContext(client,second,tx=>tx.sql`update organisation.parties set recorded_name='Fictional correction' where id=${saved.party.id}::uuid`);
    const [changed]=await client`select * from organisation.parties where id=${saved.party.id}::uuid`;
    assert.equal(changed.created_by,f.id('actor'));assert.equal(changed.updated_by,f.id('actor-two'));assert.equal(changed.row_version,'2');assert.ok(changed.updated_at>=changed.created_at);pass('update_preserves_creation_advances_revision');
    await inContext(tx=>tx.sql`update organisation.parties set recorded_name=recorded_name,updated_by=${f.id('actor')}::uuid,updated_at='2100-01-01' where id=${saved.party.id}::uuid`);
    const [noop]=await client`select updated_by,updated_at,row_version from organisation.parties where id=${saved.party.id}::uuid`;
    assert.deepEqual(noop,{updated_by:changed.updated_by,updated_at:changed.updated_at,row_version:changed.row_version});pass('no_op_preserves_last_change');
    for(const [field,value]of Object.entries({id:newRecordUuid(),public_id:'RVP-PTY-99999999',identifier_namespace_id:f.id('namespace:SUN'),public_sequence:'99999999',created_at:'2020-01-01',created_by:f.id('actor-two'),row_version:'999'})){
      await expectFailure(()=>inContext(tx=>tx.sql`update organisation.parties set ${tx.sql({[field]:value})} where id=${saved.party.id}::uuid`),'23514');
    }pass('seven_immutable_identity_creation_revision_fields');
    await expectFailure(()=>client`update organisation.parties set recorded_name='forbidden' where id=${saved.party.id}::uuid`,'42501');pass('context_does_not_leak_after_commit');
    await expectFailure(()=>withWriteContext(client,{...f.context,actorId:newRecordUuid()},tx=>tx.sql`select 1`),'42501');
    await expectFailure(()=>withWriteContext(client,{...f.context,actorId:f.id('actor-disabled')},tx=>tx.sql`select 1`),'42501');pass('missing_and_disabled_actor_rejected');
    await expectFailure(()=>withWriteContext(client,{...f.context,operationId:newRecordUuid()},tx=>tx.sql`update organisation.parties set recorded_name='no operation' where id=${saved.party.id}::uuid`),'42501');pass('missing_operation_rejected_at_commit');
    await expectFailure(()=>withWriteContext(client,{...f.context,operationId:f.id('operation-two')},tx=>tx.sql`update organisation.parties set recorded_name='wrong writer' where id=${saved.party.id}::uuid`),'42501');pass('operation_principal_mismatch');
    await expectFailure(()=>inContext(tx=>tx.sql`delete from organisation.parties where id=${saved.party.id}::uuid`),'42501');
    await expectFailure(()=>inContext(tx=>tx.sql.unsafe('TRUNCATE organisation.parties CASCADE')),'42501');pass('delete_and_truncate_rejected');
    await expectFailure(()=>inContext(tx=>insertParty(tx,'wrong issuer',{identifier_namespace_id:f.id('namespace:SUN'),public_id:'SUN-PTY-99999998',public_sequence:'99999998'})),'23514');pass('issuer_and_business_scope_mismatch');
    await expectFailure(()=>inContext(tx=>insertParty(tx,'wrong format',{public_id:'RVP-PTY-2'})),'23514');pass('noncanonical_public_id_rejected_at_commit');
    await expectFailure(()=>inContext(tx=>insertParty(tx,'unallocated number',{public_id:'RVP-PTY-99999999',public_sequence:'99999999'})),'23514');pass('canonical_but_unallocated_number_rejected');
    await expectFailure(()=>inContext(tx=>insertParty(tx,'wrong UUID',{id:'00000000-0000-4000-8000-000000000001'})),'23514');pass('uuid_v4_rejected_with_valid_context');
    await inContext(tx=>tx.sql`update organisation.parties set recorded_name='Fictional clock check' where id=${f.id('party:RVP')}::uuid`);
    const [clock]=await client`select updated_at from organisation.parties where id=${f.id('party:RVP')}::uuid`;
    assert.ok(clock.updated_at.startsWith('2100-01-01'));pass('clock_regression_does_not_backdate');
    stage='rollback';
    const [before]=await client`select last_issued_value from platform.identifier_counters where allocating_namespace_id=${f.id('namespace:RVP')}::uuid and record_kind_id=${f.id('kind:organisation.parties')}::uuid`;
    await expectFailure(()=>inContext(async tx=>{await insertParty(tx,'rolled back');throw Error('intended rollback');}));
    const [after]=await client`select last_issued_value from platform.identifier_counters where allocating_namespace_id=${f.id('namespace:RVP')}::uuid and record_kind_id=${f.id('kind:organisation.parties')}::uuid`;
    assert.equal(after.last_issued_value,before.last_issued_value);pass('unexposed_allocation_and_record_rollback_together');
    await expectFailure(()=>client`update organisation.parties set recorded_name='leaked actor' where id=${saved.party.id}::uuid`,'42501');pass('context_does_not_leak_after_rollback');
    stage='global-counter';
    const global={...f.context,operationId:f.id('operation-global'),dataSpaceId:null};
    await withWriteContext(client,global,async tx=>{
      const [identity]=await allocateRecordIds(tx,[{namespaceId:f.id('namespace:SYS'),kindKey:'reference.code_sets'}]);
      await tx.sql`insert into reference.code_sets ${tx.sql({...identity,set_key:'local_test_new',display_name:'Local test',purpose:'Disposable proof'})}`;
    });
    const globals=await client`select data_space_id from platform.identifier_counters where allocating_namespace_id=${f.id('namespace:SYS')}::uuid`;
    assert.ok(globals.length&&globals.every(r=>r.data_space_id===null));pass('SYS_counter_has_no_fabricated_business');
    stage='format-and-exhaustion';
    const formatted=await client`select platform.format_public_id('RVP','PAT',100000000::bigint) as grown,platform.format_public_id('RVP','PAT',9007199254740993::bigint) as exact`;
    assert.equal(formatted[0].grown,'RVP-PAT-100000000');assert.equal(formatted[0].exact,'RVP-PAT-9007199254740993');pass('width_growth_and_exact_large_numbers');
    await expectFailure(()=>withWriteContext(client,global,tx=>allocateRecordIds(tx,[{namespaceId:f.id('namespace:SYS'),kindKey:'platform.logical_operations'}])),'22003');pass('controlled_bigint_exhaustion_without_wrap');
    await expectFailure(()=>inContext(tx=>tx.sql`update platform.identifier_counters set last_issued_value=0 where allocating_namespace_id=${f.id('namespace:RVP')}::uuid`),'23514');pass('counter_rewind_rejected');
    stage='concurrency';
    const concurrent=await Promise.all(Array.from({length:8},(_,index)=>withLocalMaintenance(connection,c=>withWriteContext(c,f.context,tx=>insertParty(tx,'Fictional concurrent '+index)),'rikuj_replay_verification')));
    assert.equal(new Set(concurrent.map(x=>x.party.public_id)).size,8);pass('eight_independent_connections_allocate_distinct_numbers');
    const fresh=await Promise.all(Array.from({length:8},(_,index)=>withLocalMaintenance(connection,c=>withWriteContext(c,f.context,async tx=>{
      const [person,root]=await allocateRecordIds(tx,[{namespaceId:f.id('namespace:RVP'),kindKey:'identity.persons'},{namespaceId:f.id('namespace:RVP'),kindKey:'platform.record_references'}]);
      await tx.sql`insert into platform.record_references ${tx.sql({...root,data_space_id:f.id('space:RVP'),target_kind_key:'identity.persons'})}`;
      await tx.sql`insert into identity.persons ${tx.sql({...person,data_space_id:f.id('space:RVP'),identity_state_code:'provisional',identity_state_code_version_id:f.versions.identity_state,display_name:'Fictional '+index,record_reference_id:root.id,reference_kind_key:'identity.persons'})}`;
      return person.public_id;
    }),'rikuj_replay_verification')));
    assert.equal(new Set(fresh).size,8);
    const [freshCounter]=await client`select count(*)::integer as count,max(last_issued_value)::text as high_water from platform.identifier_counters where allocating_namespace_id=${f.id('namespace:RVP')}::uuid and record_kind_id=${f.id('kind:identity.persons')}::uuid`;
    assert.equal(freshCounter.count,1);assert.equal(freshCounter.high_water,'8');pass('concurrent_first_counter_creation_has_one_owner');
    stage='idempotency';
    const operation={actorId:f.id('actor'),dataSpaceId:f.id('space:RVP'),namespaceId:f.id('namespace:RVP'),commandKey:'test.create.party',idempotencyKey:'one-intended-effect',inputDigest:'a'.repeat(64),inputContractRevision:'test-v1'};
    let effects=0;
    const effect=async tx=>{effects++;const created=await insertParty(tx,'Fictional idempotent result');return {resultReferenceId:created.root.id,outcomeKey:'recorded'};};
    const receipts=await Promise.all(Array.from({length:2},()=>withLocalMaintenance(connection,c=>executeIdempotentWrite(c,operation,effect),'rikuj_replay_verification')));
    assert.equal(effects,1);assert.equal(receipts[0].operationId,receipts[1].operationId);assert.equal(receipts.filter(r=>r.replayed).length,1);pass('concurrent_same_key_creates_one_effect');
    const retry=await executeIdempotentWrite(client,operation,effect);assert.ok(retry.replayed);assert.equal(effects,1);pass('committed_retry_returns_same_result');
    await expectFailure(()=>executeIdempotentWrite(client,{...operation,inputDigest:'b'.repeat(64)},effect));assert.equal(effects,1);pass('changed_input_under_same_key_conflicts');
    const failedKey={...operation,idempotencyKey:'retry-after-rollback'};
    await expectFailure(()=>executeIdempotentWrite(client,failedKey,async tx=>{await insertParty(tx,'Must roll back');throw Error('intended rollback');}));
    const recovered=await executeIdempotentWrite(client,failedKey,async tx=>{const row=await insertParty(tx,'Fictional recovery');return {resultReferenceId:row.root.id,outcomeKey:'recorded'};});
    assert.equal(recovered.replayed,false);pass('failed_command_retries_without_an_orphan_operation');
    await expectFailure(()=>inContext(tx=>tx.sql`update platform.identifier_namespaces set namespace_code='BAD' where id=${f.id('namespace:RVP')}::uuid`),'23514');pass('issued_namespace_code_is_permanent');
    await inContext(tx=>tx.sql`update platform.identifier_namespaces set retired_at=statement_timestamp() where id=${f.id('namespace:RVP')}::uuid`);
    await expectFailure(()=>inContext(tx=>allocateRecordIds(tx,[{namespaceId:f.id('namespace:RVP'),kindKey:'identity.persons'}])),'23514');
    await expectFailure(()=>inContext(tx=>tx.sql`update platform.identifier_namespaces set retired_at=null where id=${f.id('namespace:RVP')}::uuid`),'23514');pass('retired_namespace_cannot_issue_or_reopen');
    const invoker=await client`select bool_and(not prosecdef) as safe from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='platform' and p.proname in ('guard_common_record','guard_public_identity','guard_write_operation','allocate_public_number','require_write_actor','format_public_id')`;
    assert.ok(invoker[0].safe);pass('all_technical_functions_are_invoker_security');
    const report={date:new Date().toISOString(),status:'pass',migrationHashes:(await checkMigrationFiles()).migrations.map(row=>row.hash),cases,nativeProbes:native,fixtureScope:'new disposable local database, no Auth subjects, staged pre-guard synthetic metadata only',runtimeWritesEnabled:false,limits:'Technical guards/allocator/idempotent command primitive only. No real first-actor bootstrap, authentication, positive business/facility permissions, domain guards or workload certification.'};
    await writeFile('docs/architecture/database/platform/common-guards-verification.json',JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({status:'pass',cases:cases.length,concurrentConnections:8,idempotentEffects:effects}));
  },'rikuj_replay_verification'));
}catch(error){
  await writeFile('docs/architecture/database/platform/common-guards-verification.json',JSON.stringify({status:'fail',stage,passedCases:cases,code:error.code??error.cause?.code,runtimeWritesEnabled:false},null,2)+'\n');
  console.error(JSON.stringify({status:'fail',stage,code:error.code??error.cause?.code,type:error.name,frames:error.stack?.split('\n').slice(1,3)}));process.exitCode=1;
}
