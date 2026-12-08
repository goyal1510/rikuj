# Personal Help Requests — Expansion198

## Scope

The existing190destination catalogue's personal.help row specifies guidance plus an own support request. The page had only searchable guides. It now reuses the regular /help page and account-menu entry with Guides/My Requests tabs, an explicit Save Request form, scoped history and requester notes/withdrawal/reopening. No new app, route, patient conversation, support operator assignment, external support message or service delivery.

Contracts/field labels/action options live in the shared care-contracts help-request-view export. Subject, request type, text and optional related central page key are recorded; there is no patient or automatic chart attachment. Related pages are static, enabled and visible under the existing fixture context, never caller-supplied arbitrary URLs or guessed patient references. Saved lookup controls use the existing shared RecordReference on demand; identifiers are not table columns or default body text.

Repository uses the existing createLocalRecordStore replay/scope mechanism. Its required duty field now explicitly accepts null for any **valid local context**, while each owner must still provide canRead. All existing string-duty owners retain their exact duty checks. This new personal owner additionally requires actorId+organisation+clinic equality. This is local fake scope, not server authorization or a real grant change.

Request state is Open/Withdrawn; original description is immutable, followed by append-only own notes and reasoned withdrawal/reopening. Expected revisions reject stale actions, normalized replay keys prevent duplicate work, and no support-team reply/response is fabricated. Buttons say Save Request/Request Saved rather than claiming delivery. External support handling, real access, API integration and attachment policy remain later work.

The new store joins the existing reload-preservation registry, making83owners. Small fictional initial own-request examples are separate from command code and scoped across existing staff/facilities. Existing browser stores are not reset to obtain them.

## Current Validation

First targeted run caught a test using the reception account in Jaipur, which that fixture does not permit; corrected to expect invalid-context rejection and added a separate valid-account cross-clinic check. It also caught an empty new fixture owner; added separate populated own-request examples. Corrected13tests passed across help/data/reload suites. Later typecheck was interrupted by office priority, not counted as passing.

Full713tests/133files, type contracts, workspace lint, architecture boundaries and catalogue pins pass. New one-worker optimized build was interrupted by sustained system memory pressure(exit75, standard4096MiB,3067MiB observed, warningpressure2), and was not counted as a production pass. Subsequent app typecheck, lint and boundaries passed after fixing a central page-title lookup and keeping the request sheet mounted outside table cells. A later complete optimized Webpack build passed with a 2048 MiB old-generation heap under the unchanged shared resource guard. This is a witnessed successful build, not proof that memory pressure cannot recur. The 713-test suite preceded the final sheet-mount adjustment; the later app checks, production build and browser checks cover that adjustment. Earlier197optimized validation retains its exact prior-source scope.

## Witnessed Browser Checks

Anjali/North saves a navigation question with an allowed page; required fields block blank capture. My Requests opens its exact subject/history; note, withdrawal and reopening retain the original and independent events. Dirty cancellation discards no saved records. Doctor/North and Anjali/Jaipur must not see Anjali/North's new question. Return to original actor/site and confirm history remains.390×844 form/detail/shared table controls and console checked. Record exact on-demand public reference; no real clinical records or external message.

The local browser walkthrough saved Clarify Arrival Filters for Anjali/North, retained notes and reasoned withdrawal/reopening, rejected blank reasons, preserved saved history through dirty-form cancellation, and returned focus to the request subject after closing. Separate actor and clinic contexts could not see that request. Guides and related-page navigation remained available. Form and detail sheets were checked at390×844; no console warnings/errors were observed in that walkthrough. The optimized build subsequently opened the saved history; the captured built-history artifact is retained without claiming a completed broader production browser regression. All examples remain fictional and local.

## Queue Controls — Increment199

Uses the existing rectangular searchable SelectionChip controls inside the shared DataTable toolbar. Request State and Request Type come from the canonical contract labels; filtering happens only after own actor/organisation/clinic scoping. The detail sheet resolves against the full scoped owner population, so a saved state change cannot unmount the open sheet merely because its row leaves the selected filter. No extra identifiers or explanatory copy added.

App typecheck/lint and all5Help request tests passed. Browser: Withdrawn→0records; Open+Problem→0records; Open+Question→2records; the original Clarify Arrival Filters opens with all6events, including the confirmed post-build note.390px page client/scroll widths both390; console warnings/errors empty. [Narrow queue text](queue-199/narrow-queue.md). These filters are local transient selections, not claimed server-side filtering or persisted preference behaviour. Full current-source suite passed:713tests/133files, architecture boundaries and30catalogue pins. App typecheck/lint pass. The previous optimized build covers198; the199toolbar-only addition has dev-browser/type/lint/unit proof, not a newly claimed production build.
