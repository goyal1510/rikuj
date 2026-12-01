// Disposable proof database ONLY. Staged pre-guard fixtures are not a production bootstrap implementation.
import {newRecordUuid} from '@rikuj/database/identifiers';

export async function seedGuardFixtures(client) {
  const ids=new Map();const id=key=>{if(!ids.has(key))ids.set(key,newRecordUuid());return ids.get(key);};
  const prefixes={'platform.identifier_namespaces':'NSP','platform.record_kinds':'RKT','platform.identifier_counters':'SEQ',
    'reference.code_sets':'CST','reference.code_set_versions':'CSV','reference.code_values':'CVL','iam.actors':'ACT',
    'platform.record_references':'REF','platform.logical_operations':'OPR','platform.data_spaces':'DSP','organisation.parties':'PTY','identity.persons':'PER'};
  const versions={};const counters=new Map();
  for(const key of ['namespace_code','record_kind_prefix','actor_state','actor_kind','record_origin','party_kind','party_record_state','identity_state'])versions[key]=id('version:'+key);
  const common=(table,key,namespace='SYS')=>{
    const pair=namespace+':'+table;const seq=(counters.get(pair)??0)+1;counters.set(pair,seq);
    return {id:id(key),created_by:id('actor'),updated_by:id('actor'),identifier_namespace_id:id('namespace:'+namespace),
      public_sequence:String(seq),public_id:namespace+'-'+prefixes[table]+'-'+String(seq).padStart(8,'0')};
  };
  const quote=n=>'"'+n.replaceAll('"','""')+'"';
  await client.begin(async q=>{
    await q.unsafe('SET CONSTRAINTS ALL DEFERRED');
    const insert=async(table,row)=>q.unsafe('insert into '+table.split('.').map(quote).join('.')+' ('+Object.keys(row).map(quote).join(',')+') values ('+Object.keys(row).map((_,i)=>'$'+(i+1)).join(',')+')',Object.values(row));
    for(const ns of ['SYS','RVP','SUN'])await insert('platform.identifier_namespaces',{...common('platform.identifier_namespaces','namespace:'+ns),namespace_code:ns,data_space_id:ns==='SYS'?null:id('space:'+ns),namespace_code_version_id:versions.namespace_code});
    for(const [table,prefix]of Object.entries(prefixes))await insert('platform.record_kinds',{...common('platform.record_kinds','kind:'+table),kind_key:table,prefix_code:prefix,schema_name:table.split('.')[0],table_name:table.split('.')[1],contract_revision:'test-only-v1',enabled_at:'2026-01-01T00:00:00Z',prefix_code_version_id:versions.record_kind_prefix});
    const values={namespace_code:['SYS','RVP','SUN'],record_kind_prefix:Object.values(prefixes),actor_state:['active','disabled'],actor_kind:['service'],record_origin:['local_entry'],party_kind:['organisation'],party_record_state:['active'],identity_state:['provisional']};
    for(const [set,codes]of Object.entries(values)){
      await insert('reference.code_sets',{...common('reference.code_sets','set:'+set),set_key:set,display_name:'Local test '+set,purpose:'Disposable common-guard proof only'});
      await insert('reference.code_set_versions',{...common('reference.code_set_versions','version:'+set),code_set_id:id('set:'+set),version_number:1,published_at:'2026-01-01T00:00:00Z',source_description:'Explicit fictional local test configuration'});
      for(const [i,code]of codes.entries())await insert('reference.code_values',{...common('reference.code_values','value:'+set+':'+code),code_set_version_id:versions[set],code,display_label:code,sort_order:i});
    }
    const root=async(key,table,namespace,space)=>{
      const row={...common('platform.record_references','root:'+key,namespace),data_space_id:space,target_kind_key:table};await insert('platform.record_references',row);return row.id;
    };
    for(const [key,state]of [['actor','active'],['actor-two','active'],['actor-disabled','disabled']]){
      const reference=await root(key,'iam.actors','SYS',null);
      await insert('iam.actors',{...common('iam.actors',key),actor_label:'Fictional local '+key,actor_kind_code:'service',actor_kind_code_version_id:versions.actor_kind,
        actor_state_code:state,actor_state_code_version_id:versions.actor_state,record_origin_code:'local_entry',record_origin_code_version_id:versions.record_origin,
        service_identity_ref:'local-test:'+key,record_reference_id:reference,reference_kind_key:'iam.actors'});
    }
    for(const ns of ['RVP','SUN']){
      const partyRoot=await root('party:'+ns,'organisation.parties',ns,id('space:'+ns));
      await insert('organisation.parties',{...common('organisation.parties','party:'+ns,ns),data_space_id:id('space:'+ns),record_origin_code:'local_entry',record_origin_code_version_id:versions.record_origin,
        party_kind_code:'organisation',party_kind_code_version_id:versions.party_kind,recorded_name:'Fictional '+ns,party_record_state_code:'active',party_record_state_code_version_id:versions.party_record_state,
        record_reference_id:partyRoot,reference_kind_key:'organisation.parties'});
      const spaceRoot=await root('space:'+ns,'platform.data_spaces',ns,id('space:'+ns));
      await insert('platform.data_spaces',{...common('platform.data_spaces','space:'+ns,ns),space_label:'Fictional '+ns,operator_party_id:id('party:'+ns),record_reference_id:spaceRoot,reference_kind_key:'platform.data_spaces'});
    }
    // Existing open operations exercise the low-level context helper; idempotent tests create their own new operations.
    for(const [key,actor,ns]of [['operation','actor','RVP'],['operation-two','actor-two','RVP'],['operation-global','actor','SYS']]){
      const ref=await root(key,'platform.logical_operations',ns,ns==='SYS'?null:id('space:'+ns));
      await insert('platform.logical_operations',{...common('platform.logical_operations',key,ns),data_space_id:ns==='SYS'?null:id('space:'+ns),acting_actor_id:id(actor),command_key:'test.records.write',
        idempotency_key:'seed:'+key,input_contract_revision:'test-v1',input_digest:Buffer.alloc(32,1),record_reference_id:ref,reference_kind_key:'platform.logical_operations'});
    }
    for(const [pair,last]of [...counters.entries()]) {
      const [ns,...parts]=pair.split(':');const table=parts.join(':');
      if(table==='platform.identifier_counters')continue;
      await insert('platform.identifier_counters',{...common('platform.identifier_counters','counter:'+pair),data_space_id:ns==='SYS'?null:id('space:'+ns),allocating_namespace_id:id('namespace:'+ns),record_kind_id:id('kind:'+table),last_issued_value:pair==='SYS:platform.logical_operations'?'9223372036854775807':String(last)});
    }
    await q`update organisation.parties set updated_at='2100-01-01T00:00:00Z' where id=${id('party:RVP')}::uuid`;
  });
  return {id:key=>ids.get(key),versions,prefixes,context:{actorId:id('actor'),operationId:id('operation'),commandKey:'test.records.write',dataSpaceId:id('space:RVP')}};
}
