#!/usr/bin/env python3
"""Reconcile platform coverage with canonical saved specifications; no network or SQL."""
from collections import Counter
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / 'docs/architecture/database'
COMMON = ['id', 'created_at', 'created_by', 'updated_at', 'updated_by', 'public_id']


def main():
    plan = json.loads((BASE / 'coverage/inventory.json').read_text())
    spec = json.loads((BASE / 'specification.json').read_text())
    errors = []
    physical = plan['physical_baseline']
    logical = plan['logical_only']
    candidates = plan['candidate_records']
    work = {w['id']: w for w in plan['workstreams']}
    if len(work) != len(plan['workstreams']):
        errors.append('Duplicate workstream ID')
    for rows, label in [(physical, 'physical'), (logical, 'logical'), (candidates, 'candidate')]:
        if len(rows) != len({r['name'] for r in rows}):
            errors.append(f'Duplicate {label} record')
        for row in rows:
            if row['workstream'] not in work:
                errors.append(f'{label} record has unknown workstream: {row["name"]}')
    if plan['common_columns'] != COMMON:
        errors.append('Six common columns drifted')
    if {r['name'] for r in physical} != {t['name'] for t in spec['tables']}:
        errors.append('Physical coverage is incomplete or includes nonexistent tables')
    if {r['name'] for r in logical} != set(spec['deferred_logical_records']):
        errors.append('Deferred logical coverage differs from baseline')
    if len(spec['source_definitions']) + len(logical) != 122:
        errors.append('Existing 122 logical definitions are not reconciled')
    expected_statuses = [(physical, 'physical_baseline'), (logical, 'logical_dictionary_only'), (candidates, 'research_candidate')]
    for rows, status in expected_statuses:
        if any(r['status'] != status for r in rows):
            errors.append(f'Misleading evidence status: {status}')
    if {r['name'] for r in candidates} & {r['name'] for r in physical}:
        errors.append('Candidate duplicates an existing physical owner')
    for row in logical:
        source = ROOT / row['source']
        if not source.is_file():
            errors.append(f'Missing logical owner: {source}')
            continue
        text = source.read_text()
        matches = list(re.finditer(r'^#### `([a-z][a-z0-9_]*)`(?: foundation definition)?\s*$', text, re.M))
        match = next((m for m in matches if m.group(1) == row['name']), None)
        if match is None:
            errors.append(f'Missing logical definition: {row["name"]}')
            continue
        i = matches.index(match)
        body = text[match.end():matches[i + 1].start() if i + 1 < len(matches) else len(text)]
        fields = re.findall(r'^\| `([a-z][a-z0-9_]*)` \|', body, re.M)
        if fields != row['field_names']:
            errors.append(f'Canonical logical fields drifted: {row["name"]}')
    targets = {r['name'] for r in physical + candidates} | {'logical:' + r['name'] for r in logical}
    for c in candidates:
        if not re.fullmatch(r'[a-z][a-z0-9_]*\.[a-z][a-z0-9_]*', c['name']):
            errors.append(f'Bad candidate owner/name: {c["name"]}')
        if c['name'].split('.')[0] in {'auth', 'storage', 'public'}:
            errors.append(f'Candidate adopts managed/public namespace: {c["name"]}')
        if not c['purpose'] or not c['field_gaps'] or not c['relationships']:
            errors.append(f'Missing candidate purpose/field/relationship detail: {c["name"]}')
        names = c['field_gaps'] + [r['field'] for r in c['relationships']]
        if len(names) != len(set(names)) or set(names) & set(COMMON):
            errors.append(f'Duplicate/additionally redefined field: {c["name"]}')
        if any(not re.fullmatch(r'[a-z][a-z0-9_]*', n) for n in names):
            errors.append(f'Bad field name: {c["name"]}')
        for r in c['relationships']:
            if r['target'] not in targets:
                errors.append(f'Dangling proposed relationship: {c["name"]}.{r["field"]}')
    for key, rows in [('physical', physical), ('logical', logical), ('candidates', candidates)]:
        assigned = [n for w in work.values() for n in w[key]]
        if Counter(assigned) != Counter(r['name'] for r in rows):
            errors.append(f'Primary ownership missing/duplicated: {key}')
        for row in rows:
            if row['workstream'] in work and row['name'] not in work[row['workstream']][key]:
                errors.append(f'Conflicting primary owner: {row["name"]}')
    waves = {w['id']: w for w in plan['build_waves']}
    seen = set()
    for w in plan['build_waves']:
        if not set(w['depends_on']) <= seen:
            errors.append(f'Wave dependency missing, cyclic or out of order: {w["id"]}')
        seen.add(w['id'])
    assigned = [x for w in waves.values() for x in w['workstreams']]
    if Counter(assigned) != Counter(work.keys()):
        errors.append('Wave coverage missing/duplicated')
    for w in work.values():
        if w['wave'] not in waves or w['id'] not in waves[w['wave']]['workstreams']:
            errors.append(f'Conflicting specification wave: {w["id"]}')
        if not w['gap'] or not w['acceptance']:
            errors.append(f'Workstream has no gap/acceptance: {w["id"]}')
        for p in w['sources']:
            if not (ROOT / p).is_file():
                errors.append(f'Missing research owner: {p}')
        chapter = BASE / f'coverage/{w["group"]}.md'
        if not chapter.is_file() or f'## {w["id"]} —' not in chapter.read_text():
            errors.append(f'Missing workstream chapter: {w["id"]}')
        elif any(f'`{n}`' not in chapter.read_text() for n in w['physical'] + w['logical'] + w['candidates']):
            errors.append(f'Chapter missing assigned record: {w["id"]}')
    for edge in plan['activation_prerequisites']:
        if edge['domain'] not in work or not set(edge['requires']) <= set(work):
            errors.append('Unknown conditional activation prerequisite')
    specialties = plan['specialty_transfer']
    if {s['id'] for s in specialties} != {f'S{i:02}' for i in range(1, 37)} or len(specialties) != 36:
        errors.append('36-family specialty transfer coverage missing/duplicated')
    for s in specialties:
        if not set(s['workstreams']) <= set(work) or not s['remaining']:
            errors.append(f'Specialty has missing route/gap: {s["id"]}')
    page_rows = plan['page_crosswalk']
    page_source = {}
    for source in (ROOT / 'docs/applications/pages').glob('*.md'):
        for match in re.finditer(r'^\| `([^`]+)`[^|]*\| `([^`]+)`', source.read_text(), re.M):
            if match[1] in page_source:
                errors.append(f'Duplicate canonical page key: {match[1]}')
            page_source[match[1]] = (match[2], str(source.relative_to(ROOT)))
    pages = {r['page_key']: r for r in page_rows}
    if len(pages) != len(page_rows) or set(pages) != set(page_source):
        errors.append('Page coverage missing/duplicated')
    for key, row in pages.items():
        if (row['route'], row['source']) != page_source.get(key) or not set(row['workstreams']) <= set(work):
            errors.append(f'Page route/source/owner drift: {key}')
    metrics = plan['metric_crosswalk']
    actual_metrics = set(re.findall(r'^\| (K\d\d) ', (ROOT / 'docs/applications/reporting-and-insights.md').read_text(), re.M))
    if {r['metric_key'] for r in metrics} != actual_metrics or len(metrics) != len(actual_metrics):
        errors.append('KPI coverage missing/duplicated')
    gaps = plan['prior_gap_crosswalk']
    if {r['gap_key'] for r in gaps} != {f'G{i:02}' for i in range(1, 40)} or len(gaps) != 39:
        errors.append('Earlier G01-G39 coverage missing/duplicated')
    for row in metrics + gaps:
        if not set(row['workstreams']) <= set(work) or not (ROOT / row['source']).is_file():
            errors.append('Metric/gap has invalid source or workstream')
    overview = (BASE / 'coverage/README.md').read_text()
    for w in work.values():
        pattern = rf'^\| {w["id"]} —[^|]+\| {len(w["physical"])} \| {len(w["logical"])} \| {len(w["candidates"])} \| {w["wave"]} \|'
        if not re.search(pattern, overview, re.M):
            errors.append(f'Human matrix count/wave drift: {w["id"]}')
    result = dict(status='pass' if not errors else 'fail',date=plan['date'],workstreams=len(work),physical_baseline_tables=len(physical),logical_dictionary_only_records=len(logical),existing_logical_definitions_reconciled=len(spec['source_definitions']) + len(logical),candidate_records=len(candidates),candidate_domain_field_gaps=sum(len(c['field_gaps']) for c in candidates),candidate_relationship_endpoints=sum(len(c['relationships']) for c in candidates),specialty_transfer_families=len(specialties),candidate_page_keys=len(pages),candidate_metrics=len(metrics),earlier_gap_contracts=len(gaps),specification_waves=len(waves),errors=errors,limits='Static coverage consistency only; no proof of complete specialty dictionaries, SQL, constraints, clinical/legal correctness, runtime access, scale or implementation.')
    (BASE / 'coverage/validation.json').write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps(result, indent=2))
    return bool(errors)


if __name__ == '__main__':
    sys.exit(main())
