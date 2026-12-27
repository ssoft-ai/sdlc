# Typical test log

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Tests of the Booking API

Runs by hand are on staging: a single instance with PostgreSQL 15 and 30 made-up hotels, set back each morning. Times are those of our clocks; the logs of staging are in UTC, in winter an hour behind. The outputs lie in `records/tests/`, by the number of the run.

## Runs

| Run | Version | What, and why | By | Result |
|---|---|---|---|---|
| 214, 15 December 2026, 09:45 | `4be19c7` | case 9 of TP-3 again, after its account was renewed | Elena Volkova | passed |
| 213, 15 December, 08:55 to 09:21 | `4be19c7` | TP-3 whole, for the release of 1.5.0 | Elena Volkova | **case 9 failed**, 13 of 14 passed |
| 212, 14 December, 16:10 | `4be19c7` | unit and integration tests, as on each candidate; pipeline 5120 | the pipeline | 612 of 612 passed |
| 211, 11 December, 12:50 to 13:05 | 1.4.2, `a07d3f2` | TP-7, the way back: 1.4.2 on the database of 1.5.0 | Petr Ivanov | 3 of 4 passed; case 4, the export, not run, as the test account may not export |

*Corrected on 15 December by Elena Volkova: the row of 214 said "TP-3 whole". Only case 9 was run again.*

## Run 213

`GET /version` answered `4be19c7` before case 1 and after case 14.

**Case 9, 09:10:** ask for the free rooms of hotel 12 from 20 to 24 January.

- Expected: rooms 3 and 5.
- Seen: status 403, `{"error": "ACCOUNT_EXPIRED"}`. Picture `213-case-9.png`.

Went on with case 10 at 09:13, as it uses another account.

The account of hotel 12 on staging ran out on 14 December, as its page shows (`213-account.png`); Petr Ivanov renewed it at 09:40. No problem report on the product: it refuses an account that has run out, as it should.

Seen beside the cases: the calendar file of a booking moved to 29 March is an hour off. Known, #83.
````
