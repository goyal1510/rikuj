# Shared Staff UI — Current Visual Review

Date: 2 December 2026. Scope: the later authorised U2–U6local UI foundation goal. **Scoped functional/structural review passed; whole-platform visual and production acceptance remain open.** Exact generated-image fidelity is not claimed. Jayant prioritised maintainable structure and working interactions over repeated manual pixel reviews.

## Current Local Runtime

The app now has a warm shared shell, resizable/collapsible nested sidebar, organisation/clinic selectors, bottom account menu, page search/bell and one content H1. shadcn/TanStack compositions support directory/table, validated form, detail/history, worklist, manual exact-version note review, local attachments and the bounded hospital journey. [Proof](docs/engineering/evidence/ui-rebuild/README.md#autonomous-local-ui-goal--2-december-2026), [current preview](docs/engineering/evidence/ui-rebuild/goal-final-my-day.jpg), [coverage/integration overlay](docs/applications/web-design-coverage.md#local-runtime-and-integration-readiness--2-december-2026).

Desktop/narrow checks and normal/recovery interactions were witnessed. Existing source boards remain the visual reference; no broad claim of contrast/screen-reader/zoom/clinical/financial/security certification. Fake account selection and browser-local fictional records are presentation adapters only. The earlier blank/reset and component-reference evidence below remains historical; the current local app is not blank.

## Latest Scoped Control Review

Short-badge/rectangular-picker/search-selection refinement: functional and rendered checks pass within U1; [current proof](docs/engineering/evidence/ui-rebuild/README.md#u1-follow-up--compact-badges-and-searchable-pickers). Previous component screenshots with a wrapped sentence badge and pill-shaped controls are superseded. This does not pass the pending whole-shell rebuild gate. Search filtering, single/multiple selection, deselection, empty state, focus return and390px popup bounds were witnessed; source is the earlier component reference plus Jayant's explicit overrides.

## Historical Visual Evidence

- Source: [patient-access.png](docs/applications/assets/web-design/patient-access.png), 1672×941. My Day crop x29/y51, 792×378, normalised to 1280×611, plus 109px bottom comparison canvas. Original image is unaltered.
- [Before comparison](docs/engineering/evidence/shell/header-before-comparison.png): source left/current-before right. Missing header title/search and old font/brand visible.
- [Final full comparison](docs/engineering/evidence/shell/shared-shell-comparison.png): source left/actual built right; 2560×720 total, each panel1280×720. Built CSS viewport1280×720; browser DPR2, screenshot API normalises to CSS pixels. Hospital scope, same source-like names/counts, no open menus. Source date and immutable fixture references differ and are not design defects.
- [Focused comparison](docs/engineering/evidence/shell/shared-shell-details.png): top source header, second built header; lower source/built sidebar and task-name regions paired. These were viewed together, not inferred from separate file paths.
- [Font proof](docs/engineering/evidence/shell/font-comparison.jpg): source raster, Inter4.1 and Arial at matching nominal text-role sizes, browser1430×530; Inter face loaded before capture. Layout positions in this proof are test scaffolding, not another product page.
- [Narrow screen](docs/engineering/evidence/shell/shared-shell-narrow.jpg):390×844. Temporary font-proof HTML/source crop were removed after capture.

## User overrides applied

No right-side Notes/Files/Assistance, no unnecessary subtitles/repeated headings, no default-clinic menu/preferences, bottom-left user menu with no role subtitle. One visible workspace H1 in the top bar, with centrally authored Title Case titles. Normal fake login opens the assigned primary clinic. No decorative notification bell or fake signed-in actions. Source depicts a second large body heading and top-right account: these are intentionally superseded. Main content uses the freed width; it should not preserve an empty utility column. Additional catalogue groups are retained rather than hiding platform navigation to copy an incomplete source panel.

## Findings, fixes and comparison history

| Finding | Change and post-fix evidence | Result |
| --- | --- | --- |
| P1: header title/search missing | Central metadata H1 and local catalogue search added; final full/header crops show both | Resolved |
| P2: inconsistent title casing | All central page/group/entry titles use Title Case; metadata/sidebar/header agree; unit regression added | Resolved |
| P2: implicit Arial and conflicting sizes/weights | Source/Inter/Arial proof; selected pinned Inter4.1, local Next font loader, consolidated shell CSS; removed650 weight and repeated late overrides | Resolved as an implementation choice; exact source identity unknown |
| P2: icon sizes/strokes differ | Shared UiIcon physical-stroke contract, central app symbol map; sidebar/selector/account/row icons consume it | Resolved for current visible shell |
| P2: small/blurred shell wordmark | Shell now uses the same original entry-board crop as login at94×32 display; no hand-drawn replacement | Resolved; original vector remains unavailable |
| P2: duplicated nested-page H1 during testing | Shared placeholder contains only Coming Soon; fresh server render verified one H1. Restarted stale dev server before claiming proof | Resolved and rechecked |
| P2: scattered styles | Replaced accumulated shell overrides with a single role scale; removed obsolete utility styles and preserved entry composition | Resolved |

Fonts/typography: Inter4.1 selected for consistent screen rendering, variable weights400/500/600/700; patient names use700 after focused comparison. Header16/24 weight600, navigation14/20 weight600, names16/22 weight700, references/chips12/18, counts28/34. Browser confirmed local face loaded. Source generated text is softer/distorted and exact family cannot be certified; do not describe this as the original font.

Icons: standard Lucide React, static map in config/icons.ts, shared UiIcon in @rikuj/ui/icon. Default16 physical px,1.75 physical px stroke; decorative timeline10px/1.25px. Browser measured a16px nav icon with SVG stroke2.625 in a24-unit viewbox, producing1.75 physical px. Source symbols are generated approximations; no SVG tracing, emoji or custom drawn assets. Finance/Operations/Directories have explicit application-semantic symbols rather than an invented claim of exact bitmap identity.

Spacing/layout:56px header, approximately216px sidebar,24px desktop content inset, compact54–58px rows and280px search. Added sidebar toggle is a functional control absent from the concept; it shifts the compact header title horizontally. This is documented, not called pixel-identical. No extra subtitle or duplicated title restored.

Colours/assets: original warm palette, sage selected row and muted semantic chips preserved. Entry's accepted olive override remains; no new palette installed. Source raster texture/gradient not recreated as decorative CSS. Pending Add Task/Summarise Schedule commands remain disabled and therefore muted, unlike enabled buttons in the concept; this is a truthful prototype state, not a ready workflow.

## Functional and accessibility evidence

Browser-witnessed local page search: click navigation to Patient Directory, Enter navigation back to My Day, no-match state, ArrowDown to results, Escape returns focus to search. Scope change remounts search and excludes unavailable modules (Sunrise Clinic has no Admissions result). Only visible catalogue pages are searched; no patient records/API/RLS authority is implied.

One H1 verified on My Day and freshly rendered Patient Directory; document and sidebar titles matched. Narrow390px has no horizontal overflow, usable search and one H1. Sidebar account still opens from bottom-left with no role line. Final browser errors empty. Type/lint, architecture boundaries,27 tests and production build passed. These checks are separate from visual evidence, not substitutes for it. No comprehensive contrast/zoom/language/accessibility certification is claimed.

## Remaining polish / limits

P3: original vector logo and exact typeface metadata are unavailable; current source crop and selected Inter face are documented. Generated-source icon ambiguity is handled by one coherent Lucide family/map. Search presently covers pages only. Operational pages/actions and real access remain unfinished. No unrelated screen has been advanced.

## Historical Implementation Checklist

- [x] Compare actual source/built before editing.
- [x] Font proof, pinned self-hosted face/licence and shared icon scale.
- [x] Central Title Case headings, one-H1 header and honest bounded search.
- [x] Full and focused comparison after final changes.
- [x] Keyboard, scope, narrow and error checks.
- [x] Record intentional differences; show actual comparison to Jayant.
