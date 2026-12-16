# Shared Top Bar Refinement — 217

Owner: Codex. 16 December 2026. Local fictional staff-web scope only.

## Contract And Implementation

The [current presentation contract](../../../../applications/first-flow-ui-specification.md#current-shared-page-presentation--16-december-2026) supersedes earlier content-heading choices. All staff workspace routes share shell-owned headings/actions; standalone login is unchanged. Record breadcrumbs omit sectionTitle but retain directory/name. Full scoped section metadata remains unchanged. PageHeader's secondaryActions now works without a reference. The action slot wraps instead of assuming only record details use it.

Patient Directory has four useful status-cohort counts from the same organisation/clinic population. Selecting a tile chooses its status and clears gender; it does not overwrite search or personal table preferences. Existing other summaries remain page-specific. No imposed four-card dashboard on every form/detail. Form/footer, selected-row and row controls stay near their work.

## Verification

Validation and browser results are recorded here when witnessed. No database/API, authentication, migration, hosting or push changes.

## Witnessed Results

[Validation](validation.log) completed with exit0: shared UI typecheck/lint, app lint,752tests/141files,7-workspace/1708-module architecture checks and complete185-static-page optimized Webpack build (including application TypeScript). [Source fingerprint](source-fingerprint.json) confirms the1251-source/asset set remained unchanged after that build. No database or API check/apply was run.

[Six built module checks](module-checks.json): appointments, clinical consultations, laboratory requests, collections, equipment and management overview each have exactly one H1, zero content PageHeader rows and no desktop document overflow. Existing permitted CTAs are in the top-bar action slot, and pages without a CTA do not invent one. My Day separately has one shared top-bar H1 and no content header. Central placement applies across workspace routes; these six rendered checks supplement source-wide ownership, not an assertion of visiting every route.

Patient Directory [desktop](patients-desktop.jpg) shows top-bar Register Patient, four status summaries and table controls. Needs Review selects14records with aria-pressed=true; Total Patients restores120. Register Patient navigates to the real local form; Save/Cancel remain inside the form. No patient record was created. [390px view](patients-narrow.jpg) retains the primary action and controls without document overflow.

Kabir Singh's [Documents section](patient-documents-desktop.jpg) has visible breadcrumb Patient Directory > Kabir Singh, active Documents sidebar entry and Patient Documents browser-tab metadata. The section is absent from the visible breadcrumb; its screen-reader H1 retains the full context. The permitted Actions menu opens and closes with Escape. [390px record header](patient-documents-narrow.jpg) wraps without document overflow. No duplicate content PageHeader. Existing descriptive section/form headings are retained; the page title is not repeated.

Final browser warning/error log empty for this rebuilt pass. The pre-restart old server emitted stale-module errors while its build output was being replaced; after the successful build, that owned server was restarted and the checks above ran on the new build. No prior log error is presented as a successful check. Final review tab returns to Patient Directory with Anjali/North, no selected summary filter and viewport override reset. No ordinary commit, push, hosting or database action. Source and evidence remain local; earlier216recovery refs are historical and do not include217.
