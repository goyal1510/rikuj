# Consultation Source Arrival — Expansion 189

The 188 walkthrough found a one-way connection: the arrival opened its consultation, while consultation overview omitted the exact originating attendance. The overview now shows Recorded Arrival with the recorded entry route and check-in time, linking back to the existing arrival route. It does not use patient/time similarity to choose an arrival. No new record, route, clinical event or status is created.

The pure projection requires the consultation and exact attendance to share organisation, clinic and patient, and the patient to be available in current scope. The link also respects central route visibility. Missing or inconsistent source context remains Unavailable In This Context; no fallback arrival is fabricated. Existing signed-note/version handling is unchanged.

## Proof

The new regression checks another attendance for the same patient, mismatched patient/organisation/clinic, missing scoped patient and changed consultation scope. Valid resolution returns only the recorded arrival; all lookups preserve clinical and scheduling state. Eight targeted clinical/navigation tests pass, plus app types, app lint and shared boundary checks. [Validation](validation.log).

Browser on localhost:3191, Anjali/North: the [consultation](consultation-source.md) links Walk-In · 8 December, 4:03 pm to the [actual arrival](arrival-return.md). Its Started 8 December, 4:04 pm link returns to the same consultation, retaining Latest Saved Draft and No Signed Note Available. The older 3 December attendance was not selected or rewritten. [390×844 layout](consultation-source-narrow.jpg) was inspected; source link fits and console errors were empty. Viewport restored and temporary tab closed.

The passing explicit Webpack production build belongs to 188 before this follow-on source-link edit. This increment has its own targeted type/lint/test/browser proof; no newer production build is claimed. Continue clinical document and financial shared-flow regression. Real authority, database/API, migrations, hosting and external actions remain deferred.


Later [expansion 191 validation](../financial-drafts-191/README.md) passes the full691-test suite, explicit optimized Webpack build and exact consultation-to-arrival smoke with this source-link change included.
