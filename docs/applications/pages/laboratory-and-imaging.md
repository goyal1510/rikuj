# Laboratory and imaging

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="laboratory-and-imaging"></a>

### Laboratory and imaging

Staff surface for hospital department, independent lab/collection centre or imaging service. Collection, testing/report authorship and referring clinician review can belong to different operators. See existing laboratory and imaging owners; no universal LIS/PACS replacement selected.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `lab.requests` — Laboratory requests | `/diagnostics/laboratory/requests` | S | Receive/review accepted requested items | Referring order not automatic laboratory acceptance |
| `lab.new` — Laboratory intake | `/diagnostics/laboratory/requests/new` | R | Capture external/walk-in source and local request | Preserve issuer/reference; no fabricated consultation |
| `lab.request` — Laboratory request detail | `/diagnostics/laboratory/requests/{request}/detail` | R | Link items, collection, reports and unresolved work | Per-item progress; patient/partner financial context separate |
| `lab.collection` — Collection work | `/diagnostics/laboratory/collections` | S | Plan/record sample collection and labelled container context | Collected is not received/tested |
| `lab.specimen` — Specimen detail | `/diagnostics/laboratory/specimens/{specimen}/detail` | R | Track receipt, rejection, recollection and custody/derivation | Recollection and derived material not the same event |
| `lab.processing` — Laboratory work | `/diagnostics/laboratory/work` | S | Find accepted work/items and record analytical work context | Instruments/quality checks need deeper subsystem contract |
| `lab.reportedit` — Report preparation | `/diagnostics/laboratory/reports/{report}/edit` | R | Prepare version with attributable source/results | Draft not released; unknown units retained accurately |
| `lab.releasework` — Report review and release | `/diagnostics/laboratory/report-release` | S | Find versions requiring authorised review/release | Collection-only rights do not imply report sign-off |
| `lab.report` — Laboratory report detail | `/diagnostics/laboratory/reports/{report}/detail` | R | Inspect exact version, release/recipient/amendment | Superseded copy remains distinguishable |
| `lab.referral` — Referral laboratory work | `/diagnostics/laboratory/referrals` | S | Track item sent out and returned report | Outside report author preserved; no fake local testing |
| `imaging.requests` — Imaging requests | `/diagnostics/imaging/requests` | S | Review accepted studies and scheduling work | Scheduling/preparation versus actual acquisition |
| `imaging.study` — Imaging study detail | `/diagnostics/imaging/studies/{study}/detail` | R | Link request, performed study, images and report context | Image viewer/archive may remain external; no storage commitment |
| `imaging.reports` — Imaging reporting work | `/diagnostics/imaging/reporting` | S | Prepare/review/release authorised report version | Image acquisition is not report authorisation |
| `imaging.report` — Imaging report detail | `/diagnostics/imaging/reports/{report}/detail` | R | Inspect report/version and permitted image links | Viewing images not blanket access or clinical review |
