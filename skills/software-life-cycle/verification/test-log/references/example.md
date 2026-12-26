# Typical test log

The example below is the page on which a small team writes down the tests it runs by hand on its web service.
Follow its form: what holds for every run once at the top, then the runs as a table, then each run that needs more than its line.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Tests by hand of the Booking API

An entry is written while the test runs, by whoever runs it. The runs of the pipeline keep their own log, for a year. Those a release rests on are named here, and copied to `records/tests/`, where they stay as long as this page.
Times are in UTC, as in the logs of staging. Our clocks showed two hours more.
Staging runs a single instance, with a copy of the hotels and made-up guests, set back each night.

## Runs for 1.5.0

| Run | Version | What, and why | By | Result |
|---|---|---|---|---|
| 2026-12-15 c | `4be19c7` | case 9 of TP-3, to see whether b was chance | Elena Volkova | passed |
| 2026-12-15 b | `4be19c7` | cases 1 to 9 of TP-3, repeated since a ran during the reset | Elena Volkova | 9 of 9 passed |
| 2026-12-15 a | `4be19c7` | TP-3, on the candidate | Elena Volkova | **13 of 14 passed, case 9 failed** |
| pipeline 5120 | `4be19c7` | unit and integration tests, PostgreSQL 15 | the pipeline | passed; `records/tests/5120.txt` |
| 2026-12-11 b, 12:40 to 12:55 | 1.4.2, `a07d3f2` | way back, on staging: 1.4.2 on the database with the new column | Petr Ivanov | passed: it starts, a booking is made and cancelled |
| 2026-12-11 a, 11:50 to 12:20 | migration `0012_moved_from` | on staging, on a copy of the production data, deleted the same day | Petr Ivanov | passed: as many bookings after it as before |

Not run by hand: moves on two instances at the same moment, as staging has a single one. The integration tests in 5120 do it.

## 2026-12-15, TP-3

`GET /version` answered `4be19c7` before a and after c. The data of staging are those of the night. The full notes, with the time of each case, are in `records/tests/tp-3-2026-12-15.log`.

**Run a, 05:58 to 06:24.** Cases 1 to 8 and 10 to 14 passed.
Case 9, 06:10: a booking is moved, and the connection is cut before the answer.

- Expected: afterwards the booking stands on the old days or on the new ones.
- Seen: it stood on neither. The page said `booking not found`.

Went on with case 10, as it takes another booking.

Found at 06:30 in the log of the nightly reset: it ended at 06:12. It deletes all bookings and enters them anew, so the booking of case 9 was gone for a while without our doing. Cases 1 to 8 ran during the reset too.

**Run b, 06:35 to 06:52.** Cases 1 to 9 again, after the reset. All passed. Case 9 at 06:50: the booking stood on the old days.

**Run c, 06:55.** Case 9 a further time. Passed: the booking stood on the new days.

No problem report on case 9, as the reset explains it. That it runs into the morning goes to Olga Smirnova with the test report TR-31.
Noticed beside the cases: the calendar file shows the old hour for a booking moved across a change of the clock. Known, #83.

*Corrected on 2026-12-15 by Elena Volkova: the line of run b said 14 of 14. Cases 10 to 14 were not run again.*
````
