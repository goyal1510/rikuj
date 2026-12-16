# Concise Single-Line Sidebar Labels — 219

Owner: Codex. Local fictional staff-web UI only.

## Changes

Optional `sidebarLabel` is part of the shared page registry contract. Sidebar groups and page owners supply concise labels centrally, independently of full titles, routes, breadcrumbs, browser metadata and permission conditions.18page aliases plus3group aliases are explicit. Search includes both forms. Record navigation uses the same label method with its existing section fallback; it does not rewrite record context.

The shadcn sidebar's prior truncation targeted only the last span child. Group text followed by a chevron did not match. All direct label spans now have minimum-width/truncation rules, and group text fills its available space. Links/groups keep a full hover title and collapsed tooltip; font size and sidebar resizing stay unchanged.

## Verification

Results recorded after actual checks. No database/API, migration, hosting or push.

## Witnessed Results

[Validation](validation.log) exited0: shared UI typecheck/lint, app lint,753tests/141files, public type contracts,7-workspace/1708-module boundary checks and complete185-static-page optimized build including application TypeScript. The added registry test proves aliases preserve full metadata/breadcrumbs, path and access filtering, with existing section fallback. [1251-file source/asset fingerprint](source-fingerprint.json) still matches the build.

[Actual label geometry](single-line-checks.json):111rendered expanded navigation labels at normal256px and minimum200px sidebar width; none wraps or exceeds one computed line. [Record sidebar](record-sidebar-check.json):13labels at200px, none wraps. Native full titles remain on links/groups. At390px mobile navigation no label span exceeded one line and document width stayed390.

[Compact group screenshot](sidebar-short-labels.jpg) deliberately collapses16currently available groups to show their names together at256px; group expansion settings were restored afterward. [Mobile expanded navigation](sidebar-mobile.jpg). Hospital-only group absence in the clinic context is existing module visibility, not a removed destination.

Search Codes & Terms returns the original Classifications And Terminology destination. Selecting it opens /directories/classifications with full Classifications And Terminology H1. Search Facility Ops finds the existing permitted support pages under their full titles; the existing fuzzy search can also return other permitted matches. No route or page was removed/renamed. No console warnings/errors. Final state: Patient Directory, Anjali/North, original expanded groups restored,256px sidebar and temporary viewport reset. No database/API, migration, hosting, ordinary commit or push.
