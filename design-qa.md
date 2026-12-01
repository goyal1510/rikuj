> **Account-menu follow-up:** removed the role line; replaced the reference’s 240px minimum with actual trigger-width sizing. [Corrected built capture](docs/engineering/evidence/shell/sidebar-user-menu-fitted.jpg). Browser measured x8–207 within sidebar x0–215 and verified containment from both expanded and collapsed entry (opening from the icon rail expands the sidebar). This resolves the prior screenshot’s menu overspill; earlier sidebar-menu screenshots are superseded.

> **Latest user correction:** Account control now lives in the left sidebar footer and opens upward; top-right account and editable-default controls are removed. Reference was inspected read-only in personal `jayantgoyal` Studio sidebar and shared ApplicationUserMenu code. [Actual built menu](docs/engineering/evidence/shell/sidebar-user-menu.jpg), 1280×720 CSS-normalised browser capture. This user-directed placement supersedes top-right avatars in older generated boards. No new source bitmap exists for the moved menu, so this is witnessed functional/placement verification, not a pixel-match claim. Expanded/collapsed/mobile menus, Escape focus return and sign-out/relogin passed; no console errors in the final pass. 26 unit tests, type/lint/boundary/build pass. Assigned-primary login remains; editable defaults deferred.

> **Current entry-flow change:** Jayant selected primary organisation/clinic login. The accepted login screen is visually unchanged; login now opens My Day directly. The context screen comparison below remains historical visual evidence for an optional fallback, not a required step. Account menu explicitly saves defaults separately from temporary sidebar switching. [Actual built menu](docs/engineering/evidence/shell/default-clinic-menu.jpg). Browser proved both relogin behaviours and per-user isolation; five regression cases pass. No new source image was supplied for this menu action, so no pixel-match claim is made for it.

# Current review: Choose working context — 1 December 2026

**Final result: passed** at this bounded visual comparison scope; user acceptance remains separate.

Reference: `docs/applications/assets/web-design/entry-and-setup-refined.png`, bottom-left panel, crop x38/y513, 784×412 pixels. Implementation: <http://127.0.0.1:3191/context>, Savera Health, Jaipur Clinic selected. Browser viewport/capture 784×412 CSS pixels, reported DPR 2; screenshot output CSS-normalised, no additional resizing. Source board is 1672×941. Source outer border is an image frame, not app chrome.

[Full comparison](docs/engineering/evidence/shell/context-comparison.png) and [focused controls](docs/engineering/evidence/shell/context-controls-comparison.png), source left/built right, both inspected together. [Initial failed layout](docs/engineering/evidence/shell/context-comparison-before.png) showed excess top/vertical spacing and Continue cut off. P2 fixed by removing duplicate vertical page padding, giving the frame its intended minimum height and tightening label/field/action gaps. Final capture shows all controls without clipping.

Typography checked: 24px bold heading, 16px labels/controls and 14px account text; source exact font is unverified raster metadata, system sans is a close approximation. Spacing checked: single 54px header, content inset, full-width selector, two aligned site cards and right-aligned action. Colours checked: warm white, restrained sage selected site, olive action. Assets: actual source wordmark and standard lucide icons, no bespoke drawings. Copy checked against final panel; fictional doctor name differs intentionally to preserve the existing profile. Card selectors reuse shadcn Button with mutually exclusive pressed state, native keyboard activation and labelled fieldset; no new UI library.

Behaviour proof: fake login routes here; organisation switches reset site to the new organisation’s available site; clinic and hospital Continue paths update My Day and sidebar; refresh/return retains scope; sign-out clears local profile/context; narrow 390×844 has no horizontal overflow. Scope drafts remain local until Continue. A stale handler was caught during refactoring, fixed, and successfully retested; earlier console log entry remains, with no later error observed in the retried flow. Build/type/lint/architecture and 22 existing tests pass. Not a real Auth/access or accessibility certification.

P3: generated source artwork’s exact font/gradient texture is not specified; use approved original vector/font files when available. Real grants are not inferred from fixture choices.

---

## Prior login review

# Current review: login only — 1 December 2026

**Final result: passed** for this bounded implementation comparison; user visual acceptance remains separate. No progression to another screen in this increment. Earlier My Day reviews below are historical and do not imply every screen is complete.

## Reference selection

Inspected all three saved entry/login boards: `remaining-01.png`, `remaining-02.png` and `entry-and-setup-refined.png` in `docs/applications/assets/web-design/`. The gallery explicitly supersedes the first two with the refined board. Its top-left login panel is the visual target. The old two-column marketing/profile-picker layout was an implementation departure, not another approved source.

## Side-by-side evidence

[Final full comparison](docs/engineering/evidence/shell/login-comparison.png): approved source left, actual browser-built page right. Source board 1672×941; crop x38/y46, 784×410; browser CSS viewport/capture 784×410, devicePixelRatio 2, screenshot API outputs CSS-normalised pixels, no further scaling. Both show the same Couldn’t sign in error with empty email/password placeholders. Source outer rounded border is the board’s screen frame, not an app card requirement.

[Focused controls](docs/engineering/evidence/shell/login-controls-comparison.png), [normal desktop](docs/engineering/evidence/shell/login-normal-built.jpg) at 1280×720 and [narrow](docs/engineering/evidence/shell/login-narrow.jpg) at 390×844. Screenshots inspected with source and implementation in one comparison image.

## Findings and fixes

- P1 resolved: replaced split marketing/profile-picker page with centred 436px email/password form, Welcome back heading, Sign in action and recovery link. No protected navigation/chrome before sign-in.
- P2 resolved: first new comparison still used the smaller, blurry My Day wordmark. [First comparison](docs/engineering/evidence/shell/login-comparison-before.png) records it. Login now uses the actual refined-board wordmark crop x384/y68, 94×31, in `public/brand/rikuj-entry-wordmark.png`. No custom redrawn logo.
- P2 resolved: aligned field heights (40px), gaps, 28px heading/34px line-height, error banner, rounded corners and optical vertical centring. Compared full and focused recaptures after fixes.

Typography: system sans is visually close at equal pixel scale; original generated image has no verified font metadata. Layout: 436px maximum form, centred and responsive; minor source offset is not copied into arbitrary absolute positioning. Colours: warm white, soft peach error, olive action and dark green underlined recovery link; retained a solid accessible control colour rather than reproducing generated raster texture as a gradient. Assets: original entry wordmark, standard lucide eye/alert icons; no new illustration. Copy matches the selected reference; error appears only after invalid input, not on initial load. No demo/test/fake/preview labels in the screen.

## Behaviour and limits

Browser-witnessed invalid fake credentials → neutral error; show/hide password changes field type; `neha@rikuj.example` / `rikuj` enters My Day as the local Doctor fixture. Reception `anita@rikuj.example` and Administrator `arjun@rikuj.example` use the same fixture password. These values are public fictional UI fixtures, never Auth credentials. No network credential submission, database write, security change or hosted action. Password is not persisted by this adapter.

Narrow view had no horizontal document overflow. Final browser error logs were empty. Typecheck/lint, architecture boundary checks, 22 existing unit tests and production build passed. This is not an accessibility certification or real Auth/security proof.

Forgot password is visibly present but disabled until the recovery screen/handler is implemented; it does not fabricate a sent email. MFA/context/setup are separate saved screens, not built here. User requested one screen at a time.

P3 remaining: obtain original vector/high-resolution branding and exact font metadata; generated raster has inherent soft edges and text distortion. These do not justify inventing a new layout.

---

## Historical earlier shell review

# My Day and shared shell visual review

**Final result: passed** — final full-view and focused comparisons reviewed after the composition, density, colour and source-wordmark corrections. No actionable P0/P1/P2 remains within this shell/My Day scope. Scope is the local My Day/shell, not all module pages or authenticated workflows.

## Evidence and state

Source: [approved patient-access board](docs/applications/assets/web-design/patient-access.png), 1672×941 pixels. The My Day panel is cropped at x29/y51, 792×378, normalised to 1280×611 with 109 pixels of white bottom padding. This is a generated composite board, not a source Figma file or exact CSS specification.

Implementation: <http://127.0.0.1:3191/my-day>, Savera Health / Jaipur Hospital, illustrative daytime schedule, desktop Notes open. Browser capture: 1280×720 pixels; CSS viewport 1280×720, reported devicePixelRatio 2; the browser screenshot API outputs 1280×720, normalised to CSS pixels. No extra screenshot downsampling was applied. [Before](docs/engineering/evidence/shell/before.jpg), [after](docs/engineering/evidence/shell/after.jpg), [full comparison](docs/engineering/evidence/shell/after-comparison.jpg), [focused summary/timeline comparison](docs/engineering/evidence/shell/timeline-comparison.jpg). Source is left, implementation right. The reference has no state-complete interaction specification.

## Findings and correction history

- P1: Generic four-card dashboard/table replaced the approved summary and Now/Next timeline. Removed that composition; restored two summary figures, current highlighted patient, time marker and next tasks. Before and after evidence above records this correction.
- P2: Oversized utility area and extra rail changed the page proportions. Replaced with a single 200px Notes/Files/Assistance column, default Notes on desktop and an explicit sheet on narrow screens.
- P2: Sidebar/typography/control density and colours drifted. Compact sidebar scope selectors and grouped navigation restored; warm near-white sidebar, sage selection, peach/amber states and olive primary adjusted from the source. Sampled source CTA median #666a27, not a newly invented palette. Explicit dark class prevents OS dark-media variants mixing with light tokens.
- P2: Invented brand tile/plain wordmark omitted the source mark. Restored the actual wordmark crop from the approved board, not a code-drawn replacement. Crop x35/y55, 70×29; app asset `apps/care/web/public/brand/rikuj-approved-wordmark.png`.
- P2: Narrow sheet close lost focus. Added explicit focus restoration to the navigation trigger and last utility trigger; verified using keyboard dismissal.

## Required visual surfaces

Typography: hierarchy, weight, truncation and row readability compared in full and focused views. System sans is an approximation of raster text, not a verified exact font. Spacing: compact sidebar, 56px top bar, summary, timeline and one utility column checked; broader finalised catalogue adds My Work, Records and Directories. Colours: olive/sage/warm white and semantic chips compared; source texture is not recreated as a fake CSS gradient. Assets: source wordmark retained as a raster crop; lucide standard UI icons reused. No invented illustrations. Copy: actual central route titles and readable-ID contract retained; date updated to the example date.

Intentional functional limits: no decorative global search, notifications or fictional signed-in avatar. Real authentication is not connected; a separately labelled fake-profile demo login is now available. Schedule summary and task creation are disabled until their commands exist; Add task no longer misleadingly opens an unrelated Coming soon page. Quick notes explicitly clear on refresh and are not clinical notes. Files and Assistance are unconnected, not fake extraction/AI. These are implementation limits, not claims of finished workflows.

## Interaction and verification

Browser checks: desktop utility close/reopen preserved draft; changing scope changed example data; unavailable module scope redirected to My Day; planned routes display Coming soon; narrow navigation and utilities open as sheets and restore trigger focus. Final desktop console error check returned zero errors. Rechecked 390×844: no horizontal document overflow; utility and navigation closure returned focus to their respective triggers. Desktop viewport restored. Unit/navigation checks and production build are recorded in the engineering owner; no server-authorisation or clinical-data test is implied.

## Follow-up polish

P3: Replace the small generated-board wordmark crop with the approved original vector/high-resolution asset when supplied. Exact typeface cannot be proven from the raster board. Neither is permission to invent new branding. Other pictured screens still require their own implementation and image review; 38 registered destinations remain Coming soon.

## Implementation checklist

- [x] Restore approved composition, tokens and compact shared shell.
- [x] Keep unsupported actions honest and preserve shared shadcn ownership.
- [x] Verify navigation/scope/utility state locally.
- [x] Capture and compare final restored-brand state; full-view and focused evidence refreshed and inspected.

## Subsequent UI-first demo increment

Fake login was explicitly requested after the initial comparison. [Demo login](docs/engineering/evidence/shell/demo-login.jpg) and [revised My Day](docs/engineering/evidence/shell/demo-my-day.jpg) were captured in-browser at 1280×720. Doctor entry, demo logout, Reception selection and refresh retention passed; console error capture returned none. Profile labels do not imply permission enforcement. This new login is a functional preview composition, not a claim of exact match to the approved entry board.

Additional My Day corrections: 54px minimum timeline rows, stronger summary/Now/Next labels, wider time-to-name track, compact scope-picker/brand spacing and sidebar rows. Earlier `passed` applies only to the prior bounded shell review, not final acceptance of every screen. The user’s current review takes precedence; no other operational pages are marked complete.
