# Shared Table Controls — 224

The shared DataTable now uses the available toolbar width for Search Records, with one Filters & Groups sheet trigger and a compact Reset action. Column visibility and row density live below the rows alongside record counts, page size and pagination. Existing searchable shadcn pickers, sheet and TanStack view state are reused.

The sheet contains the owning page's filters and the table's grouping selector. Existing immediate filters remain immediate; the three previously staged work queues retain their draft/Apply behaviour and discard un-applied drafts when reopening. Grouping remains immediate as before. Reset in the toolbar resets the table view/search/selection/page and invokes the page's explicit filter reset. In the sheet, Reset clears grouping and immediate filters, or clears staged values awaiting Apply. Report date-range/snapshot generation controls and workspace/site permissions are outside table Reset.

Patient Directory no longer opens a second independent filter sheet. Its controls are content in the shared sheet, and changing those filters does not remount the table/sheet. WorkItemsTable forwards the same public staged-filter contract used by the other shared-table consumers. No DOM guessing or feature imports into the UI package.

Local fake-data UI only. Existing database/API, migrations, hosting, authentication and domain records are outside this change. [Guarded validation](validation.log) passed: shared UI types/lint, application lint, type contracts, 756 tests / 141 files and architecture boundaries (7 workspaces / 1,715 modules). The [optimized build](build.log), including application TypeScript and 185 static pages, passed with a 2 GiB Node heap after the resource queue became available. [Documentation checks](docs-check.log) passed. Browser proof below was captured from the current development source, separately from the successful production build; it is not described as an optimized-server browser run.

## Browser Verification

The bounded Webpack development server rendered the current source. [Patient Directory](directory.jpg) and [patient appointments](appointments.jpg) show expanding search, a single Filters & Groups button and Reset, with Columns and Row Density in the footer. The default viewport and existing 240 px sidebar were retained.

[Combined sheet](filters-groups-sheet.jpg): Needs Review filters to 14 patients; grouping by Gender adds the expected grouped rows. The sheet remains open when patient filters change. Toolbar Reset clears that domain filter and grouping and restores all 120 scoped patients. Column visibility hides Phone Number from the table, Compact Rows uses compact cell padding, and density survives reload. Reset restores defaults; the original Patient Directory page size of 10 was restored afterwards.

Team Work: choosing All Statuses and closing without Apply leaves Active Work applied. Reopening discards the un-applied draft. Applying All Statuses shows one active feature filter; toolbar Reset restores Active Work. No work item was changed.

[Narrow sheet](narrow-sheet.jpg) at 390×844 fits the viewport; measured document width remains 390 px. Normal viewport restored, original fake Anjali/North context preserved. No observed browser warnings/errors. Database/API, real auth and hosting remain deferred.
