#!/usr/bin/env python3
"""Validate physical documentation only. Does not parse/execute SQL or contact a DB."""
from pathlib import Path
from collections import Counter
import copy
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / 'docs/architecture/database'
CURRENT = BASE / 'platform'
COMMON = ['id', 'created_at', 'created_by', 'updated_at', 'updated_by', 'public_id']


def validate(spec, coverage, baseline, files=True):
    errors = []
    tables = {t['name']: t for t in spec['tables']}
    if len(tables) != len(spec['tables']):
        errors.append('Duplicate physical owner')
    if spec['common_columns'] != COMMON:
        errors.append('Common-column contract drift')
    prefixes = [t['kind'] for t in tables.values()]
    if len(set(prefixes)) != len(prefixes) or any(not re.fullmatch(r'[A-Z][A-Z0-9]{2,7}', x) for x in prefixes):
        errors.append('Invalid/duplicate registered public-ID kind')
    if set(spec['logical_mapping']) != set(baseline['source_definitions']) | set(baseline['deferred_logical_records']):
        errors.append('Logical source coverage not complete')
    if set(spec['coverage_candidate_mapping']) != {r['name'] for r in coverage['candidate_records']}:
        errors.append('Candidate physical coverage missing')
    for target in list(spec['logical_mapping'].values()) + list(spec['coverage_candidate_mapping'].values()):
        if target not in tables:
            errors.append(f'Missing mapped owner: {target}')
    if set(spec['shared_gate_resolutions']) != {f'G{i}' for i in range(40, 51)}:
        errors.append('Shared-gate resolution missing')
    for w in coverage['workstreams']:
        selected = {t['name'] for t in spec['tables'] if t['workstream'] == w['id']}
        if set(w.get('physical_v1', {}).get('tables', [])) != selected:
            errors.append(f'Workstream physical promotion drift: {w["id"]}')
    old = {t['name']: t for t in baseline['tables']}
    all_names = []
    for t in tables.values():
        name = t['name']
        columns = {c['name']: c for c in t['columns']}
        if len(columns) != len(t['columns']):
            errors.append(f'{name}: duplicate columns')
        if list(columns)[:6] != COMMON or any(columns[c]['nullable'] for c in COMMON if c in columns):
            errors.append(f'{name}: common fields missing/nullable')
        for c in t['columns']:
            if c['required'] not in {'R', 'C', 'O'} or c['nullable'] != (c['required'] != 'R'):
                errors.append(f'{name}.{c["name"]}: contradictory requiredness')
            if not c['rule'] or not c['type'] or re.search(r'float|double|\breal\b', c['type'], re.I):
                errors.append(f'{name}.{c["name"]}: missing rule or inexact type')
            if c['type'] == 'jsonb' and '64 KiB' not in c['rule']:
                errors.append(f'{name}.{c["name"]}: unbounded JSON contract')
            if c.get('reference') and c['reference'] not in tables:
                errors.append(f'{name}.{c["name"]}: dangling declared endpoint')
        if t['scope'] == 'business' and ('data_space_id' not in columns or columns['data_space_id']['nullable']):
            errors.append(f'{name}: business scope missing')
        if not t['constraints'] or not t['indexes'] or not t['foreign_keys']:
            errors.append(f'{name}: missing constraints/indexes/FKs')
        if t['name'].split('.')[0] in {'auth', 'storage', 'public'}:
            errors.append(f'{name}: managed/public schema adopted')
        if t['addressable']:
            if not {'record_reference_id', 'reference_kind_key'} <= set(columns):
                errors.append(f'{name}: untyped owner')
            elif columns['record_reference_id']['nullable'] or not any(i['unique'] and i['columns'] == ['record_reference_id'] for i in t['indexes']):
                errors.append(f'{name}: typed owner is optional/nonunique')
            if not any(c.get('rule', '').startswith('TYPED_OWNER:') for c in t['constraints']):
                errors.append(f'{name}: reverse-existence/kind/scope guard missing')
        for item in t['constraints'] + t['indexes']:
            if not set(item.get('columns', [])) <= set(columns):
                errors.append(f'{name}: constraint/index uses unknown field')
            all_names.append(item['name'])
        for index in t['indexes']:
            if not index['purpose'] or len(index['name']) > 63:
                errors.append(f'{name}: index purpose/name invalid')
        for fk in t['foreign_keys']:
            all_names.append(fk['name'])
            target = tables.get(fk['target'])
            if not target:
                errors.append(f'{name}: missing FK owner {fk["target"]}')
                continue
            tc = {c['name']: c for c in target['columns']}
            if not set(fk['columns']) <= set(columns) or not set(fk['target_columns']) <= set(tc):
                errors.append(f'{name}: FK columns missing')
                continue
            if len(fk['columns']) != len(fk['target_columns']) or any(columns[a]['type'] != tc[b]['type'] for a, b in zip(fk['columns'], fk['target_columns'])):
                errors.append(f'{name}: FK type/arity mismatch')
            if fk['target_columns'] != ['id'] and not any(i['unique'] and not i.get('predicate') and i['columns'] == fk['target_columns'] for i in target['indexes']):
                errors.append(f'{name}: FK endpoint lacks exact unique key')
            if fk['delete'] != 'NO ACTION' or fk['update'] != 'NO ACTION':
                errors.append(f'{name}: destructive FK cascade introduced')
        for b in t['code_bindings']:
            if not {b['column'], b['version_column']} <= set(columns) or not b['family']:
                errors.append(f'{name}: code binding incomplete')
            elif columns[b['column']]['nullable'] != columns[b['version_column']]['nullable']:
                errors.append(f'{name}: code/version nullability differs')
        if files:
            path = CURRENT / t['document']
            if not path.is_file() or f'<a id="{name.replace(".", "-")}"></a>' not in path.read_text():
                errors.append(f'{name}: rendered chapter/anchor missing')
        # Baseline invariants are retained except the explicitly replaced root union and managed-file null gate.
        if name in old and name != 'platform.record_references':
            original = old[name]
            if not {c['name'] for c in original['columns']} <= set(columns):
                errors.append(f'{name}: lost baseline field')
            signature = lambda f: (tuple(f['columns']), f['target'], tuple(f['target_columns']))
            actual = {signature(f) for f in t['foreign_keys']}
            for fk in original['foreign_keys']:
                if signature(fk) not in actual:
                    errors.append(f'{name}: lost baseline ownership FK')
            for ix in original['indexes']:
                if ix['unique'] and not any(j['unique'] and j['columns'] == ix['columns'] and j.get('predicate') == ix.get('predicate') for j in t['indexes']):
                    errors.append(f'{name}: lost baseline unique key')
    if len(all_names) != len(set(all_names)):
        errors.append('Physical constraint/index names collide')
    root = tables.get('platform.record_references')
    if not root or any(c['name'].startswith('target_') and c['name'] != 'target_kind_key' for c in root['columns']):
        errors.append('Legacy target union/untyped target remains')
    if set(spec['typed_reference_owners']) != {n for n, t in tables.items() if t['addressable']}:
        errors.append('Static typed-owner registry incomplete')
    for row in coverage['logical_only']:
        t = tables.get(spec['logical_mapping'].get(row['name']), {})
        if not set(row['field_names']) <= {c['name'] for c in t.get('columns', [])}:
            errors.append(f'Lost logical dictionary fields: {row["name"]}')
    for row in coverage['candidate_records']:
        t = tables.get(spec['coverage_candidate_mapping'].get(row['name']), {})
        if not set(row['field_gaps']) | {r['field'] for r in row['relationships']} <= {c['name'] for c in t.get('columns', [])}:
            errors.append(f'Lost candidate fields: {row["name"]}')
    # Representative contracts guard important semantics that a plain column-count check misses.
    assertions = [
        ('funding.authorisation_outcomes', 'request_id', True),
        ('finance.charge_items', 'unit_price_currency_code', True),
        ('records.disclosure_proposal_versions', 'material_digest', False),
        ('coordination.work_items', 'owner_queue_id', False),
        ('funding.eligibility_verifications', 'automation_run_id', True),
    ]
    for name, field, nullable in assertions:
        c = next((c for c in tables.get(name, {}).get('columns', []) if c['name'] == field), None)
        if not c or c['nullable'] != nullable:
            errors.append(f'Critical conditional representation drift: {name}.{field}')
    if files:
        for p, expected in spec['source_fingerprints'].items():
            if hashlib.sha256((ROOT / p).read_bytes()).hexdigest() != expected:
                errors.append(f'Canonical source changed: {p}')
        if hashlib.sha256((BASE / 'specification.json').read_bytes()).hexdigest() != spec['baseline_sha256']:
            errors.append('Historical baseline changed without reconciliation')
    return errors


def main():
    spec = json.loads((CURRENT / 'specification.json').read_text())
    coverage = json.loads((BASE / 'coverage/inventory.json').read_text())
    baseline = json.loads((BASE / 'specification.json').read_text())
    errors = validate(spec, coverage, baseline)
    results = []
    if '--self-test' in sys.argv:
        tests = ['lost-domain', 'wrong-fk-type', 'legacy-target-union', 'nullable-audit', 'lost-patient-revision-owner', 'unbounded-json']
        for case in tests:
            damaged = copy.deepcopy(spec)
            tables = {t['name']: t for t in damaged['tables']}
            if case == 'lost-domain':
                damaged['tables'] = [t for t in damaged['tables'] if t['name'] != 'funding.authorisation_outcomes']
            elif case == 'wrong-fk-type':
                next(c for c in tables['clinical.order_items']['columns'] if c['name'] == 'order_version_id')['type'] = 'text'
            elif case == 'legacy-target-union':
                tables['platform.record_references']['columns'].append(dict(name='target_patient_id', type='uuid', nullable=True, required='O', rule='Bad unchecked target', reference=None, default=None))
            elif case == 'nullable-audit':
                c = tables['finance.journal_entries']['columns'][2]
                c['nullable'], c['required'] = True, 'O'
            elif case == 'lost-patient-revision-owner':
                t = tables['patient.patient_records']
                t['foreign_keys'] = [f for f in t['foreign_keys'] if f['columns'] != ['data_space_id', 'id', 'current_revision_id']]
            elif case == 'unbounded-json':
                next(c for c in tables['applications.saved_views']['columns'] if c['name'] == 'filter_definition')['rule'] = 'Arbitrary JSON'
            found = validate(damaged, coverage, baseline, files=False)
            results.append(dict(case=case, rejected=bool(found), errors_detected=len(found)))
            if not found:
                errors.append(f'Validator failed to reject {case}')
        (CURRENT / 'checker-negative-cases.json').write_text(json.dumps(results, indent=2)+'\n')
    result = dict(status='pass' if not errors else 'fail',date=spec['date'],tables=len(spec['tables']),schemas=dict(sorted(Counter(t['name'].split('.')[0] for t in spec['tables']).items())),logical_definitions_mapped=len(spec['logical_mapping']),coverage_candidates_mapped=len(spec['coverage_candidate_mapping']),additional_structures=len(spec['additional_subtype_records']),expanded_columns=sum(len(t['columns']) for t in spec['tables']),declared_foreign_keys=sum(len(t['foreign_keys']) for t in spec['tables']),declared_indexes=sum(len(t['indexes']) for t in spec['tables']),shared_architecture_gates=len(spec['shared_gate_resolutions']),negative_cases_rejected=sum(x['rejected'] for x in results),errors=errors,limits='Static specification consistency, source preservation and representative negative metadata checks only. No SQL parsing/execution, migration, database/engine verification, clinical/legal certification, query-plan, throughput, RLS, guard or concurrency proof.')
    (CURRENT / 'validation.json').write_text(json.dumps(result, indent=2)+'\n')
    print(json.dumps(result, indent=2))
    return bool(errors)


if __name__ == '__main__':
    sys.exit(main())
