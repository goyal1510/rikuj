# Application-Wide Active Table Filters — 229

All current staff-feature shared table filter compositions now declare their applied count and page-owned reset. The audit covers35source compositions:31immediate,3staged and1forwarding wrapper. This is not a count of routes; shared factories and embedded patient views reuse these owners. [Exact wiring inventory](filter-wiring.json) has zero missing indicators/resets. [Immediate reset-baseline comparison](reset-baselines.json) checks31compositions with zero mismatches.

The five remaining standalone list filters moved into the common Filters & Groups sheet: Registration Review, Clinical Worklist, Documents, Referrals and Transport. Their source predicates/options remain unchanged. Other migrated compositions now declare active counts without changing their predicates or defaults. WorkItemsTable forwards the explicit count for report cohorts while preserving staged Team Work actions.

The indicator counts deviations from each page's reset defaults, plus selected grouping. Default queue scopes such as Active Work/Pending Work remain that queue's baseline; Reset restores that baseline rather than widening every queue to all historical records. Search text is already directly visible; column visibility/density/page size are table options and do not increment the filter indicator. Report-generation date ranges/snapshot controls and local workspace tabs retain their own meaning; they are not silently moved into the table filter count.

## Summary-Card Audit

The only current MetricCard selection sites are Patient Directory's Total Patients and mapped status cards. They already share the sheet state from228. Other summary cards remain descriptive or navigate to another authorized destination; this change does not invent new filter actions on them. No feature uses a duplicate FilterChip row. Shared tint/count/grouping behaviour remains in DataTable.

## Current-Source Browser Checks

[Observed receipts](browser-receipts.json): Registration Review selection activates the trigger; Reset removes that activation. [Scheduling](scheduling-active.jpg) and [Documents](documents-active.jpg) activate after a choice in their sheets. [Team Work](team-work-active.jpg) ignores a draft closed without Apply, activates after Apply and clears the custom choice on Reset. [Work report](report-active.jpg) forwards its cohort count through WorkItemsTable; Reset returns to All Accessible Recorded Work. The report was generated from fake local sources, not written to domain records or submitted externally.

A dedicated background review tab avoids taking over the user's existing review tabs. Some first route transitions waited for local compilation before controls were ready; subsequent current-state checks completed. No observed browser warnings/errors in the final review. No domain records changed, no API/database/migration/hosting action or push.

Source wiring/reset checks, formatting, boundaries and documentation receipts are recorded with this owner. No new unit suite or optimized build is claimed:225records the resource-queue obstruction and224retains its earlier dated successful suite/build. Current-source browser checks cover representative immediate/staged/wrapped behaviour, not a claim of a browser visit to every generated route.

## Source Coverage

| Owner | Mode |
| --- | --- |
| `clinical/clinical-worklist.tsx` | immediate |
| `clinical/follow-up-list.tsx` | staged |
| `coordination/referral-pages.tsx` | immediate |
| `coordination/transport-pages.tsx` | immediate |
| `critical-care/pages.tsx` | immediate |
| `dialysis/pages.tsx` | immediate |
| `directories/directory-list.tsx` | immediate |
| `documents/correction-pages.tsx` | immediate |
| `documents/disclosure-pages.tsx` | immediate |
| `documents/document-list.tsx` | immediate |
| `emergency/pages.tsx` | immediate |
| `home-services/arrangement-pages.tsx` | immediate |
| `home-services/equipment-pages.tsx` | immediate |
| `home-services/handover-pages.tsx` | immediate |
| `home-services/request-pages.tsx` | immediate |
| `home-services/service-pages.tsx` | immediate |
| `home-services/work-queue.tsx` | staged |
| `local/patient-source-pages.tsx` | immediate |
| `maternity/pages.tsx` | immediate |
| `patients/patient-directory.tsx` | immediate |
| `patients/registration-review-page.tsx` | immediate |
| `personal/help-requests.tsx` | immediate |
| `reports/financial-report.tsx` | immediate |
| `reports/report-pages.tsx` | immediate |
| `reports/resource-report.tsx` | immediate |
| `reports/saved-views-page.tsx` | immediate |
| `reports/work-report.tsx` | immediate |
| `scheduling/appointment-list.tsx` | immediate |
| `scheduling/arrivals-page.tsx` | immediate |
| `scheduling/request-pages.tsx` | immediate |
| `setup/access-page.tsx` | immediate |
| `setup/change-audit-page.tsx` | immediate |
| `start/team-work.tsx` | staged |
| `start/work-items-table.tsx` | forwarded |
| `theatre/pages.tsx` | immediate |
