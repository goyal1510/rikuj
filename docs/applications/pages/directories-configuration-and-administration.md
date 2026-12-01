# Directories configuration and administration

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="directories-configuration-and-administration"></a>

### Directories configuration and administration

Staff surface. Read-only directory visibility and administrative edit powers are different. Patient list is the canonical patient directory; do not duplicate it here. Clinical record authorship and business financial approvals are not granted by being an administrator.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `directory.organisations` — Organisations and facilities | `/directories/facilities` | S | Find business/operator, facility and site details | Party, establishment and physical site are distinct |
| `directory.doctors` — Doctors and professionals | `/directories/professionals` | S | Find relevant professional/service/registration context | Role-specific credentials; no assumption every worker is doctor |
| `directory.services` — Services and procedures | `/directories/services` | S | Find service definitions and applicable versions | Specialty targets/codes optional; no US CPT dependency imposed |
| `directory.tests` — Tests and panels | `/directories/tests` | S | Find offered tests/panels/specimen requirements as maintained | Panel item and laboratory acceptance/performance distinct |
| `directory.products` — Medicines products and devices | `/directories/products` | S | Find catalogue product/unit descriptions | Catalogue not batch/physical unit or authorised substitution |
| `directory.payers` — Payers schemes and employers | `/directories/funding-parties` | S | Find payer/TPA/scheme/employer identity/source mapping | Listing not participation, eligibility or payment authority |
| `directory.partners` — Partner businesses | `/directories/partners` | S | Find external lab/pharmacy/home-care/supplier contacts | Directory visibility not shared patient access |
| `directory.codes` — Classifications and terminology | `/directories/classifications` | S | Inspect selected codes/system/version/meaning | Licensing/local suitability/version choices remain open; no automatic full code import |
| `directory.detail` — Directory entry detail | `/directories/{kind}/{entry}/detail` | R | Inspect context-specific entry/history/source | Kind resolved against permitted catalogue; not arbitrary table browse |
| `admin.facility` — Organisation and service setup | `/administration/facility` | S | Configure approved facility/sites/departments/offered services | Plain hierarchy not forced universal legal structure |
| `admin.schedules` — Schedules and calendars | `/administration/schedules` | S | Manage authorised sessions/capacity/closure | Definition change not retroactive appointment rewrite |
| `admin.rates` — Rates and funding configuration | `/administration/rates` | S | Version applicable rates/package terms and approval policy | Definition not application to a particular bill |
| `admin.users` — Users and access | `/administration/access` | S | Request/manage scoped accounts, assignments and policy | No hardcoded role list or schema-derived permissions selected |
| `admin.templates` — Templates and options | `/administration/templates` | S | Maintain approved forms/document/options/version bindings | Not unrestricted runtime schema editor; no giant generic JSON design |
| `admin.integrations` — Connections and delivery exceptions | `/administration/connections` | S | Inspect authorised connection configuration and failed exchanges | No raw secrets in browser; external system stays source for its facts |
| `admin.audit` — Access and change audit | `/administration/audit` | S | Review authorised access/change/export evidence | Audit actor not clinical performer; no broad export of sensitive payload |
| `admin.stewardship` — Data stewardship | `/administration/data-stewardship` | S | Review authorised retention/hold/export/recovery work | Legal policy and backup procedures unresolved, not automated deletes |
