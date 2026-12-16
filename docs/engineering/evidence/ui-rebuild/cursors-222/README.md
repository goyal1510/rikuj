# Shared Interactive Cursor Policy — 222

The upstream shadcn/Radix menu rows explicitly use cursor-default. Shared application CSS now consistently gives enabled semantic button/menu/option/checkbox/radio/tab controls the hand cursor, with disabled state overrides. Editable fields and separators/resize handles are intentionally outside that selector. No event handlers, role grants, record data or API/database changes.

Built checks recorded after observation. Local and unpushed.

## Verified

[Guarded optimized build](validation.log) exited0, including full application TypeScript and185static pages. The only source/asset change since221's754-test verification is shared styles.css; no repeated unit suite was needed for this CSS-only refinement. [Current fingerprint](source-fingerprint.json) matches the built source.

[Actual computed cursor receipt](computed-cursors.json) from the built application: Actions button, Edit/Correction/reference menu rows, primary CTA, checkboxes, page-size options and command-search results all compute pointer. Disabled pagination computes not-allowed. Table search and command input compute text. Sidebar resize handle remains col-resize. Existing handlers/disabled attributes were not changed.

The prior review tab had retained a generated connection-error page while the local server was stopped for rebuilding. The server's health endpoint was verified healthy; the documented fresh-tab recovery loaded the same Asha record without modifying network/browser protections. [Fresh review view](menu-reviewed.jpg). No warnings/errors in that fresh built-app check. Page size/search were opened and dismissed without changing selection; no record writes. Final fresh local review tab is Asha/Actions, fake Anjali/North, existing sidebar width retained. Local/unpushed; no DB/API or hosting action.
