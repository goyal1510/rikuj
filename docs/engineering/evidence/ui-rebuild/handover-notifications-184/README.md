# Handover Notifications — Increment184

The existing personal inbox now projects follow-up handover proposals/decisions alongside request messages. The same source-to-route function serves both the notification bell and full inbox. No new store of clinical bodies, source snapshots, fake server API or external delivery was added; personal read flags retain their existing owning store and actor-scoped keys.

## Source And Recipient Boundaries

The nominated receiver sees a proposal only while the follow-up and its patient remain readable in the current clinic. Accepted/declined/withdrawn decisions are visible only to involved proposer, previous owner or receiver, excluding their own actions and still requiring current source access. An operations observer is not made a notification recipient merely because they can read the queue. A declined recipient losing current source access also loses that notification and cannot mark its old key read. Historical proposals can remain visible when source access continues; they are updates, not statements that acceptance is still pending. Source handover history shows the current facts.

Stable notification identity includes organisation, clinic, source, handover number and proposal/decision phase. Replaying a command does not create a second notification. Read/mark-unread/all-read change only the current account’s presentation flags, never acceptance, source revision, current owner or another person’s read state. Both request and follow-up routes use the same explicit destination helper. Source description/message bodies and reason text are not copied into inbox rows.

## Browser Proof

Anjali/North’s inbox showed four unread updates: Diya’s Handover Accepted and Handover Declined, plus two existing request updates. [Bell](bell.jpg). Clicking the declined notification opened the exact follow-up44 handover page, retained Rohan/Accepted and both histories, while the unread count changed4→3. [Source after read](source-after-read.md), [full inbox read state](read-inbox.md). Mark Unread restored4 without changing the source. No new source proposal was created for this browser review.

At390×844 document width stayed390; the table scroll remains internal and pagination/search controls remain available. [Narrow inbox](inbox-narrow.jpg). Viewport restored. Browser console error list was empty. The earlier tab had become an error page after the owned dev server was stopped; review used a fresh normal localhost tab rather than attempting to load its data URL. Anjali/North retained.

## Checks And Limits

Twelve focused tests in3 files passed, including4 new inbox/handover tests, existing personal inbox/preferences and handover command guards. Whole-workspace typecheck, lint and boundaries passed. The first focused run exposed two incorrect test contexts (reception is not assigned to hospital; nurse is not assigned to North); the tests were corrected to assert denied invalid contexts and separately exercise a valid out-of-site doctor and unrelated operations observer. No authorisation check was weakened.

This is local browser-state UI. Native push, email/SMS, delivery guarantees, real authentication, API/database access, server transactions and hosting remain deferred. Full-suite results are recorded below when available; no production build pass is implied by these checks.

Final full-suite check:677 tests in127 files passed; type-contract check passed. No production build rerun was performed. Documentation links passed with no errors.
