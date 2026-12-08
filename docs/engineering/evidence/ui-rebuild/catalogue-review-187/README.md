# Staff Catalogue And Remaining UI Review — Increment187

Owner: Codex. Personal current checkout, local fictional staff app. No API/database/migration/auth/hosting work or remote push. The goal remains active; this review does not certify every action or state from a route count.

## Authoritative Structural Trace

[Runtime map](runtime-map.json) traces all190original catalogue rows against actual central page definitions and App Router files.161staff/conditional destinations are in scope;29patient/helper, partner, company and public destinations remain deferred. Of the161,149use the exact original key,7have an explicit reviewed runtime rename and5are embedded workflows. There are658runtime page patterns and658mounted page files. Both regression checks pass: every in-scope concept has an enabled mounted host and the registry/mount inventories correspond in both directions.

The first checker run found12unmatched historical keys. [Initial result](initial-name-mismatch.log). Inspection showed5embedded workflows (sidebar context, rescheduling sheet, arrival/routing detail, signed-note addendum editor and stay movement) plus7renames (exact report-version review, participant request queue, stay detail, discharge queue, two directory names and users/access). They were bound explicitly to their existing owner, not replaced with duplicate pages or fake review identities. Embedded bindings name their source component. The test is an evidence consumer; runtime navigation still has one owner in config/pages/navigation.

This proves structural accounting only. A mounted page, metadata title or passing test is not proof of field completeness, authority, all states, an accepted visual design or production readiness. Partial Local coverage descriptions remain meaningful and are not relabelled Complete. The29deferred audiences were not activated to make a count look better.

## Practical Remaining Gates

| Gate / owner | Current evidence and next action | Acceptance and dependencies |
| --- | --- | --- |
| Catalogue and central navigation — Codex | Structurally accounted for in this review; keep regression gate in normal unit suite | No missing/duplicate baseline concept, orphan route, renamed-key drift or accidental audience activation |
| Shared record/list/form UI — Codex | Header, shadcn/TanStack controls, same-record navigation and role/site context have bounded proof; recheck patient/clinical/finance layouts after current shared changes | Meaningful content/actions, readable narrow layout, one context-title owner, unavailable/dirty/conflict feedback and no routine public-ID columns. Preserve current fake scope; no real grants |
| Connected core workflows — Codex | Prior23-case family audit plus recent follow-up/home-source cases; carry these forward against current state rather than declaring658routes exercised | Registration→booking/arrival→clinical draft/sign/addendum→source instructions/documents/results; independent handovers and exact source/version links. Existing actor and source guards remain |
| Hospital, diagnostics, pharmacy and finance — Codex | Existing local source workflows/tests and family witnesses; remaining exception/permutation review is bounded by the selected manual UI contract | Do not equate order/supply/administration, signed summary/departure, source decision/payment or bank report/posting. Unknown balances stay unknown; domain/financial policies are not invented |
| Work/report/configuration refinement — Codex | Team Work/My Work now include source-owned follow-up and home work. Other workload families need an actual responsible actor before personal assignment can be inferred. Reports expose definitions and original-record drill-through | Do not assign by record author or fabricate owner/capacity policy. Outbound report delivery needs exact run/population/recipient/expiry/authority; current canonical care.report.export is not granted to fixture profiles. Real grants, live delivery and operational AI stay deferred |
| Full production build and optimized local smoke — Codex | Passed with explicit Webpack builds and optimized browser witnesses in increments188/191/192 and [194](../imaging-clinical-194/README.md). Earlier Turbopack/resource interruptions remain historical limits | A complete bounded build followed by local optimized entry/source smoke. Standalone unit/type/lint passes do not satisfy this gate. Keep resource guard; no remote deployment or disabled type checks |
| Evidence and final handoff — Codex | Maintain actual source/checkpoint identity, current proof limits and local-state caveat | No all-page/all-role/state claim from a source scan; recovery refs preserve code, while browser-entered examples stay per origin |

These are verification/dependency gates, not a new promise to implement every hospital policy or every candidate research feature. The next concrete work is the shared-pattern/core-flow regression pass, with the production gate now witnessed through increment194. Any new witnessed defect gets fixed before more discretionary modules. Existing source/authority/clinical policy gaps remain explicit rather than being hidden by placeholder screens or fabricated automatic actions.

## Build Comparison And Workstation Boundary

Read the installed Next16.4.6schema and worker-selection source before configuring supported options. The official [Next memory guide](https://nextjs.org/docs/app/guides/memory-usage) describes Webpack memory optimizations and its separate build worker. The production phase now bounds static workers to2and enables supported Webpack memory optimization for the explicit alternative. Dev Turbopack eviction/GC and separate .next versus .next-build remain intact. No type checking is disabled; no resource limit is raised.

[Attempt output](catalogue-and-build-attempt.log): the catalogue checks passed; the guarded Webpack production attempt was terminated for sustained system memory pressure with observed job footprint1025MiB under its4096MiBstandard allowance (supervisor75). It did not prove compiler failure, a leak, a successful build or better peak memory than Turbopack. No immediate build retry occurred. The original next build remains the default; build:webpack is an explicit comparison command. Either path remains subject to the same memory queue. The optional command is not a certified deployment path.

## Form-State Finding

Review found that the newly added follow-up handover form displayed raw Zod error serialization through Error.message for missing selection/reason. It now uses the existing shared validationMessage helper, preserving concise field feedback and command validation. The existing5000character reason limit now has a readable message. No source update is permitted by a failed form submission. Browser proof follows when completed.

## Final Form Witness And Checks

On localhost Anjali/North’s existing Diya follow-up44, blank proposal displayed Select The Intended Receiver. [Receiver error](missing-receiver.md). Selecting the doctor but leaving the reason blank displayed Record The Handover Reason. [Reason error](missing-reason.md). Both attempts retained Rohan/Accepted and the existing accepted/declined histories; no new proposal was recorded. The new domain test additionally checks unchanged work/history/receipt bytes for missing receiver, blank reason and5001character reason. Own unsaved form selection was discarded by closing its temporary tab; no stored record was reset.

[390×844 error state](handover-validation-narrow.jpg) was visually inspected and its saved dimensions verified; document width390. No console errors captured. Viewport restored and temporary review tab closed. A separate attempt to close an older abandoned local error tab was blocked by the browser wrapper’s error-page URL policy; no retry or permission change was made, and no cleanup success is claimed for that old tab.

Final full suite:686tests in128files passed. Type contracts, all workspace typechecks, lint, boundaries(7workspaces/1,653modules),30catalogue pins and documentation links passed. [Validation output](final-validation.log). The test now accepts both open/reviewed catalogue checkboxes, detects enabled deferred audiences, checks explicit bindings and catches duplicate filesystem routes before map deduplication. The production build remains incomplete as described above. Protected database files and actual main/index remain unchanged by this local checkpoint.
