# Patient Flow Dependencies — Increment202

## Finding And Fix

Independent observations should not invalidate an unchanged patient-flow report. The existing fingerprint serialized entire consultation objects, including clinical contents not used by the report. A regression first demonstrated equal report rows but a changed fingerprint after adding/correcting an observation and editing an unsigned narrative. [Before](flow-before-202.log):7existing tests pass,1new assertion fails.

The fingerprint now uses only consultation public reference, patient association, start time, and latest note presence/signature state. These determine consultation flow rows. Source scoping still happens first. Patient, appointment and attendance dependencies retain their previous handling; this change does not claim complete minimization for those owners. Original clinical records and report row construction are unchanged. The fingerprint representation changes once, so earlier locally saved flow snapshots can require a refresh; subsequent unrelated observation changes do not. No report generated timestamp, note text, observation value or history is rewritten.

## Verification

[After](flow-after-202.log):12tests/2files pass, including8flow tests and4observation-owner tests; app typecheck and targeted projection lint pass. The added regression covers an actual two-version observation correction, unchanged report rows/fingerprint, a changed unsigned body, and positive invalidation for note signing and patient reassociation. No management-overview test file exists under the additional filter name in the command; only the reported2files are counted. No fresh full-suite or production-build claim from this targeted run. Earlier201717-test result retains its earlier scope; its production build remains interrupted by system memory pressure.

This pure dependency fix has no new UI, source mutation, database/API operation or hosting. Goal remains active; clinical allergies/current-medicine review, wider ward capture and other catalogue acceptance work still need reconciliation and implementation.
