#!/usr/bin/env python3
"""Render the selected documentation registry; emits no runtime routes or schemas."""
from pathlib import Path
import json

ROOT=Path(__file__).resolve().parents[2]
EXEC=ROOT/'docs/architecture/execution'


def main():
    r=json.loads((EXEC/'registry.json').read_text())
    coverage=json.loads((ROOT/'docs/architecture/database/coverage/inventory.json').read_text())
    work={w['id']:w for w in coverage['workstreams']}
    lines=['# Whole-platform command and query catalogue','',f'Status: selected documentation design, {r["date"]}. **No implemented endpoints, SDK or client.** [API](api-contract.md), [transaction](transaction-contract.md), [file](file-contract.md) and [value](value-contract.md) contracts are mandatory. [Exact field/operation registry](registry.json) · [Verification](verification.md).','','Descriptive API paths are centrally selected. C01–C50 are coverage IDs, not route selectors, roles or client-supplied authority. Each operation has an explicit target, result owner, capability, input/control profile, preconditions, effect boundary and writer set in JSON. This is not generic table CRUD.','','## Input/action modes','','| Mode | Input boundary |','| --- | --- |','| draft | Exact draft/proposed fields and typed parts only, mode-denied milestone fields rejected; existing parent/material version checked. |','| source | Original source facts/time/issuer/evidence; trusted channel/writer derived, no invented local performance/payment/authority. |','| transition / decide / execute / dispatch | Existing target/expected versions/reason/evidence and sealed material where needed; no attributes or changed amount/payee payload. |','| worker / internal | Authenticated service/private port only, no browser route, exact lease/material/source contract. |','| query | Bounded current-scope/projection; no business-record writes, source-only identity preserved. |','','The field profiles identify exact permitted DTO vocabulary. Reference wire fields carry branded public refs, code selections carry published value/version refs, money/quantities are strings. Common/audit/scope/provider path/digest fields are not mass-assignable. Public/proposed record inputs remain subject to the exact domain/field/parent authority; parts are static members, not caller table dispatch. A new root never needs a fictional prior ETag.','','## Domain operations','']
    for w in r['workstreams']:
        owner=work[w['id']]
        lines += ['### '+w['id']+' — '+w['title'],'','**Root:** `'+w['root_table']+'`. **API group:** `'+w['api_base']+'`. [Physical fields/constraints](../database/platform/domains/'+owner['group']+'.md).','', '**Queries:** '+ '; '.join('`'+q['method']+' '+q['path']+'` ('+q['key']+', '+q['projection_key']+')' for q in r['queries'] if q['workstream']==w['id'])+'.','','| Key | Mode / channel | Input target → resulting fact | Endpoint |','| --- | --- | --- | --- |']
        for o in r['operations']:
            if o['workstream']!=w['id']:continue
            target=o['target_table']+' → '+o['primary_table']
            lines.append('| `'+o['key']+'` | '+o['kind']+' / '+o['channel']+' | `'+target+'` | '+('`'+o['method']+' '+o['path']+'`' if o['path'] else 'Private typed port')+' |')
        lines += ['', '**Required domain result:** '+owner['acceptance'],'']
    lines += ['## Surface and cross-cutting operations','','| Key | Audience/channel | Path | Boundary |','| --- | --- | --- | --- |']
    for o in r['crosscutting_operations']:
        lines.append('| `'+o['key']+'` | '+o['channel']+' | '+('`'+o['method']+' '+o['path']+'`' if o['path'] else 'Internal commissioning only')+' | '+o['rule']+' |')
    lines += ['', '## Persistence and activation','','Every selected physical record has an explicit-operation, private-aggregate or internal-technical writer in JSON. Only the owning semantic action can invoke its typed port. Transition/execution parts are derived from sealed material, not accepted as editable payload. Counter/reference/audit/compiled catalogue and real commissioning are never browser CRUD. A page/menu/query capability does not grant all linked parts.','','Patient/helper, partner, company and public adapters are separately bounded deferred audiences; no staff role toggle impersonates them. Fixed-host public intake uses a verified service writer for an untrusted enquiry, not an invented anonymous clinical actor. Their client/runtime is not built now.','','Static coverage proves bindings/metadata only. Domain transactions, exact ports/schemas/projections, provider behaviour, current RLS/session/role and browser flows require the later local acceptance matrix.']
    (EXEC/'catalogue.md').write_text('\n'.join(lines)+'\n')
    print('Rendered',len(r['operations']),'domain operations,',len(r['queries']),'queries and',len(r['crosscutting_operations']),'cross-cutting adapters; no runtime emitted.')


if __name__=='__main__':main()
