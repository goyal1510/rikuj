# Shared Control Height And Sidebar Search — 227

The mismatch was structural: Input/default Button used36px, while small buttons/SearchablePicker/pagination used32px. A toolbar-only fix left the footer inconsistent. The shared stylesheet now owns `--control-height:2.25rem` and `--control-height-large:2.5rem`. Regular Button/default/sm/icon/icon-sm, Input, SelectTrigger and Command input wrapper consume the standard token. Small button sizing reduces spacing rather than changing the baseline. Explicit xs/large variants and navigation/menu-row geometry remain distinct; this is not a blanket fixed height on every UI element.

Reset uses a shared soft-destructive button variant built from existing semantic colour tokens, including a subtle border, warm red background and visible hover/focus states. Both table-toolbar and filter-footer Reset use this variant; no clearing behaviour changed.

Sidebar trigger reads Search, with a flexible/truncated label, nonshrinking shortcut and bounded button width. Ctrl/Cmd+K handling and scoped command destinations are unchanged; the command dialog retains its precise Search Pages prompt.

## Current-Source Browser Proof

[Shared layout](shared-heights.jpg): search, Filters & Groups, Reset, Table Options, all four pagination buttons, Columns, Row Density and Rows Per Page each measured36px. Sidebar Search button measured175px wide at the user's current200px sidebar; shortcut right174px stays inside button right187px, no overflow. Search still opens the existing command input. The active Registered cohort shown in this later capture was already present during review; it was not cleared merely to manufacture a screenshot. No domain record writes.

[Earlier toolbar capture](controls.jpg) shows the initial toolbar correction before the root-size follow-up. It is historical within this increment, not the final shared-size proof. Current-source browser rendering was reviewed; no new full suite/build was repeated for these presentation/token changes.225records the resource-queue recheck limit;224retains its earlier successful suite/build. Local/unpushed; no database/API, migration or hosting.
