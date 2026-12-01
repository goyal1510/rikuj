# Home services

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="home-services"></a>

### Home services

Staff surface for an independent home-care operator or enabled hospital home service. Coordinator manages acceptance and allocation; assigned competent professional documents actual work. Referrer/purchaser/helper/recipient capacities remain separate.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `home.intake` — Home-service enquiries and requests | `/home-services/requests` | S | Capture requested service, source and needs for assessment | Enquiry not accepted service or clinical plan |
| `home.request` — Home-service request detail | `/home-services/requests/{request}/detail` | R | Record assessment/acceptance/refusal and supplied documents | External discharge is not acceptance or permission to access full chart |
| `home.agreements` — Service arrangements | `/home-services/arrangements` | S | Track agreed scope, schedule, payer and equipment context | Contract/package not actual completed work |
| `home.arrangement` — Service arrangement detail | `/home-services/arrangements/{arrangement}/detail` | R | Inspect agreed version and changes/remaining work | Clinical instruction, employment and financial agreement distinct |
| `home.schedule` — Service schedule | `/home-services/schedule` | S | Allocate accepted work and handle changed/cancelled service | Assignment is not acknowledged responsibility or attendance |
| `home.field` — My field work | `/home-services/my-work` | S | See own permitted task/location/current instructions | Phone candidate; no assumed offline writes or continuous location tracking |
| `home.service` — Service occurrence detail | `/home-services/services/{service}/detail` | R | Record arrival, actual care, interruption and attributable handover | Repeated sessions/shifts remain distinct occurrences |
| `home.pending` — Pending handovers and cover | `/home-services/handovers` | S | Resolve accepted next responsibility and unfinished tasks | Message sent not accepted clinical responsibility |
| `home.equipment` — Equipment supply and custody | `/home-services/equipment` | S | Track physical unit delivery/receipt/use/return | Device product, physical unit, use, rental obligation and money distinct |
