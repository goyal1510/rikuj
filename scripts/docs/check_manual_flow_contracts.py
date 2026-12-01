#!/usr/bin/env python3
"""Validate documentation-only first-flow source/authority bindings, not runtime."""
from pathlib import Path
import copy
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[2]
EXEC = ROOT / 'docs/architecture/execution'


def check(r, physical, a):
    errors = []
    tables = {t['name']: {c['name']: c for c in t['columns']} for t in physical['tables']}
    table_specs = {t['name']: t for t in physical['tables']}
    ops = {x['key']: x for x in r['operations']}
    queries = {x['key']: x for x in r['queries']}
    cross = {x['key']: x for x in r['crosscutting_operations']}
    caps = set(r['capability_vocabulary'])
    shapes = a['shapes']

    def source(value):
        try:
            table, col = value.rsplit('.', 1)
            return tables[table][col]
        except (KeyError, ValueError):
            errors.append('Unknown physical source: ' + value)
            return {}

    for key, shape in shapes.items():
        names = [f['wire'] for f in shape['fields']]
        if len(names) != len(set(names)):
            errors.append(key + ': duplicate output field')
        for f in shape['fields']:
            if f['policy'] not in a['field_policies']:
                errors.append(key + ': unbound field policy')
            if not f.get('sources') and not f.get('shape') and not f.get('derivation'):
                errors.append(key + ': field lacks source/derivation')
            if f['type'] in {'uuid', 'raw_row', 'any', 'json'}:
                errors.append(key + ': unsafe output type')
            for s in f.get('sources', []):
                c = source(s)
                if c.get('type') == 'uuid' and f['type'] not in {'public_ref', 'published_choice', 'computed_code', 'computed_boolean'}:
                    errors.append(key + ': raw UUID output')
                if s.endswith('.row_version') and f['type'] != 'opaque_etag':
                    errors.append(key + ': raw revision exposed')
            if f.get('shape') and f['shape'] not in shapes:
                errors.append(key + ': unknown nested shape')
            if f['type'] == 'array' and not (1 <= f.get('max_items', 0) <= 200):
                errors.append(key + ': unbounded child array')
            if f['type'] == 'public_ref' and f.get('target') not in tables:
                errors.append(key + ': untyped public reference')
            if f['type'] == 'published_choice':
                source(f['version_source'])
                vt, vc = f['version_source'].rsplit('.', 1)
                st, sc = f['sources'][0].rsplit('.', 1)
                bindings = table_specs.get(vt, {}).get('code_bindings', [])
                if vt != st or not any(x['column']==sc and x['version_column']==vc for x in bindings):
                    errors.append(key + ': invalid published option version')
            if f.get('display_family') and f['display_family'] not in a['option_families']:
                errors.append(key + ': unbound derived display family')
    def visit(key, stack):
        if key in stack:
            errors.append('Recursive read shape: ' + key)
            return
        for f in shapes[key]['fields']:
            if f.get('shape') in shapes:
                visit(f['shape'], stack | {key})
    for key in shapes:
        visit(key, set())
    for j in a['join_graph']:
        if source(j['table'] + '.' + j['column']).get('reference') != j['target']:
            errors.append('Wrong concrete FK join target')
    for key, shape in a['query_shapes'].items():
        q = queries.get(key, {})
        if shape not in shapes or q.get('view_contract', {}).get('shape') != shape:
            errors.append(key + ': unbound query shape')
    for key, filters in a['registered_filters'].items():
        if key not in queries:
            errors.append(key + ': unknown query filters')
        for f in filters.values():
            for s in f['sources']:
                source(s)
    for key, c in a['operation_contracts'].items():
        if key not in ops or ops[key].get('manual_contract') != key:
            errors.append(key + ': unbound operation contract')
            continue
        if not set(c.get('local_required_controls', [])) <= set(ops[key]['control_inputs']):
            errors.append(key + ': required control absent')
        if c.get('new_child'):
            part = c['new_child']
            profile = r['input_profiles'].get(ops[key]['input_profile'], {})
            names = {x['wire'] for x in profile.get('relationships', [])}
            if c.get('fixed_relationships') != {'patient_record_ref': 'target_ref'} or c.get('target') != 'patient.patient_records':
                errors.append(key + ': patient ownership not fixed')
            if part['bind_to'] not in names or not c.get('exclusive_existing_or_new'):
                errors.append(key + ': unbound/mixed material source')
            if part['profile'] not in ops[key]['write_tables']:
                errors.append(key + ': material writer absent')
    for duty, values in a['semantic_capabilities'].items():
        if not values or not set(values) <= caps:
            errors.append(duty + ': unknown capability mapping')
    for key, t in a['auth_transport'].items():
        if key not in cross or (cross[key]['method'], cross[key]['path']) != (t['method'], t['path']) or cross[key]['control_inputs'] != t['inputs']:
            errors.append(key + ': protocol transport drift')
        if cross.get(key, {}).get('write_tables'):
            errors.append(key + ': Auth protocol writes domain grants')
        if not set(t['inputs']) <= set(a['protocol_inputs']):
            errors.append(key + ': unknown protocol input')
    for key, family in a['option_families'].items():
        codes = [x['code'] for x in family['values']]
        if len(codes) != len(set(codes)) or not family.get('publication'):
            errors.append(key + ': option family lacks publication/unique codes')
    for t in a['option_transitions']:
        if t['operation'] not in ops or t['to'] not in {x['code'] for x in a['option_families'][t['family']]['values']}:
            errors.append('Unknown operation or transition output')
        if t.get('history_family') and t['history_to'] not in {x['code'] for x in a['option_families'][t['history_family']]['values']}:
            errors.append('Unknown transition history value')
    required = {'scheduling.appointments', 'scheduling.booking_changes', 'scheduling.reservations', 'scheduling.appointment_session_links'}
    if not required <= set(ops['c06.appointment.reschedule']['write_tables']):
        errors.append('Reschedule omits material/history/reservation effect')
    if 'scheduling.queue_definitions' in ops['c07.queue.enter']['write_tables']:
        errors.append('Reception creates queue configuration')
    if ops['c07.queue.redirect']['attributes_allowed'] or ops['c07.queue.redirect']['target_table'] != 'scheduling.queue_entries':
        errors.append('Redirect accepts arbitrary event material or wrong target')
    if queries['c07.detail']['root_table'] != 'scheduling.attendances':
        errors.append('Attendance endpoint resolves queue IDs')
    if ops['c09.note.sign']['attributes_allowed'] or ops['c09.note.sign']['target_table'] != 'clinical.note_versions':
        errors.append('Signing accepts material or targets wrong record')
    if a['ai_gate']['manual_path_depends_on_ai']:
        errors.append('Manual path incorrectly requires AI')
    return errors


def main():
    r = json.loads((EXEC / 'registry.json').read_text())
    physical_path = ROOT / r['physical_contract']
    physical = json.loads(physical_path.read_text())
    a = json.loads((EXEC / 'manual-flow-contract.json').read_text())
    errors = check(r, physical, a)
    if a['physical_contract_sha256'] != hashlib.sha256(physical_path.read_bytes()).hexdigest():
        errors.append('Physical contract drift')
    cases = []
    if '--self-test' in sys.argv:
        labels = ['unknown-source','raw-uuid','wrong-join','shape-cycle','foreign-patient','reception-config','orphan-reschedule','mutable-sign','fake-capability','attendance-queue-confusion','auth-grant-write','ai-required']
        for label in labels:
            rr, aa = copy.deepcopy(r), copy.deepcopy(a)
            op = {x['key']: x for x in rr['operations']}
            if label == 'unknown-source':
                aa['shapes']['patient.summary']['fields'][0]['sources'] = ['patient.patient_records.missing']
            elif label == 'raw-uuid':
                aa['shapes']['patient.summary']['fields'][0].update(type='uuid', sources=['patient.patient_records.id'])
            elif label == 'wrong-join':
                aa['join_graph'][0]['target'] = 'iam.actors'
            elif label == 'shape-cycle':
                aa['shapes']['patient.summary']['fields'].append(dict(wire='cycle',type='object',shape='patient.summary',sources=[],policy='registration'))
            elif label == 'foreign-patient':
                aa['operation_contracts']['c05.contact.record']['fixed_relationships'] = {'party_ref':'target_ref'}
            elif label == 'reception-config':
                op['c07.queue.enter']['write_tables'].append('scheduling.queue_definitions')
            elif label == 'orphan-reschedule':
                op['c06.appointment.reschedule']['write_tables'] = ['scheduling.booking_changes']
            elif label == 'mutable-sign':
                op['c09.note.sign']['attributes_allowed'] = True
            elif label == 'fake-capability':
                aa['semantic_capabilities']['patient.registration.read'] = ['care.fake.grant']
            elif label == 'attendance-queue-confusion':
                next(x for x in rr['queries'] if x['key']=='c07.detail')['root_table']='scheduling.queue_entries'
            elif label == 'auth-grant-write':
                next(x for x in rr['crosscutting_operations'] if x['key']=='auth.context.select')['write_tables']=['iam.scoped_role_assignments']
            elif label == 'ai-required':
                aa['ai_gate']['manual_path_depends_on_ai']=True
            rejected = bool(check(rr, physical, aa))
            cases.append(dict(case=label,rejected=rejected))
            if not rejected:
                errors.append('Did not reject '+label)
    result = dict(date=a['date'],status='fail' if errors else 'pass',shapes=len(a['shapes']),query_shapes=len(a['query_shapes']),operation_contracts=len(a['operation_contracts']),auth_transports=len(a['auth_transport']),option_families=len(a['option_families']),negative_cases_rejected=sum(x['rejected'] for x in cases),errors=errors,limits='Static metadata only. No runtime, SQL, provider session, API, UI, capacity, clinical or access proof.')
    (EXEC/'manual-flow-validation.json').write_text(json.dumps(result,indent=2)+'\n')
    if cases:
        (EXEC/'manual-flow-negative-cases.json').write_text(json.dumps(cases,indent=2)+'\n')
    print(json.dumps(result,indent=2))
    return bool(errors)


if __name__=='__main__':
    sys.exit(main())
