# Pinned Filter-Sheet Actions And Field Hierarchy — 226

Shared DataTable filter sheets now have a separate fixed flex footer with two equal-width grid columns: Reset and Done/Apply. Only the filter body scrolls; the aligned header and footer remain visible. Existing SheetFooter is reused with a top divider. Existing immediate/staged filter semantics remain unchanged.

Section legends are16px/600; form field labels are12px and muted, with the selected control values retaining their normal foreground. Shared filter-body label styling covers work-queue FormSelection labels. Patient Directory's existing Status/Gender captions use the same treatment. This styling is scoped to filter sheets; general editing forms are unchanged.

## Current-Source Browser Proof

[Patient Directory](filter-sheet.jpg), [measured desktop geometry](geometry.json): both buttons169.5px; footer bottom823px equals viewport bottom823px. Filters/Grouping are16px headings; Status/Gender are12px muted labels. At390×400, body scrolls, both buttons123.75px, footer remains at400px. Reset works without closing; Done closes the sheet. Normal viewport restored.

Team Work: equal169.5px Reset/Apply buttons; Owner, Work Type and Status labels all12px/muted. No draft was applied or work item changed. The user's existing review tab was left in place; a separate local review tab contains the updated Patient Directory sheet. No database/API, migration, hosting or push.

This is a shared presentation-only change. Current-source bounded development browser checks are the runtime proof. No new unit tests or full build were run;225records the blocked automated recheck and224retains the earlier successful suite/build. Documentation validation and `git diff --check` are recorded separately.
