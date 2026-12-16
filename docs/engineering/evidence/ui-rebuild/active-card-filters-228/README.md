# Summary Cards Share Active Filter State — 228

Patient Directory no longer renders a separate status/gender chip row between summary cards and table controls. Cards and the sheet use the same domain status/gender state. The shared DataTable accepts an applied-filter count separately from staged-filter actions; the Filters & Groups trigger shows an active tint and count, including active grouping. Existing staged queue counts remain supported through their prior contract.

A status card remains selected when another field filter is added; selecting a different status card preserves the gender filter. Total Patients and toolbar Reset clear the domain filters; Reset also retains its existing grouping/view/search reset behaviour. Summary counts remain scoped population totals, not claims that an additional gender filter leaves that count unchanged. Selected actionable cards have a subtle accent fill as well as their border and existing accessible pressed state.

## Current-Source Browser Review

[Active state receipt](active-state.json) and [current view](active-filters.jpg): Registered card selected, Filters & Groups (1), active trigger true. No intermediate chip row remains. Combined field/group states update the trigger count; Reset clears the active choices and selects Total Patients. Live review settings changed during some intermediate observations, so those are not claimed as isolated deterministic fixtures. The final receipt captures one actual coherent state. No domain records were changed.

This presentation/filter-state refinement was browser reviewed on the bounded development server. No new unit suite or optimized build was run;225documents the resource-queue limit and224retains earlier dated suite/build proof. Local/unpushed; no database/API, migration or hosting.
