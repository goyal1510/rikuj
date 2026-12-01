# Patient and authorised helper surface

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-and-authorised-helper-surface"></a>

### Patient and authorised-helper surface

Patient-facing conceptual surface with its own session/context checks. Phone web comparison baseline; native app not selected. Only permitted released/local information is shown. The account holder chooses an authorised patient context; shared phone/family relationship not a grant.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `portal.login` — Patient sign in | `/login` | G | Authenticate account; resolve authorised patient context | No guessed mobile-number-to-patient binding |
| `portal.context` — Choose patient context | `/people` | G | Choose self or specifically authorised representation | Not a universal family patient browser |
| `portal.home` — Home | `/home` | S | See relevant appointments/released items and requests | No undisclosed staff work or internal notes |
| `portal.appointments` — My appointments | `/appointments` | S | View requests and arranged bookings | No-show/cancel/arrival kept distinct |
| `portal.book` — Request appointment | `/appointments/new` | R | Submit service/site/date preference | Submission not confirmed booking or clinical triage |
| `portal.appointment` — Appointment detail | `/appointments/{appointment}/detail` | R | Request change/cancel and see applicable confirmation | Helper actions require purpose-specific authority |
| `portal.records` — My released records | `/records` | S | Browse permitted released reports/instructions/summary | Not the full staff chart by default |
| `portal.document` — Released record detail | `/records/{document}/detail` | R | View/download permitted version; identify amendment | Download is not clinical review or guaranteed comprehension |
| `portal.money` — Bills and payments | `/payments` | S | See own permitted responsibility, bills and receipts | Amount owed by another party not silently patient liability |
| `portal.bill` — Bill detail | `/bills/{bill}/detail` | R | Inspect issued bill and payment reference | Return from payment provider not automatically confirmed settlement |
| `portal.requests` — My requests | `/requests` | S | View permitted information/service/sharing requests | Do not expose internal conversation participants automatically |
| `portal.request` — Request detail | `/requests/{request}/detail` | R | Send relevant response/documents and inspect acknowledged outcome | Upload not verification or blanket clinical consent |
| `portal.services` — Home collection and home services | `/services` | S | Inspect requested/accepted service progress if offered | Service request not assignment or actual delivered work |
| `portal.profile` — My account and sharing | `/account` | U | Manage own contact/channel preferences and representation requests | Clinical particulars correction goes to source owner; account edit not chart rewrite |
