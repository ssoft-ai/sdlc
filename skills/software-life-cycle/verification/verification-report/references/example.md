# Typical verification report

The example below is the report of the tests of a feature of a small web service before its release.
Follow its form: the conclusion first, then what failed and what was not verified, then the results in a table.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# TR-31: Moving a booking, Booking API 1.5.0

Verified by Elena Volkova on 2026-12-15 on staging, commit `4be19c7`, against BR-14 to BR-16 and version 2 of the verification plan.
Issued to Olga Smirnova.

**BR-14 to BR-16 are met. The calendar integration is not verified.**

## Problems

- The calendar file shows the old hour for a booking moved across a change of the clock (#83). Guests see the right time in the mail and on the site. Open, a known error of the release plan.
- Case 9 of TP-3 failed at the first run and passed at the second and the third. The nightly reset of the data had not ended: its log ends at 06:12, the case ran at 06:10.

## Not verified

The calendar integration with the new field `movedFrom`: its team has not reported its own test, asked on 2026-12-15. Until then the calendar may misread a moved booking.

## Results

| Action | Covers | Result | Record |
|---|---|---|---|
| Unit tests of the price | BR-16 | passed | pipeline 5120 on `4be19c7` |
| Integration tests against PostgreSQL 15 | BR-14, BR-15, parallel moves of a slot | passed | pipeline 5120 on `4be19c7` |
| Review of the change | the lock of the slot, the migration | passed after a correction, on the last commit of !209, merged unchanged | !209 |
| TP-3 on staging | BR-14 to BR-16 | passed, 14 of 14 cases; case 9 at the second and the third run | `tp-3-2026-12-15.log` |

## Limits

Staging runs a single instance. Parallel moves across instances are shown by the integration tests alone.

## Completion

Every action has passed, and no defect that loses or doubles a booking is open.

## Proposed

Run the reset of staging an hour earlier.
````
