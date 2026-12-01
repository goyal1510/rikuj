#!/usr/bin/env python3
"""Check documentation contract bindings only; no install, app, network or DB."""
from pathlib import Path
from collections import Counter
import copy
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
ARCH = ROOT / 'docs/architecture'
EXEC = ARCH / 'execution'


def check(registry, physical, coverage, pins):
    errors = []
    tables = {t['name']: t for t in physical['tables']}
    work = {w['id'] for w in coverage['workstreams']}
    if {w['id'] for w in registry['workstreams']} != work or len(registry['workstreams']) != len(work):
        errors.append('Whole-platform workstream coverage incomplete')
    if set(registry['record_writers']) != set(tables) or set(registry['input_profiles']) != set(tables):
        errors.append('Physical record writer/profile coverage incomplete')
    operations = registry['operations']
    keys = [o['key'] for o in operations]
    if len(keys) != len(set(keys)):
        errors.append('Duplicate domain operation key')
    bykey = {o['key']: o for o in operations}
    public_paths = []
    for o in operations:
        if o['workstream'] not in work or o['primary_table'] not in tables or o['target_table'] not in tables:
            errors.append(f'{o["key"]}: invalid owner/target')
        if o['kind'] != 'query' and not o['idempotency']:
            errors.append(f'{o["key"]}: mutation lacks idempotency')
        if o['channel'] in {'worker', 'internal'} and o['path'] is not None:
            errors.append(f'{o["key"]}: private operation exposed as browser path')
        if o['kind'] in {'transition', 'decide', 'execute', 'dispatch'} and (o['attributes_allowed'] or o['input_profile'] is not None):
            errors.append(f'{o["key"]}: effect/transition can mass-assign material')
        if o['kind'] == 'query' and o['write_tables']:
            errors.append(f'{o["key"]}: query mutates domain records')
        if o['input_profile'] and o['input_profile'] not in registry['input_profiles']:
            errors.append(f'{o["key"]}: unknown input profile')
        if not set(o['write_tables']) <= set(tables):
            errors.append(f'{o["key"]}: unknown write endpoint')
        for part in o.get('aggregate_parts', []):
            if part['profile'] not in registry['input_profiles'] or part['profile'] not in o['write_tables']:
                errors.append(f'{o["key"]}: untyped/unowned aggregate part')
        if o['path']:
            public_paths.append((o['method'], o['path']))
            if re.search(r'/c\d\d(?:/|$)', o['path']):
                errors.append(f'{o["key"]}: coverage ID leaked as API path')
    for q in registry['queries']:
        if q['workstream'] not in work or q['root_table'] not in tables or not q['no_store'] or q['page_size_max'] != 200:
            errors.append(f'{q["key"]}: invalid scoped query contract')
        else:
            cs = {c['name'] for c in tables[q['root_table']]['columns']}
            if not set(q['projection_fields']) | set(q['filter_keys']) <= cs:
                errors.append(f'{q["key"]}: unknown projected/filter field')
            if set(q['projection_fields']) & {'id','created_by','updated_by','data_space_id','input_digest','storage_object_key','lease_token'}:
                errors.append(f'{q["key"]}: privileged/internal data in public projection')
        public_paths.append((q['method'],q['path']))
    for o in registry['crosscutting_operations']:
        if o['primary_table'] not in tables or not set(o['write_tables']) <= set(tables):
            errors.append(f'{o["key"]}: unknown surface/provider record')
        if o['path']:
            public_paths.append((o['method'],o['path']))
    if len(public_paths) != len(set(public_paths)):
        errors.append('Duplicate HTTP method/path')
    protected = set(physical['common_columns']) | {'data_space_id','row_version','record_reference_id','reference_kind_key','storage_object_id','storage_object_key','effect_digest','lease_token','received_byte_length','provider_upload_reference'}
    bad_actors = {'acting_actor_id','requestor_actor_id','deciding_actor_id','executing_actor_id','initiating_actor_id','reviewer_actor_id','issuing_actor_id','sealed_by_actor_id','checker_actor_id','support_actor_id','verified_by_actor_id'}
    for name, profile in registry['input_profiles'].items():
        cs = {c['name']: c for c in tables[name]['columns']}
        attributes = profile['attributes']; relationships = profile['relationships']
        names = [x['wire'] for x in attributes + relationships]
        if len(names) != len(set(names)):
            errors.append(f'{name}: duplicate wire member')
        for x in attributes + relationships:
            if x['column'] not in cs:
                errors.append(f'{name}: nonexistent bound input field')
            if x['column'] in protected or x['column'] in bad_actors:
                errors.append(f'{name}: server authority/audit/provider field writable')
        for x in attributes:
            c = cs.get(x['column'])
            if c and c['type'].startswith('numeric') and x['type'] != 'decimal_string':
                errors.append(f'{name}.{x["column"]}: floating-point money/quantity DTO')
        for x in relationships:
            if x['target'] not in tables or x['target'] != cs[x['column']].get('reference'):
                errors.append(f'{name}: public relationship targets wrong concrete owner')
    for name, writer in registry['record_writers'].items():
        if writer['kind'] == 'internal_technical':
            if writer['operation_keys']:
                errors.append(f'{name}: internal technical record given public writer')
            continue
        if not writer['operation_keys']:
            errors.append(f'{name}: writer has no semantic command')
        for k in writer['operation_keys']:
            if k not in bykey or name not in bykey[k]['write_tables']:
                errors.append(f'{name}: writer operation does not own this effect')
    capabilities = {o['capability'] for o in registry['operations'] + registry['queries'] + registry['crosscutting_operations']}
    if set(registry['capability_vocabulary']) != capabilities or any(not re.fullmatch(r'[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+', k) for k in capabilities):
        errors.append('Capability vocabulary is unbound or not dot-based')
    package_pins = pins['packages']
    for k, x in package_pins.items():
        if not re.fullmatch(r'\d+\.\d+\.\d+', x['version']) or not x.get('integrity') or not x['source'].startswith('https://registry.npmjs.org/'):
            errors.append(f'{k}: unpinned/unsupported package evidence')
        if not x.get('published_at') or x['published_at'][:10] > pins['date']:
            errors.append(f'{k}: future/unrecorded publication')
        for peer in x['peer_dependencies']:
            if not x['peer_optional'].get(peer,{}).get('optional') and peer not in package_pins:
                errors.append(f'{k}: missing required selected peer {peer}')
    if package_pins['react']['version'] != package_pins['react-dom']['version']:
        errors.append('React runtime pair differs')
    if package_pins['next']['version'] != package_pins['eslint-config-next']['version']:
        errors.append('Next/lint release cohort differs')
    if package_pins['vitest']['version'] != package_pins['@vitest/coverage-v8']['version']:
        errors.append('Vitest/coverage release cohort differs')
    if not pins['no_implementation'] or pins['engine_contract']['hosted_engine'] is not None:
        errors.append('Unknown runtime/hosted engine represented as verified')
    return errors


def main():
    registry = json.loads((EXEC / 'registry.json').read_text())
    physical = json.loads((ARCH / 'database/platform/specification.json').read_text())
    coverage = json.loads((ARCH / 'database/coverage/inventory.json').read_text())
    pins = json.loads((ARCH / 'toolchain/pins.json').read_text())
    errors = check(registry, physical, coverage, pins)
    actual_hash = hashlib.sha256((ARCH / 'database/platform/specification.json').read_bytes()).hexdigest()
    if registry['physical_contract_sha256'] != actual_hash:
        errors.append('Physical contract changed without API/field binding review')
    cases = []
    if '--self-test' in sys.argv:
        for case in ['unbound-record','mutable-execution','browser-worker','writable-approver','floating-amount','duplicate-route']:
            r = copy.deepcopy(registry)
            if case == 'unbound-record':
                r['record_writers'].pop(next(iter(r['record_writers'])))
            elif case == 'mutable-execution':
                next(o for o in r['operations'] if o['kind']=='execute')['attributes_allowed']=True
            elif case == 'browser-worker':
                next(o for o in r['operations'] if o['kind']=='worker')['path']='/api/v1/unsafe-worker'
            elif case == 'writable-approver':
                p = r['input_profiles']['iam.authority_decisions']
                p['relationships'].append(dict(wire='decider_ref',column='deciding_actor_id',target='iam.actors',type='PublicRef',required='R',condition='bad'))
            elif case == 'floating-amount':
                p = r['input_profiles']['finance.collections']
                next(a for a in p['attributes'] if a['column']=='amount')['type']='number'
            elif case == 'duplicate-route':
                r['queries'][1]['method']=r['queries'][0]['method'];r['queries'][1]['path']=r['queries'][0]['path']
            rejected = bool(check(r,physical,coverage,pins))
            cases.append(dict(case=case,rejected=rejected))
            if not rejected:
                errors.append('Validator failed to reject '+case)
        (EXEC / 'checker-negative-cases.json').write_text(json.dumps(cases,indent=2)+'\n')
    result = dict(status='pass' if not errors else 'fail',date=registry['date'],workstreams=len(registry['workstreams']),domain_operations=len(registry['operations']),queries=len(registry['queries']),crosscutting_audience_operations=len(registry['crosscutting_operations']),physical_record_writers=len(registry['record_writers']),typed_input_profiles=len(registry['input_profiles']),selected_package_pins=len(pins['packages']),negative_cases_rejected=sum(c['rejected'] for c in cases),errors=errors,limits='Static ownership/field/transport/security-shape/pin-evidence checks only. No HTTP/DB/file/broker/scanner/runtime sessions, semver solver/install/build/advisory/licence/transitive-lockfile or browser verification.')
    (EXEC / 'validation.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2))
    return bool(errors)


if __name__ == '__main__':
    sys.exit(main())
