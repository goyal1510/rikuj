#!/usr/bin/env python3
"""Check the documented physical contract without SQL, network or DB execution."""
from collections import Counter
from pathlib import Path
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / 'docs/architecture/database'
COMMON = ['id', 'created_at', 'created_by', 'updated_at', 'updated_by', 'public_id']


def read_definitions():
    definitions = {}
    paths = [ROOT / p for p in ['docs/domains/organisation/dictionary.md', 'docs/domains/patient-access/contact-and-identifier-dictionary.md', 'docs/platform/access/dictionary.md']]
    paths += list((ROOT / 'docs/domains/clinical-care/dictionary').glob('*.md'))
    for path in paths:
        text = path.read_text()
        matches = list(re.finditer(r'^#### `([a-z][a-z0-9_]*)`(?: foundation definition)?\s*$', text, re.M))
        for i, match in enumerate(matches):
            body = text[match.end():matches[i + 1].start() if i + 1 < len(matches) else len(text)]
            rows = []
            for line in body.splitlines():
                if re.match(r'^\| `[a-z][a-z0-9_]*` \|', line):
                    cells = [s.strip() for s in line.strip().strip('|').split('|')]
                    rows.append((cells[0].strip('`'), cells[2].replace('*', '')))
            definitions[match.group(1)] = {'fields': rows, 'body': body}
    return definitions


def main():
    spec = json.loads((BASE / 'specification.json').read_text())
    errors = []
    tables = {t['name']: t for t in spec['tables']}
    if len(tables) != len(spec['tables']):
        errors.append('Duplicate physical table name')
    prefixes = [t['kind'] for t in tables.values()]
    if len(prefixes) != len(set(prefixes)):
        errors.append('Record-kind prefix is not unique across physical owners')
    for path, expected in spec['source_fingerprints'].items():
        if hashlib.sha256((ROOT / path).read_bytes()).hexdigest() != expected:
            errors.append(f'Source contract changed; review physical mapping: {path}')
    definitions = read_definitions()
    group_text = (ROOT / 'docs/platform/data/reusable-field-groups.md').read_text()
    groups = {}
    group_matches = list(re.finditer(r'^#### Field group (\w+)', group_text, re.M))
    for i, match in enumerate(group_matches):
        body = group_text[match.end():group_matches[i + 1].start() if i + 1 < len(group_matches) else len(group_text)]
        groups[match.group(1)] = re.findall(r'^\| `([a-z][a-z0-9_]*)` \|', body, re.M)
    inherited_fields_checked = 0
    selected = set(spec['source_definitions'])
    deferred = set(spec['deferred_logical_records'])
    if selected & deferred or selected | deferred != set(definitions):
        errors.append('Selected/deferred logical coverage is incomplete or overlapping')
    if spec['common_columns'] != COMMON:
        errors.append('Manifest Common columns drifted')
    moved_fields = {r['logical'] for r in spec['logical_refinements'] if r['logical'] in {'actor.person_id', 'appointment_request.preferred_date'}}
    source_fields_checked = 0
    fk_count = index_count = column_count = 0
    for name, table in tables.items():
        if not re.fullmatch(r'[a-z][a-z0-9_]*\.[a-z][a-z0-9_]*', name):
            errors.append(f'{name}: invalid schema/table name')
        if name.split('.')[0] in {'public', 'auth', 'storage'}:
            errors.append(f'{name}: managed/exposed schema adopted')
        if not re.fullmatch(r'[A-Z][A-Z0-9]{2,7}', table['kind']):
            errors.append(f'{name}: invalid prefix')
        columns = {c['name']: c for c in table['columns']}
        column_count += len(columns)
        if len(columns) != len(table['columns']):
            errors.append(f'{name}: duplicate column')
        if list(columns)[:6] != COMMON or any(columns[c]['nullable'] for c in COMMON):
            errors.append(f'{name}: missing/non-required/out-of-order Common')
        if columns['id']['type'] != 'uuid' or columns['public_id']['type'] != 'text':
            errors.append(f'{name}: common identity type drift')
        for key in ['created_by', 'updated_by']:
            if columns[key]['reference'] != 'iam.actors':
                errors.append(f'{name}: audit FK is not local actor')
        if table['scope'] == 'business' and ('data_space_id' not in columns or columns['data_space_id']['nullable']):
            errors.append(f'{name}: business scope missing/nullable')
        if not table['constraints'] or not table['indexes'] or not table['foreign_keys']:
            errors.append(f'{name}: missing constraints/indexes/relationships')
        doc = BASE / table['document']
        if not doc.is_file() or f'<a id="{name.replace(".", "-")}"></a>' not in doc.read_text():
            errors.append(f'{name}: table document/anchor missing')
        for binding in table.get('code_bindings', []):
            if binding['column'] not in columns or binding['version_column'] not in columns:
                errors.append(f'{name}: vocabulary companion column missing')
                continue
            if columns[binding['column']]['nullable'] != columns[binding['version_column']]['nullable']:
                errors.append(f'{name}: vocabulary pair nullability mismatch')
        for column in table['columns']:
            if column['reference'] and column['reference'] not in tables:
                errors.append(f'{name}.{column["name"]}: dangling target')
            if not column['type'] or 'TODO' in column['type']:
                errors.append(f'{name}.{column["name"]}: missing physical type')
        named_objects = []
        for relation in table['foreign_keys']:
            fk_count += 1
            named_objects.append(relation['name'])
            target = tables.get(relation['target'])
            if not target:
                errors.append(f'{name}: FK target absent {relation["target"]}')
                continue
            target_cols = {c['name']: c for c in target['columns']}
            if not set(relation['columns']) <= set(columns) or not set(relation['target_columns']) <= set(target_cols):
                errors.append(f'{name}: FK references missing columns: {relation["name"]}')
                continue
            if len(relation['columns']) != len(relation['target_columns']):
                errors.append(f'{name}: FK arity mismatch')
            else:
                for a, b in zip(relation['columns'], relation['target_columns']):
                    if columns[a]['type'] != target_cols[b]['type']:
                        errors.append(f'{name}: FK type mismatch {a} -> {b}')
            unique_keys = [['id']] + [ix['columns'] for ix in target['indexes'] if ix['unique'] and not ix['predicate']]
            if relation['target_columns'] not in unique_keys:
                errors.append(f'{name}: FK target lacks complete non-partial unique key {relation["target"]}{relation["target_columns"]}')
            if relation['delete'] != 'NO ACTION' or relation['update'] != 'NO ACTION':
                errors.append(f'{name}: unexpected cascading FK')
            if not relation['index_policy']:
                errors.append(f'{name}: FK index plan absent')
        seen_indexes = set()
        for index in table['indexes']:
            index_count += 1
            named_objects.append(index['name'])
            signature = (tuple(index['columns']), index['unique'], index['predicate'])
            if signature in seen_indexes:
                errors.append(f'{name}: duplicate index definition')
            seen_indexes.add(signature)
            for column in index['columns']:
                if column not in columns and column != 'lower(recorded_name) text_pattern_ops':
                    errors.append(f'{name}: index on nonexistent field {column}')
        for constraint in table['constraints']:
            named_objects.append(constraint['name'])
        if len(named_objects) != len(set(named_objects)) or any(len(n.encode()) > 63 for n in named_objects):
            errors.append(f'{name}: duplicate/overlong PostgreSQL object names')
        logical = table['logical_record']
        if logical in selected:
            if spec['source_definitions'][logical] != name:
                errors.append(f'{name}: logical owner mismatch')
            inheritance = re.search(r'\*\*Inherits:\*\* ([^\n]+)', definitions[logical]['body']).group(1)
            for group, group_fields in groups.items():
                if re.search(r'\b' + group + r'\b', inheritance):
                    for field in group_fields:
                        if not any(c['source_field'] == field and c['origin'] == group for c in table['columns']):
                            errors.append(f'{logical}.{field}: inherited {group} field mapping lost')
                        inherited_fields_checked += 1
            for field, required in definitions[logical]['fields']:
                physical = [c for c in table['columns'] if c['source_field'] == field]
                if not physical and logical + '.' + field in moved_fields:
                    physical = [c for t in tables.values() for c in t['columns'] if c['source_field'] == logical + '.' + field]
                if not physical:
                    errors.append(f'{logical}.{field}: field mapping lost')
                elif required == 'R' and all(c['nullable'] for c in physical):
                    errors.append(f'{logical}.{field}: required value silently made optional')
                source_fields_checked += 1
    # TypedRef must be a real one-of FK union, not an unchecked type/id column.
    refs = tables['platform.record_references']
    actual_targets = {c['reference'] for c in refs['columns'] if c['name'].startswith('target_') and c['name'] != 'target_kind_id'}
    if actual_targets != set(spec['source_definitions'].values()):
        errors.append('Typed-reference FK union does not match selected logical owners')
    for name in ['iam.authority_effect_revisions', 'patient.registration_revisions', 'platform.logical_operations']:
        if name not in tables:
            errors.append('Missing required physical refinement: ' + name)
    result = {
        'status': 'pass' if not errors else 'fail',
        'physical_tables': len(tables), 'schemas': dict(sorted(Counter(n.split('.')[0] for n in tables).items())),
        'selected_logical_definitions': len(selected), 'deferred_logical_definitions': len(deferred),
        'selected_record_specific_field_mappings_checked': source_fields_checked,
        'inherited_domain_field_mappings_checked': inherited_fields_checked,
        'expanded_physical_columns': column_count, 'declared_foreign_keys': fk_count, 'declared_indexes': index_count,
        'common_columns': COMMON, 'errors': errors,
        'limits': 'Static documentation contract only: no SQL parsing/execution, live project/version/role checks, RLS/trigger/constraint/concurrency/query-plan or clinical/legal validation.'
    }
    print(json.dumps(result, indent=2))
    return 1 if errors else 0


def self_test():
    """Reject damaged in-memory specifications in isolated temporary directories."""
    import contextlib
    import copy
    import io
    import tempfile

    global BASE
    original_base = BASE
    baseline = json.loads((BASE / 'specification.json').read_text())
    cases = {}

    def probe(name, mutate):
        global BASE
        data = copy.deepcopy(baseline)
        mutate(data)
        with tempfile.TemporaryDirectory(prefix='rikuj-spec-negative-') as folder:
            temporary = Path(folder)
            (temporary / 'tables').symlink_to(original_base / 'tables', target_is_directory=True)
            (temporary / 'specification.json').write_text(json.dumps(data))
            BASE = temporary
            capture = io.StringIO()
            try:
                with contextlib.redirect_stdout(capture):
                    code = main()
            finally:
                BASE = original_base
            result = json.loads(capture.getvalue())
            if code != 1 or not result['errors']:
                raise RuntimeError('Damaged specification was accepted: ' + name)
            cases[name] = {'rejected': True, 'finding_count': len(result['errors'])}

    probe('dangling_fk', lambda d: d['tables'][0]['foreign_keys'][0].update(target='missing.table'))
    probe('unknown_index_column', lambda d: d['tables'][0]['indexes'][0].update(columns=['not_a_column']))
    probe('nullable_common_actor', lambda d: d['tables'][0]['columns'][2].update(nullable=True))

    def drop_current_dob(data):
        table = next(t for t in data['tables'] if t['name'] == 'patient.patient_records')
        table['columns'] = [c for c in table['columns'] if c['name'] != 'date_of_birth']

    probe('lost_patient_field_mapping', drop_current_dob)
    print(json.dumps({
        'scope': 'Ephemeral metadata copies only; no repository input mutation, SQL or database execution. This checks validator rejection, not a runtime constraint.',
        'cases': cases
    }, indent=2))
    return 0


if __name__ == '__main__':
    if sys.argv[1:] == ['--self-test']:
        sys.exit(self_test())
    if len(sys.argv) != 1:
        sys.exit('Usage: python3 scripts/docs/check_database_spec.py [--self-test]')
    sys.exit(main())
