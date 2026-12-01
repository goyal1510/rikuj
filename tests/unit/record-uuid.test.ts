import { expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
const entry=new URL('../../packages/integrations/database/src/identifiers.ts',import.meta.url).href;
function server(source:string) {
  const child=spawnSync(process.execPath,['--conditions=react-server','--input-type=module','-e',"const {newRecordUuid,requireRecordUuid}=await import(process.argv[1]);"+source,entry],{encoding:'utf8',timeout:10000});
  expect(child.status).toBe(0);return JSON.parse(child.stdout);
}
it('generates valid distinct UUIDv7 values under repeated and regressing clocks',()=>{
  const result=server("const original=Date.now;let ids=[];let rejects=0;try{Date.now=()=>1796120000000;ids=Array.from({length:1000},()=>newRecordUuid());Date.now=()=>1796119000000;ids.push(...Array.from({length:100},()=>newRecordUuid()));for(const id of ids)requireRecordUuid(id);for(const bad of ['00000000-0000-4000-8000-000000000001','not-an-id']){try{requireRecordUuid(bad)}catch{rejects++}}}finally{Date.now=original}process.stdout.write(JSON.stringify({ids,rejects}));");
  expect(new Set(result.ids).size).toBe(1100);expect(result.rejects).toBe(2);
  for(const id of result.ids)expect(id).toMatch(/^[a-f0-9]{8}-[a-f0-9]{4}-7[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
});
it('observes distinct identifiers across independent generator processes',()=>{
  const batches=Array.from({length:2},()=>server("process.stdout.write(JSON.stringify(Array.from({length:500},()=>newRecordUuid())));"));
  expect(new Set(batches.flat()).size).toBe(1000);
});
