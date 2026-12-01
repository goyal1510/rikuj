# Records coordination and document work

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="records-coordination-and-document-work"></a>

### Records coordination and document work

Staff surface across settings. Records custodian owns release/custody; clinical author/reviewer owns clinical content; request initiator/receiver owns their portion of coordination. Context may be patient, stay, test, claim or business process.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `records.documents` — Document work | `/records/documents` | S | Review received/uploaded items, incomplete indexing and versions | Upload success not clinical review or authority to share |
| `records.document` — Document detail | `/records/documents/{document}/detail` | R | Inspect issuer/source/version and linked record purpose | Same file can concern several dated entries; no copied clinical fact assumed |
| `records.referrals` — Referrals and transfers | `/coordination/referrals` | S | Track sending request and accepted onward work | Referral recommendation not receiving acceptance or actual arrival |
| `records.referral` — Referral/transfer detail | `/coordination/referrals/{referral}/detail` | R | Inspect packet/version, sender/receiver and confirmed handoff | Distinct businesses retain their own records and authority |
| `records.requests` — Information requests | `/coordination/requests` | S | Find patient/claim/service-specific requests and conversations | Attach narrow context; conversation not a clinical/financial decision |
| `records.request` — Request conversation | `/coordination/requests/{request}/detail` | R | Exchange scoped messages/attachments and response evidence | Who may reply, view and act remains selected policy work |
| `records.release` — Record-sharing requests | `/records/sharing` | S | Review requested purpose/recipient/scope and release decision | Family label/login not blanket authority |
| `records.releasedetail` — Sharing request detail | `/records/sharing/{request}/detail` | R | Inspect permitted version, release, delivery and receipt | Delivery/download not comprehension or clinical review |
| `records.corrections` — Record correction requests | `/records/corrections` | S | Route correction to actual owning function | Admin correction not overwrite of signed clinical note |
