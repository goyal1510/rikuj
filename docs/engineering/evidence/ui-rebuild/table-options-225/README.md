# Combined Table Options And Distinct Filter Sections — 225

All shared DataTable footers now expose one Table Options popover for searchable column visibility, row density and page size. Record count and pagination remain directly visible. Existing shadcn Popover/SearchablePicker components and TanStack state are reused; no new dependency or feature-specific footer was introduced.

The Filters & Groups sheet now has separate accessible Filters and Grouping fieldsets, with a shared Separator between them when both exist. A table with only grouping does not render an empty Filters section. Domain filter and grouping semantics from224 remain unchanged.

## Browser Verification

Current-source Webpack development review: [combined options](table-options.jpg) stays open when its nested pickers are used; Compact Rows changes cell padding, page size25 changes the existing view, hiding Doctor removes its column, and Reset restores defaults. At390px the popover remains inside the viewport (left103/right359) and document width stays390. Temporary viewport restored; no domain record writes. A hot update closed the first transient menu during testing; it was reopened and all selections verified on the stable rendered source.

[Separate sheet sections](filters-and-grouping.jpg) show Patient Directory status/gender under Filters and Group By under Grouping, with exactly one named fieldset for each. The regular application remains in the user's current fake patient-directory context. These are current-source browser checks, not an optimized-server review.

Only shared presentation changed after224's756-test/full-build proof. The focused UI types/lint/architecture recheck did not start: the resource queue treated the existing TypeScript language-server process as competing development work. After remaining queued, this task's own waiter was cancelled; the language server and resource protections were preserved. [Queue receipt](queued-checks.log) is not a passing validation. No full suite/build was repeated for this presentation-only increment;224's successful checks remain dated proof for224, not225. No database/API, migrations, hosting or push.

## Shared Side-Sheet Header Divider

The common SheetHeader now has a bottom border and follows the actual application-header height through a shared CSS custom property. ApplicationHeader measures its own size with ResizeObserver and restores its prior property on cleanup; standalone sheets have a3.5rem fallback. The close icon remains vertically centred in that header. Screen-reader-only headers (mobile navigation/search) retain their hidden treatment. Existing left-side mobile navigation is not converted to a right-side work sheet.

[Aligned header](aligned-sheet-header.jpg): measured application and sheet bottom both56px on desktop, both89px at390px narrow width; sheet border1px. This verifies actual responsive geometry, not just two hardcoded desktop heights. Viewport restored and the regular Patient Directory Filters & Groups sheet left open for review. No observed warnings/errors.

[Documentation checks](docs-check.log) and `git diff --check` pass. Current-source browser geometry and interactions above are the runtime proof for this increment.
