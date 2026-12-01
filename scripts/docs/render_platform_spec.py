#!/usr/bin/env python3
"""Render the selected physical documentation JSON; never emit ORM or SQL."""
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / 'docs/architecture/database/platform'


def plain(value):
    s = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', str(value))
    return re.sub(r'\s+', ' ', s).replace('|', '&#124;').strip()


def render():
    spec = json.loads((BASE / 'specification.json').read_text())
    tables = {t['name']: t for t in spec['tables']}
    groups = {}
    for table in tables.values():
        groups.setdefault(table['document'], []).append(table)
    for relative, owners in groups.items():
        target = BASE / relative
        target.parent.mkdir(exist_ok=True)
        title = relative.split('/')[-1].removesuffix('.md')[3:].replace('-', ' ').title()
        out = [f'# {title} — selected physical v1', '', 'Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).', '', 'R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.', '', '## Tables', '']
        for t in owners:
            out.append(f'- [{t["name"]}](#{t["name"].replace(".", "-")}) — {t["purpose"]}')
        for t in owners:
            out += ['', f'<a id="{t["name"].replace(".", "-")}"></a>', '', f'## `{t["name"]}`', '', plain(t['purpose']), '', f'**Ownership:** {t["scope"]}. **Coverage:** {t["workstream"]}. **Specification wave:** {t["phase"]}. **Registered public-ID kind:** `{t["kind"]}`. **Typed context owner:** {"yes" if t["addressable"] else "no; infrastructure exemption"}.', '', f'**Canonical input:** [{Path(t["source"]).name}](../../../../{t["source"].removeprefix("docs/")}). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.', '', '### Fields', '', '| Field | Type | R/C/O | Target / meaning and condition |', '| --- | --- | --- | --- |']
            for c in t['columns']:
                meaning = plain(c.get('meaning', ''))
                condition = plain(c.get('rule', ''))
                if meaning and meaning != condition:
                    condition = meaning + ' ' + condition
                target_text = ('`' + c['reference'] + '`; ') if c.get('reference') else ''
                out.append(f'| `{c["name"]}` | `{c["type"]}` | {c["required"]} | {target_text}{condition} |')
            out += ['', '### Constraints and transactional guards', '']
            for c in t['constraints']:
                text = c.get('rule') or ', '.join(c.get('columns', []))
                if text.startswith('CANONICAL RECORD CONDITIONS:'):
                    text = 'Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.'
                out.append(f'- `{c["name"]}` — {c["kind"]}: {plain(text)}')
            out += ['', '### Concrete relationships', '', 'All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.', '', '| FK name | Local columns | Target columns | Index / scope contract |', '| --- | --- | --- | --- |']
            for fk in t['foreign_keys']:
                owner = tables[fk['target']]
                url = owner['document'].split('/')[-1] + '#' + owner['name'].replace('.', '-')
                out.append(f'| `{fk["name"]}` | '+', '.join('`'+c+'`' for c in fk['columns'])+' | ['+owner['name']+']('+url+') ('+', '.join('`'+c+'`' for c in fk['target_columns'])+') | '+plain(fk.get('index_policy', 'Concrete same-space scope and static kind/subject agreement required.'))+' |')
            out += ['', '### Indexes', '', '| Index | Ordered columns | Unique | Predicate | Served workload |', '| --- | --- | --- | --- | --- |']
            for ix in t['indexes']:
                out.append(f'| `{ix["name"]}` | '+', '.join('`'+c+'`' for c in ix['columns'])+' | '+str(ix['unique']).lower()+' | '+plain(ix.get('predicate') or 'none')+' | '+plain(ix['purpose'])+' |')
            out += ['', '**Read/write boundary:** '+t['query_contract'], '', '**Activation:** '+t['activation_contract'], '']
        target.write_text('\n'.join(out)+'\n')
    print(f'Rendered {len(tables)} table sections in {len(groups)} domain chapters; no SQL generated.')


if __name__ == '__main__':
    render()
