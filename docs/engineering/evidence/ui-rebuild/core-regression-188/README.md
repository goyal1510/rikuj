# Patient Scheduling And Clinical Handoff — Expansion 188

## Scope And Finding

Patient registration editing, related-person purpose and registration history were reviewed before this continuation. The patient Appointments context had no direct booking/walk-in action and did not show actual attendances. The added centrally registered routes reuse scheduling capture and repositories, rather than copying queue or command rules. The patient is locked in both contextual forms. Capture actions require the existing reception capability and scheduling module; this remains simulated UI access, not real authorization.

Appointments and Arrivals are separate scoped views under the patient's Appointments section. A confirmed booking creates no attendance. An independent walk-in creates no appointment association. Existing global arrival capture now shares the same scoped doctor/destination form. A clinic with no configured doctor account cannot silently use a hardcoded doctor. Existing patient data, appointments and browser edits are preserved.

## Witnessed Local Flow

Origin localhost:3191, Savera/North, fictional Qasim Khan. Related contact Farah is recorded for Appointment Coordination Contact only; neither kinship nor shared contact implies authority. Earlier saved [people](people-after-save.md) and [registration history](registration-history-after-save.md) remain retained.

1. Anjali opened Book Appointment inside Qasim's context; the patient selector was disabled and displayed Qasim. The existing configured fixture session is explicitly dated 2 December, not a claimed current live schedule. Confirm saved one [booking](contextual-booking.md) with no inferred check-in.
2. Record Walk-In inside the same patient context also locked Qasim and offered the scoped doctor and destination. [Recorded arrival](contextual-walk-in.md) shows 8 December check-in, unknown reported arrival, no linked appointment, no consultation and routing still needed.
3. Route To Doctor recorded routing independently. [Patient Arrivals](patient-arrivals-after-routing.md) shows the older 3 December attendance and new 8 December attendance separately. Existing history was not overwritten.
4. Fake account entry switched to Dr Nandini. My Day included waiting consultation work; the consultation queue search showed Qasim's old draft and new waiting attendance separately. Starting the exact 8 December row opened a new note. A [neutral manual draft](doctor-draft.md) was saved without clinical findings or invented assessment. The [overview](consultation-overview.md) reports Latest Saved Draft and No Signed Note Available.

The browser's post-start snapshot briefly showed the queue before the automatic navigation settled. A subsequent attempted queue click found no row; reading the current main content verified the already-open correct consultation. No second start command was issued.

## Layout And Validation

The first [390×844 review](patient-arrivals-narrow.jpg) exposed four vertically stacked summary cards pushing the table below the fold. Arrivals now uses two columns at narrow widths and four at wide widths; a final after-change capture is still required. No console errors were captured during the initial flow. No final responsive success is claimed from the earlier image.

Regression additions check contextual patient mismatch without any mutation, retry-safe booking, walk-in ignoring unrelated injected patient/appointment fields, unchanged appointment history, denied clinic/actor writes, inherited patient context and hidden capture for read-only doctor/disabled modules. The initial navigation-test fixture incorrectly supplied an array for the module Set; corrected to the actual registry contract. Final full suite: 690 tests / 128 files passed, including all four added regressions. All workspace types, type contracts, lint, boundaries (7 workspaces / 1,657 modules),30 catalogue pins and documentation links passed. [Validation output](validation.log).

## Remaining Gates

The [global arrival sheet](global-walk-in-validation.md) retains selectable patient, scoped doctor/destination and concise Select The Patient validation. Cancel closed it without another attendance; console errors were empty. Continue the clinical/document and financial shared-pattern regression from the existing catalogue review. This is scoped evidence, not all-page certification. The guarded explicit Webpack production build and optimized local smoke now pass; see the result below. The unchanged default Turbopack production command was not re-run. Real access, database/API integration, migrations, hosting, external actions and further pushes remain deferred. Browser-entered records remain local to this origin.


## Optimized Production Result

[Build output](production-build.log): explicit build:webpack completed with compilation 28.3 seconds, TypeScript 9.9 seconds, two static workers,185 generated static pages, optimization and build tracing; process exited 0. No types skipped or memory limits raised. The previous pressure interruption was not retried unchanged: this run followed completed regression checks with the dev server stopped and healthy memory admission.

Started the optimized app on the same localhost:3191 origin. Existing Qasim booking and both attendances remained available. Opened the exact new arrival and its actual Started 8 December consultation link; [optimized record](optimized-smoke.md) retained Latest Saved Draft, No Signed Note Available and the doctor/start context. No console errors captured. This is a bounded source-flow smoke, not every route/action/role production certification or a hosting event.

A follow-on usability gap remains: arrival links forward to its consultation, but consultation overview does not yet expose its exact source attendance/back-link. Resolve this with scoped existing associations rather than guessing by patient or date.
