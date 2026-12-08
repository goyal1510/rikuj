# Team Work — Increment182

Owner: Codex. Continue the active fictional staff-web goal from committed main a5d3f06. No implementation in this increment connects a database/API, applies a migration, grants real authority, sends anything externally, deploys or pushes. QA/work-round design remains deferred.

## Implemented Slice

The normal sidebar now has Team Work at /team-work for the simulated lead function. The route, title, icon/order and display restriction live in the central page registry. It uses the existing C08 care.work.items.search capability and team_backlog preset from the canonical execution contract. The shared page registry accepts optional preset metadata and denies that page when the caller has no matching preset, even with the underlying capability. Module and capability checks still apply; legacy pages inherit the same restriction. Workspace fixture metadata supplies the lead preset only to the existing operations profile. These browser flags are presentation, not real grants; future server queries must enforce capability, preset and clinic scope themselves.

The page reuses the existing work-report source hook and projection, including each source owner's read rules and actual patient/site links. It does not create or duplicate tasks. It shows existing follow-up work and request conversations, live source state/revision, named owner and exact source links. It has applied owner/type/state sheet filters, separate draft selections, searchable shadcn choices, shared search/column/group/density/pagination controls and per-user/per-clinic view preferences. Cards use the rows selected by the applied sheet filters; text search further narrows the table, not those cohort totals. Default Active Work excludes resolved/cancelled follow-up and closed requests; All Recorded States preserves their history. Owner choices derive only from readable records.

The extracted work-items table remains one app-owned composition over the shared shadcn/TanStack table. Team Work uses compact Work/Owner/State/Intended Date/Revision headings; the report consumer retains its captured/source wording and preference keys. Intended date is supplied context, not an invented deadline or urgency rule. Two-column cards below desktop keep the web queue controls usable at390px. No new generic UI primitive, source identifier column, decorative subtitle or right utility panel was added.

## Browser Proof

| Check | Witness and result |
| --- | --- |
| Initial population | [Initial](initial.md): North61 active records,29 awaiting acceptance;83 including historical states. This is this retained browser's fictional fixture set. |
| Filter staging/search | [Filter trace](filters.md): searchable owner options; closing without Apply retains61. Doctor selection gives30; doctor+follow-up+proposed gives15 before the later owner action. All states gives83. An incompatible request/proposed filter shows No Records Found and0. |
| Exact source/owner action | [Owner flow](owner-flow.md): lead opens Diya Bansal's exact follow-up SVR-FUP-00900044, proposed for Dr Nandini Rao, and has no Record Action link. Doctor My Work opens that same record. Doctor separately accepts and records progress with a reason; proposal/acceptance/progress history remains. Returning lead sees the same owner, In Progress, revision3; awaiting count28 and in-progress count1. No appointment or clinical performance action was taken. |
| Scope | [Scope trace](scope.md): Jaipur has38 active records and fresh default sheet filters. North's Diya search returns0 there. North restores61; source records are not rewritten by switching. |
| Restricted page | Doctor has no Team Work sidebar destination; direct /team-work returns My Day. Generic capability/preset/module and app-profile cases also have unit proof. Other fixture profiles were checked by unit assertions, not independently browser-walked. |
| Narrow layout | [Before](narrow-before.jpg) / [after](narrow-after.jpg):390×844, document width390. Two-column cards expose queue controls earlier; table scroll stays inside its container. [Filter sheet](narrow-filters.jpg) / [sidebar](narrow-sidebar.jpg) open. Viewport and Anjali/North restored. |
| Desktop | [Compact queue](desktop-final.jpg); normal main shell and central metadata. Screenshot uses the existing browser viewport. |
| Other consumer | [Work report](report-consumer.md): original headings, exact source and revision3 still render through the shared table. |
| Refresh/errors | Team Work reload retains source records. No browser console errors captured on the inspected final UI paths. |
| Memory | [Read-only report](memory.json): owned Webpack dev process2.6G current/3.1G peak physical footprint at this sample. Short snapshot, not long-session leak proof. Existing memory controls retained. |

No source record was deleted or reset. Diya's two new action events stay in browser-local history. They are not copied into the seeded baseline or synchronised to other reviewers. No public identifier is used as a normal table label.

## Checks And Corrected Contract Finding

The initial focused14 tests/type contracts/lint/boundaries passed. The first broad suite correctly rejected a newly invented care.work.team.search capability because it was absent from the canonical execution registry. [Initial failure](full-validation.log) is preserved. The fix reuses the canonical work query and its already documented team_backlog preset, with an optional generic preset gate in shared page metadata. No catalogue guard was weakened, canonical API registry changed or workforce-assignment capability borrowed. Tests cover default denial, capability/module/preset conjunction, legacy inheritance and fake-profile visibility alongside active/history/owner/type filtering and non-mutation.

The final full suite passed668tests/125files after the canonical preset correction. Type contracts, serial lint, architecture boundaries(7workspaces/1,647source modules),30exact dependency pins, production build and whole-workspace typecheck passed. [Final output](final-validation.txt). [Post-build preset witness](final-preset-gate.md): Anjali enters Team Work normally with61active records; doctor has the base work-read capability but no team preset, sees no Team Work navigation and direct entry returns My Day. Anjali/North restored, with no console errors captured. [Focused output](targeted-checks.txt) remains earlier proof, not a substitute for this final run.

## Still Open

This is the lead workload/read-and-drill-through slice. Allocation/cover proposals, responsibility acceptance/transfer semantics across other work types, unowned-work capture, team capacity/absence rules and real policy are not implemented by this page. No clinical acceptance, appointment booking, source closure, permission grant or reassignment is inferred from a lead viewing a row. My Work and each source's existing action guards remain authoritative. Do not mark the whole Team Work design, every state/role combination or the broader platform goal complete from this slice.
