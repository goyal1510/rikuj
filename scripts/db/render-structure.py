#!/usr/bin/env python3
"""Maintain typed mappings only. Drizzle owns SQL generation and application."""
import importlib.util,json,argparse,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('rikuj_structure',ROOT/'packages/integrations/database/codegen/render.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args()
outputs,unused=module.render()
if unused:raise SystemExit('A competing SQL generator must not be enabled')
for name,body in outputs.items():
    p=module.OUT/name
    if args.check:
        if not p.exists() or p.read_text()!=body:raise SystemExit('Mapping drift: '+name)
    else:p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body)
meta=json.loads((module.OUT/'manifest.json').read_text())
package=json.loads((ROOT/'packages/integrations/database/package.json').read_text())
for table in meta['tables']:
    if package['exports'].get(table['export'])!='./src/schema/'+table['name'].replace('.','/')+'.ts':raise SystemExit('Missing explicit schema export')
legacy=json.loads((ROOT/'drizzle/legacy/history.json').read_text())
for entry in legacy['entries']:
    if hashlib.sha256((ROOT/'drizzle/legacy'/entry['file']).read_bytes()).hexdigest()!=entry['sha256']:raise SystemExit('Frozen provenance changed')
print(json.dumps({'status':'pass' if args.check else 'rendered','mapping_files':len(outputs),'sql_migrations_written':0,'migrationOwner':'Drizzle'}))
