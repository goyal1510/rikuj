# Staff UI Audit Resume — 7 December 2026

Target: personal Rikuj checkout on main, HEAD 441542d. Instance: one owned local server, http://localhost:3191 (127.0.0.1 health), fake account entry only. No base instance for before screenshots; no checkout switching. The user resumed the full existing UI goal; the saved baseline and remaining audit177 define scope. Prior turn populated and deployed review fixtures, yielding authoritative code and hosted evidence; classify it as progress, not a wait.

The four-day gap and intervening fixture rollout mean older browser records are not assumed present. Preserve existing browser data; create one named fictional patient if the prior Arpita record is absent. Continue in dependency order without waiting for routine approvals. Existing 190-destination catalogue and UI01–09 coverage remain authoritative; completing a few checks does not complete the broad goal.

## Inventory and matrix

| ID | Source | Modality / entry | Check and pass criterion | Witness |
| --- | --- | --- | --- | --- |
| H1 | BASE | CLI /api/health and fake entry | owned Ready; HTTP200; correct scoped shell | h1-health.txt / h1-entry.md |
| B06 | BASE | Schedules → new session; patient registration; appointments → arrival | configured future appointment can change and cancel preserving history; separate walk-in retains same patient and can route | b06-flow.md |
| B07 | BASE | doctor consultation and plan | same arrival starts one consultation; draft/sign/correction history and future plan retain actual patient/source | b07-flow.md |
| B08 | BASE | patient documents/requests and records | tiny upload/open, purpose-specific patient request/response and actual attached record links | b08-flow.md |
| D01 | DIFF | patient/arrival/claim context switch | actual clinic-scoped records cannot be mistaken for another patient's record | d01-scope.md |
| D02 | DIFF | clinical capture actions | four existing source hints keep source patient; invalid source does not produce a record | d02-capture.md |
| D03 | DIFF | populated queue toolbar | search, columns, grouping, density and pagination retain scoped data | d03-table.md |
| R1 | DIFF | review fixture install | prior fixture change b143576 adds data; do not reset or reseed user edits; ordinary refresh preserves this run's changes | r1-refresh.md |

Other audit177 rows remain pending for later increments, not implicitly passed. Inspect actual feature owners before actions; source diff since completed expansion176 is the later review-fixture rollout plus saved documentation, with no current unstaged implementation at start.

## Budgets and safeguards

One browser tab, desktop1440×1000 and narrow390×844 where relevant. Maximum120minutes active audit for this tranche, no external jobs/live actions; no DB/API/migrations/authentication/hosting/push. At most12 top-level new fictional objects and one tiny plaintext file; record exact IDs and retain them. Only the owned dev server may be stopped around required serial validation. Heavy local tests/build/typechecks use codex-heavy with two workers. Async checks capped10minutes and wait in≤60second increments. No agent/session/child dispatch system under test. Any temporary fault must be exact-record scoped and removed byte-for-byte; no such probe in initial B06–B08 tranche.

Report passes only against observed UI/assertions; failed app paths remain failed until diagnosed/fixed and re-witnessed. Run targeted checks after changes; broaden build/type/boundary proof only when justified. Do not add new modules or discretionary visual refinements in place of finishing the workflow proof.


## Continued Original Audit Rows

Under the same explicit full-goal authorisation, continue original run177 B09 through Diagnostics laboratory request → specimen/work/report and Imaging Requests → study → report; report-version change retained as a draft. B10 continues from Stock → holding/count and Purchasing → request/order-version/delivery before pharmacy supply/returns. These are original traced baseline entry points, not newly invented modules. The same120minute/12new-record/one-file/local-only budget remains; diagnostics used existing records plus one draft version, no additional top-level object. Final broad checks run serially after the two source fixes; remaining browser cases stay open.
