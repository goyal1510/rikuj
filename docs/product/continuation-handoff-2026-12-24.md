# Continuation Handoff — 24 December 2026

Owner: Jayant / Codex. Purpose: single resume snapshot capturing **what is done so far**, **how the current fake-data Staff UI and roles work**, and **exactly what is left** before starting the next implementation phase.

Related canonical owners:
- [Staff UI completion and remaining work](staff-ui-status.md)
- [Implementation checklist](implementation-checklist.md)
- [DEC-026 — Server views and database-controlled configuration](../decisions/026-server-views-and-configuration.md)
- [Server view execution contract](../architecture/execution/server-view-contract.md)
- [Server view physical gap review](../architecture/database/platform/server-view-gap-review.md)

---

## 1. Current State Snapshot

| Track | Status | Evidence / Reality |
| --- | --- | --- |
| **Product & DB design docs** (P0, P1) | Done | Whole-platform coverage matrix, 438-table / 28-schema physical v1 spec, execution/API/file/value contracts |
| **Monorepo & structural DB baseline** (P2, P3 structural) | In progress | Workspace, pinned deps, Drizzle structural migrations exist locally and structurally on the authorised hosted project; **real auth, actor bootstrap, and positive RLS access are not live yet** |
| **Fake-data Staff Web UI** (U0–U6 / C01–C20 / R01–R06 / G01–G04) | **Done** | **30 / 30 acceptance packages (100% of the fake-data UI phase)** — all **161** in-scope staff catalogue destinations covered, pushed to `main` at `1ad8314` |
| **Server views & DB-controlled config** (`DEC-026`) | Design only | Decision, execution contract, and physical gap review committed in this checkpoint; **0% implemented** (no app code, Drizzle schema, or DB migrations changed) |
| **Backend APIs, real auth, live DB wiring** (P4–P5) | Not started | UI still runs on browser-local fake stores and 4 fake logins |
| **Operational policy engines & external systems** (P6) | Not started | No live billing/tax/numbering/ledger, lab/PACS/payer/bank integrations, or AI |
| **Other apps / audiences** | Deferred | **29** patient/helper/partner/company/public destinations + native iOS/Android |
| **QA / work rounds & hosting** (P7–P8) | Deferred | Final phase |

> **Honesty rule:** 100% applies **only** to the fake-data Staff Web UI acceptance phase. There is no single percentage for the whole platform; real backend, auth, policies, and integrations remain ahead.

---

## 2. What Has Been Built So Far (Fake-Data Staff UI)

### Shared Shell & UX Foundation
- Resizable/collapsible sidebar, keyboard page search, bottom-left account & facility switcher, central typed page registry (`apps/care/web/src/config/navigation.ts` and `pages/*.ts`), and consistent action menus/icons/cursors.
- Reusable TanStack table (`@rikuj/ui`): search, filter sheet with pinned actions, active filter indicators/card filters, sort, group, columns, density, paging, and personal saved views.
- Refinements through **229** (`top-bar-217` through `all-filter-indicators-229`) are already saved on `main` (`1ad8314`).
- Note on validation boundary: `756` tests / `141` files + full optimized build passed at `224`; `225`–`229` have targeted browser/formatting/docs/architecture receipts.

### Fictional Connected Dataset
Seeded non-destructively in browser-local stores from `apps/care/web/src/features/review-data/`:
- **2 organizations, 3 facilities** (all `Asia/Kolkata`):
  - **Savera Health → North Clinic** (`clinic`): **90 patients** (`PAT-0…89`)
  - **Savera Health → Jaipur Hospital** (`hospital`): **60 patients** (`PAT-90…149`), plus **32 beds** (16 General Ward + 16 Recovery Ward) and **28 inpatient stays** (`STY-*`)
  - **Riverbend Health → Riverbend Clinic** (`clinic`): **30 patients** (`PAT-150…179`, completely isolated from Savera)
- Intentional realistic gaps are preserved: missing DOBs, missing phone numbers, `provisional` / `needs_review` registrations, `uncertain` allergies/medicines, and cancelled appointments with reasons.

### The 4 Fake Logins (`apps/care/web/src/config/workspace.ts`)

| Login | Name & Email | Facilities | Key Access / Duties | Intentionally Blocked |
| --- | --- | --- | --- | --- |
| **Administrator** | Anjali Sharma (`anjali@rikuj.example`) | All 3 (North Clinic, Jaipur Hospital, Riverbend Clinic) | Operations, diagnostics/lab/imaging ops, pharmacy/stock/purchasing, finance/accounts, people/payroll, reports/management overview, administration, disclosure approval, stewardship, Blood Centre, Mortuary, Team Work, bed allocation, departure | Cannot start consultations, draft/sign doctor notes, add addendums, draft plans, or issue prescriptions (doctor-only) |
| **Doctor** | Dr Nandini Rao (`nandini@rikuj.example`) | North Clinic, Jaipur Hospital (Savera only) | Clinical (consultations, plans, work, investigations, prescriptions, results review, follow-up), Hospital view when on Jaipur Hospital, Home Services field work, Records/Incidents/Grievances; **only login that can draft/sign notes, add addendums, draft plans, record work, and issue prescriptions** | No registration/appointment edits, Finance/Accounts, lab/imaging bench ops, pharmacy/stock/purchasing, people/payroll, reports, admin setup, or Riverbend Clinic |
| **Nurse** | Kavita Menon (`kavita@rikuj.example`) | Jaipur Hospital only | Hospital (Admissions, Wards & Beds, Nursing Work, Discharges, Bed Readiness, ER, OT, Critical Care), nursing receipts, ward care notes, Home Services field work, Records/Incidents/Grievances | No OPD clinical/doctor signing, registration edits, finance/accounts, diagnostics ops, pharmacy/stock/purchasing, people, reports, admin, North Clinic, or Riverbend Clinic |
| **Reception** | Rohan Mehta (`rohan@rikuj.example`) | North Clinic only | Patients (Directory + Registration Review), Scheduling (requests, appointments, arrivals), funding coverage entry, Records/Incidents/Grievances, read-only directories/access/audit | No Clinical, Hospital, Diagnostics, Pharmacy/Stock/Purchasing, Billing/Accounts, People, Ops, Reports, or Admin setup |

### Core Connected Flows (Presentation-Only)
- **OPD Clinic:** Reception registers patient + books/confirms appointment + records funding coverage + checks in arrival → Doctor starts consultation from same attendance, drafts/signs note (+ addendum), creates treatment plan, investigation request, and issued prescription → Admin/Ops processes lab specimen/result/release (feeds back to Doctor's Results Awaiting Review) and prepares/dispenses pharmacy order → Admin/Finance records performed work → charge → bill draft → collection.
- **Hospital Inpatient (Jaipur Hospital only):** Doctor admits → Admin allocates/moves bed → Nurse records nursing receipt & care notes → Doctor records discharge decision & signed summary `v1` → Admin records physical departure → Bed readiness resets (`check_needed` → `ready`).
- **Financial Separation:** Performed work (`WRK-*`) → Charge review (`CHG-*`) → Bill draft (`BLD-*` / `BIL-*`) → Funding / Claim → Collection receipt (`COL-*`) → Allocation / Refund as separate facts.
- **Important caveat:** Login, roles, and data are local browser simulation only (`apps/care/web/src/features/access/local-session.ts`). Nothing enforces real server security yet.

---

## 3. Where Work Stopped (Open Question)

The previous Codex session (`01a1c04e-5c88-7570-9cac-1f7782dc0e35`) stopped on **21 December 2026** with this unanswered question:
> *"can we do with the current setup we have ?"*

Answer that first when resuming — check what the current local Drizzle/Supabase/monorepo setup already covers versus what needs to be added before starting `DEC-026` Phase 1.

---

## 4. What Is Left (Ordered Execution Roadmap)

### Immediate — `DEC-026` (Server Views & DB-Controlled Configuration)
Recommended order: build as one shared foundation, pilot on **Patient Directory**, then expand to other modules.

1. **Phase 1 — Reconcile the physical specification (V1)**
   - Compare the proposed delta in [server-view-gap-review.md](../architecture/database/platform/server-view-gap-review.md) against the existing 438-table / Drizzle definitions.
   - Proposed reusable owners: `reference.code_sets*`, `applications.option_presentation_versions`, `page_configuration_versions`, `preference_versions`, `saved_views`, `analytics.metric_definition_versions`, `report_definition_versions`, and existing IAM/audit owners.
   - Proposed **9 new supporting tables**: `view_state_snapshots`, `view_state_scope_members`, `saved_view_revisions`, `view_access_grants`, 4 page-config child tables (`page_column_definitions`, `page_filter_definitions`, `page_group_definitions`, `page_card_definitions`), and `option_availability_versions`.
   - Proposed patient gap fix: optional `gender_option_value_id` FK on `patient.patient_particulars` (currently only source text).
   - Settle TTL/expiry (24h temp state vs 15m cursor), sharing/grant rules, relative dates, JSON migration, and quotas **before** generating Drizzle migrations.
2. **Phase 2 — Database-backed configuration management**
   - Governed options, columns, filters, groups, cards, defaults; publish/version/inactivate without frontend edits.
3. **Phase 3 — Protected view state & opaque URLs**
   - 192-bit random `view_ref` URLs (`/patients?view=<ref>`), immutable snapshots, saved-view revisions, personal preferences, expiry/revocation, CSRF/idempotency, and access revalidation.
4. **Phase 4 — Patient Directory pilot (`SV01`–`SV20`)**
   - Real server search/filter/sort/cursor paging, grouping, card counts, inactive-option history, Reset, Back/Forward, and refresh.
   - End-to-end test chain: configure gender option → select on patient → filter/group by it → refresh URL → inactivate option → confirm existing records still display properly.
5. **Phase 5 — Roll out across remaining modules**
   - Connect each existing table owner through the same shared query/configuration interfaces.

### Broader Deferred Product Work
1. **Real authentication, SSO & RBAC/ABAC** — replace fake logins with real sessions, verified first-actor bootstrap, scoped org/site grants, field projections, and server audit.
2. **Database/API integration & durable files** — connect each module UI to durable Drizzle/Supabase APIs, transactions, cursor pagination, conflict/retry handling, and real storage/upload scanning.
3. **Operational clinical & financial policy engines** — ward/shift cover, signatory/dispensing authority, real invoice/tax/numbering, ledger posting/refunds/period close, and specialty rules.
4. **External systems, automation & AI** — real lab/PACS/instrument/payer/bank connections, transcription/extraction, and automated actions.
5. **Other audiences / apps** — **29** patient/helper/partner/company/public catalogue destinations + native iOS/Android.
6. **QA / work rounds & hosting** — full QA/work-round design, production hosting, security hardening, monitoring, backups/restores, and release operations.

---

## 5. Verification Command Reminders

- Documentation changes: `python3 scripts/docs/check_docs.py`
- Platform/database spec changes: `python3 scripts/docs/check_platform_spec.py --self-test` and `python3 scripts/docs/render_platform_spec.py`
- Execution/toolchain contracts: `python3 scripts/docs/check_execution_contracts.py --self-test`
- Migrations: Drizzle-owned under `drizzle/` (`pnpm db:generate`, `pnpm db:migrations:check`). Never add application SQL to `supabase/migrations` or reset the shared hosted project.
