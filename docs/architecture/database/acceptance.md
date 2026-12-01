# First-slice walkthrough and database acceptance matrix

Status: fictional paper walkthrough and required later tests. No inserts, queries, role grants or browser actions have been executed.

## One working path

1. Commission the real initial operator through the selected bootstrap; create actual platform actor/binding, SYS metadata, business data space and permanent RVP namespace. This is the later accountable setup procedure, not an anonymous sign-up or seed migration.
2. In the fictional domain case, capture Sunrise's party/facility, North and South sites and consultation service. Create local doctor person/engagement/assignments, verified applicable clinical authority and exact scoped system actions; directory names alone do not grant them.
3. North reception registers Meera with reported name but no DOB or age. Create patient_record, same-tuple revision 1, typed reference and explicit North intake/record-authority binding in one operation. Allocate RVP-PAT-00000001, keeping its UUID internal. Reception can see the permitted registration immediately; no appointment/contact is fabricated.
4. If booked, create a request and ranked requested dates, then an actual appointment and supported offered session link. A preference is not confirmation; unknown source confirmation timing can remain honest text. If walk-in, skip the booking records.
5. Record actual North arrival/attendance with its Subject/time precision. A booked arrival links to the actual appointment through an association with its checked basis; reprinting a slip does not do this.
6. An authorised doctor starts the actual contact. Capture actual participation and compatible actor/person/work/clinical scope; requested or scheduled doctor is not silently treated as performer. Create the same patient's North-scoped contact, not another patient or appointment.
7. If permitted demographics change, compare expected row_version, create revision 2, update the current projection/pointer and meaningful audit under the actual writer. The prior snapshot and any issued documents stay unchanged. Retrying the same operation returns the same intended result.

Full notes/signature, procedure codes, report review, file bytes, hospital admission workflows, billing/payment/insurance and patient portal are not claimed from consultation-start storage.

## Later runtime checks

| ID | Scenario | Required database/command evidence |
| --- | --- | --- |
| DB-01 | Fresh local replay and bootstrap | All schemas/tables/FKs/guards/roles valid; no fake audit/Auth UUID or null Common field |
| DB-02 | Registration without DOB/age/booking | Actual supplied name/uncertainty saved; no invented date, age text, global person or appointment |
| DB-03 | Supplied reported age, as-of unknown | Unit plus actual uncertainty source retained; no exact DOB derived |
| DB-04 | Subject source-only with description but no reference | Description plus actual issuer/exact evidence works; no forced patient number/unidentified classification |
| DB-05 | North intake before any appointment | Correct registration projection visible to North reception immediately |
| DB-06 | Wrong business selector/FK/public ID | Composite FK/guard/row access reject wrong-space association and read/count/attachment metadata leakage |
| DB-07 | Shared phone/address or doctor at two businesses | No global person merge, cross-business chart or representation grant |
| DB-08 | North reception plus South signing role | Cannot sign/start unauthorised North clinical work by grant stitching |
| DB-09 | Complete resource requires both sites | One-site access denied; complete compatible paths or separately defined meaningful partial projection required |
| DB-10 | Same operation raced/retried | One intended registration/arrival/effect and same references; changed input under same key conflicts |
| DB-11 | Two different concurrent RVP patient creates | Different public sequences, no MAX+1 collision; no counter metadata permission exposed |
| DB-12 | Suffix grows past eight digits | Canonical full reference grows without truncation/reset; numeric sort and BigInt remain exact |
| DB-13 | Actor/context missing or supplied by client | Row write fails; server never accepts caller audit/approver/scope fields |
| DB-14 | Pool reused after failure/rollback | No actor A/context carried into actor B/new request |
| DB-15 | First bootstrap actor/namespace/catalogue cycles | Only trusted initial exception; all concrete FKs/metadata/actual identity valid by commit; failure rolls back |
| DB-16 | Current registration pointer references another patient revision | Composite owner FK/equality guard reject; old snapshots immutable |
| DB-17 | Child role binding/scope member changes after proposal seal | Guard rejects mutation under same decision/material version; new effect/review required |
| DB-18 | Stale row/material revision or concurrent approvals | Controlled conflict, no silent overwrite or reusing outdated effect |
| DB-19 | Wrong vocabulary family/version or unknown local state | Composite FK/family guard/semantic handler reject; labels/colors do not create an executable transition |
| DB-20 | Confirmed outside arrangement has partial timing | Preserve source_timing_text plus actual service context; no fake scheduled date/slot |
| DB-21 | Location/supersedes/prior-reference cycle raced | Parent/hierarchy lock plus deferred guard reject cycles and cross-site parents |
| DB-22 | Source contributor/evidence unknown | Preserve actual source attribution/description, no fabricated local actor/file/clinical verification |
| DB-23 | File object before P1.7 | Null gate holds; narrative/actual locator acceptable; no unchecked storage FK or private URL |
| DB-24 | Expired/revoked/changed approval or delegation | Protected execution rechecks actual compatible current path; no second confirmed effect |
| DB-25 | Source/auth UUID not v7 | Preserve external value; local id still obeys v7; no bit-rewriting |
| DB-26 | Direct role/source metadata enumeration | Only verified internal fact purpose; no general browser table API or recursive policy bypass |
| DB-27 | Indexed authorised pagination | Counts/filter before page, stable time/id ordering, no forbidden-field search; query plan uses intended scope/joins |
| DB-28 | Actor/site/business closed or record cancelled | Retain references/history; no cascade delete, code reassignment or sequence rewind |
| DB-29 | Migrations/fixture reset aimed at shared hosted project | No implicit remote apply/reset from local docs/test commands |
| DB-30 | Code/model/source changed after spec | Fingerprint/field-map/structural check flags drift; update physical contract deliberately |

The repository's static checker validates document/field/FK/index shape only. Actual output/results for these scenarios must be recorded during P3–P5; none is a witnessed runtime pass now.
