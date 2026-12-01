"""Approved-spec to maintained Drizzle mapping renderer; never writes migration SQL."""
from pathlib import Path
import json,re,hashlib
ROOT=Path(__file__).resolve().parents[4]
SPEC=ROOT/'docs/architecture/database/platform/specification.json'
OUT=ROOT/'packages/integrations/database/src/schema'

def ident(s):
    if not re.fullmatch(r'[a-z][a-z0-9_]*',s):raise ValueError('Invalid installed identifier')
    return '"'+s+'"'
def expression(t,c):
    r=c['rule']; names={x['name']:x for x in t['columns']}
    if r=='id has UUID version 7 and RFC variant; no nil/default v4 local primary ID':return '(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128'
    if r=='public_sequence > 0 AND row_version > 0 AND updated_at >= created_at':return r
    if re.fullmatch(r'\([a-z_]+ IS NULL\) = \([a-z_]+ IS NULL\)',r):return r
    if re.fullmatch(r"reference_kind_key = '[a-z_]+\.[a-z_0-9]+'",r):return r
    if re.fullmatch(r'[a-z_]+ > 0',r):return r
    if r=='octet_length(input_digest) = 32 AND char_length(idempotency_key) BETWEEN 1 AND 128':return r
    m=re.fullmatch(r'btrim\(([a-z_]+)\) <> empty string',r)
    if m:return 'btrim('+ident(m[1])+ ") <> ''"
    m=re.match(r'([a-z_]+) is NULL or trimmed nonblank;',r)
    if m:return ident(m[1])+" IS NULL OR btrim("+ident(m[1])+") <> ''"
    m=re.match(r'([a-z_]+) (?:IS NULL OR isfinite\([a-z_]+\)|is NULL or finite)',r)
    if m:
        col=names[m[1]];q=ident(col['name'])
        if col['type'].startswith('numeric'):return q+" IS NULL OR "+q+" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)"
        if col['type']=='date' or col['type'].startswith('timestamptz'):return q+' IS NULL OR isfinite('+q+')'
    m=re.match(r'If both known, ([a-z_]+) > ([a-z_]+) for the selected half-open local period\.',r)
    if m:return f'{ident(m[1])} IS NULL OR {ident(m[2])} IS NULL OR {ident(m[1])} > {ident(m[2])}'
    return None

def default(c):
    d=c.get('default')
    if d is None:return None
    if d in ['0','1']:return d
    if d=='statement_timestamp() (guard re-stamps)':return 'statement_timestamp()'
    if d=="nullif(current_setting('rikuj.actor_id', true), '')::uuid (guard verifies)":return "nullif(current_setting('rikuj.actor_id', true), '')::uuid"
    raise ValueError('Unreviewed default')

def predicate(t,i):
    p=i.get('predicate')
    if not p:return ''
    allowed=set(x['name'] for x in t['columns'])|{'IS','NOT','NULL','AND','OR'}
    stripped=re.sub(r"'confirmed'",'',p)
    if re.search(r"[^a-zA-Z0-9_\s()=]",stripped) or any(x not in allowed for x in re.findall('[a-zA-Z_][a-zA-Z_0-9]*',stripped)):raise ValueError('Unsupported index predicate: '+p)
    return p

def builder(c):
    n=c['name'];typ=c['type'];q=json.dumps(n)
    if typ=='uuid':s=f'uuid({q})'
    elif typ=='text':s=f'text({q})'
    elif typ=='bigint':s=f'bigintString({q})'
    elif typ=='integer':s=f'integer({q})'
    elif typ=='boolean':s=f'boolean({q})'
    elif typ=='text[]':s=f'text({q}).array()'
    elif typ=='bytea':s=f'bytea({q})'
    elif typ=='jsonb':s=f'jsonb({q}).$type<unknown>()'
    elif typ=='date':s=f'date({q}, {{ mode: "string" }})'
    elif typ=='timestamptz(6)':s=f'timestamp({q}, {{ withTimezone: true, precision: 6, mode: "string" }})'
    elif typ=='numeric':s=f'numeric({q})'
    elif typ.startswith('numeric('):
        p,scale=re.findall(r'\d+',typ);s=f'numeric({q}, {{ precision: {p}, scale: {scale} }})'
    else:raise ValueError('Unknown column type: '+typ)
    if not c['nullable']:s+='.notNull()'
    if default(c) is not None:s+='.default(sql.raw('+json.dumps(default(c))+'))'
    return s

def render():
    spec=json.loads(SPEC.read_text());tables=spec['tables'];schemas=sorted({t['name'].split('.')[0] for t in tables});sqls={};outputs={};pending=[];mapped=[]
    groups=sorted({t['document'].split('/')[-1].removesuffix('.md') for t in tables})
    common=next(t for t in tables if t['name']=='iam.actors')['columns'][:9]
    imports='import { uuid, text, timestamp, date, integer, boolean, numeric, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";\nimport { sql } from "drizzle-orm";\n'
    outputs['namespaces.ts']='import { pgSchema } from "drizzle-orm/pg-core";\n'+''.join('export const '+n+'Schema = pgSchema('+json.dumps(n)+');\n' for n in schemas)
    outputs['common.ts']='import { uuid, text, timestamp, customType } from "drizzle-orm/pg-core";\nimport { sql } from "drizzle-orm";\n'+'''// Lossless bigint values remain strings; application DTOs never receive float money.
export const bigintString = customType<{ data: string; driverData: string }>({ dataType: () => 'bigint' });
export const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'bytea' });
// Fresh column builders on each call: Drizzle builders are mutable table state.
export function commonColumns() { return {
'''+''.join('  '+c['name']+': '+builder(c)+',\n' for c in common)+'}; }\n'
    for group in groups:
        for t in [x for x in tables if x['document'].split('/')[-1]==group+'.md']:
            schema,name=t['name'].split('.');checks=[]
            for c in t['constraints']:
                if c['kind']=='primary key':continue
                expr=expression(t,c) if c['kind']=='check' else None
                if expr:
                    checks.append((c,expr))
                else:pending.append({'table':t['name'],'name':c['name'],'kind':c['kind'],'rule':c['rule'],'status':'not fully certified; partial common guards tracked separately; runtime writes disabled'})
            var=''.join(part.title() if j else part for j,part in enumerate(name.split('_')))
            extra=['primaryKey({ name: '+json.dumps(next(c for c in t['constraints'] if c['kind']=='primary key')['name'])+', columns: [t.id] })']
            for i in t['indexes']:
                pred=predicate(t,i);extra.append(('uniqueIndex' if i['unique'] else 'index')+'('+json.dumps(i['name'])+').on('+', '.join('t.'+c for c in i['columns'])+')'+('.where(sql.raw('+json.dumps(pred)+'))' if pred else ''))
            for c,expr in checks:extra.append('check('+json.dumps(c['name'])+', sql.raw('+json.dumps(expr)+'))')
            extra.append('...foreignKeys(t, '+json.dumps([{'name':f['name'],'columns':f['columns'],'target':f['target'],'targetColumns':f['target_columns']} for f in t['foreign_keys']],separators=(',',':'))+')')
            body=imports+'import { '+schema+'Schema } from "../namespaces.ts";\nimport { foreignKeys, registerTable } from "../foreign-keys.ts";\nimport { commonColumns, bigintString, bytea } from "../common.ts";\n\n'
            # Unused imports are removed deterministically after the whole table is known.
            body+='export const '+var+' = '+schema+'Schema.table('+json.dumps(name)+', {\n  ...commonColumns(),\n'
            for c in t['columns'][9:]:body+='  '+c['name']+': '+builder(c)+',\n'
            body+='}, t => [\n  '+',\n  '.join(extra)+'\n]).enableRLS();\nregisterTable('+json.dumps(t['name'])+', '+var+');\n'
            for module in ['drizzle-orm/pg-core','../common.ts']:
                pattern=r'import \{ ([^}]+) \} from '+re.escape(json.dumps(module))+r';\n'
                m=re.search(pattern,body);names=m[1].split(', ');rest=body[:m.start()]+body[m.end():]
                keep=[n for n in names if re.search(r'\b'+n+r'\b',rest)]
                body=body[:m.start()]+('import { '+', '.join(keep)+' } from '+json.dumps(module)+';\n' if keep else '')+body[m.end():]
            outputs[schema+'/'+name+'.ts']=body
            mapped.append({'name':t['name'],'export':'./schema/'+schema+'/'+name,'symbol':var,'columns':[{k:c[k] for k in ['name','type','nullable']} for c in t['columns']],'indexes':t['indexes'],'foreign_keys':t['foreign_keys'],'checks':[{'name':c['name'],'expression':expr} for c,expr in checks],'primary_key':next(c for c in t['constraints'] if c['kind']=='primary key')})
    manifest={'source_sha256':hashlib.sha256(SPEC.read_bytes()).hexdigest(),'status':'maintained structure; native common guard proof is separate; no positive application write policies','tables':mapped,'pending_semantic_guards':pending}
    outputs['manifest.json']=json.dumps(manifest,indent=2)+'\n'
    outputs['all.ts']='// Generation/parity entrypoint only; apps import explicit table subpaths.\n'+''.join('export { '+t['symbol']+' as '+t['name'].replace('.','_')+' } from '+json.dumps('./'+t['name'].replace('.','/')+'.ts')+';\n' for t in mapped)+'export * from "./namespaces.ts";\n'
    return outputs,sqls

if __name__=='__main__':
    import argparse
    parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args()
    generated,sqls=render()
    if args.check:
        for name,content in generated.items():
            if not (OUT/name).exists() or (OUT/name).read_text()!=content:raise SystemExit('Generated mapping drift: '+name)
    else:
        for name,content in generated.items():
            p=OUT/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(content)
    print(json.dumps({'mapping_files':len(generated),'sql_groups':len(sqls),'status':'pass' if args.check else 'rendered'}))
