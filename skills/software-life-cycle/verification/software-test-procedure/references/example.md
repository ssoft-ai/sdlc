# A typical software test procedure

The example below is the procedure of a system test of a small web service that is itself the system, run by hand through its web client, kept as a file beside the code and revised for a fix.
Follow its form: a table of fields for the identification, the description, the state, the schedule, the person responsible, the change and the check; a heading per other element of Content in its order; the test cases and the steps in tables, the steps numbered.
Replace the content with that of the test at hand.

````markdown
# Software test procedure: TP-3 Book a room

| Field | Value |
|---|---|
| Identifier | TP-3 Book a room |
| Version | 4, file `tests/system/tp-3-book-a-room.md` at commit `8c41e07`, merge request !87 |
| Test item | the Room booking service, the software product, which is the system, exercised through the web client SI-1 and the Reservation API SI-2 on staging, in the release candidate under test |
| Level and objective | qualification testing of the software product: a room is booked within the slot limits of F-1, and an overlapping booking is rejected |
| State | Checked |
| Schedule | on staging for each release candidate, after its deployment and before the decision to release it, and for each problem report whose closure criteria name it; for release 1.4.1, completed by 2026-12-21 |
| Responsible | Anna Kuznetsova, quality lead: runs the procedure, or has a tester of the Reservation API team run it, and completes each run |
| Change | revises version 3, baselined for release 1.4.0: adds TC-7 and TC-8, the closure criteria of #214; no test case, step or expected result of version 3 changed or removed |
| Checked | 2026-12-17: the checks of content, coverage, expected results and sufficiency passed; reviewed by Ivan Petrov, maintainer of the Reservation API, in !87, as the verification plan requires for the procedures of system tests |

## Requirements tested

F-1 and F-2 of the software requirements specification 1.3.

## Approach

Black-box testing through the web client, by boundary values of F-1 - each bound, a minute past each, a slot ending at midnight and slots across midnight - and a case of F-2.
Run by hand in a current desktop browser.

## Preconditions

- Staging runs the release candidate under test: check its version on the start page.
- Load the data set `booking-staging` by the job `load-staging-data` of the pipeline.
- Set the browser to the office time zone, Europe/Berlin; the times below are in that zone.
- Sign in as the test employee `test.booker` of the test directory.

## Conduct

- The release candidate, the settings of staging and the booking rule stay unchanged from the first step to the last; where one of them changes, the run begins anew.
- No other test runs on staging meanwhile.
- The test log keeps who ran the procedure, when, and the version of the candidate.

## Test data

The data set `booking-staging` holds the rooms R-305 and R-306, bookable, and the booking rule of 15 to 480 minutes.
It holds no booking from 2027-01-12 to 2027-01-14 and is valid for slots within these days alone.
All test cases take it.

## Needs of a test case

TC-5 needs the booking TC-1 stores.

## Test cases

| Id | Requirement | Room | Slot | Expected result |
|---|---|---|---|---|
| TC-1 | F-1, the minimum | R-305 | 2027-01-12 10:00 to 10:15 | confirmed and stored |
| TC-2 | F-1, below the minimum | R-306 | 2027-01-12 10:30 to 10:44 | rejected, not stored |
| TC-3 | F-1, the maximum | R-305 | 2027-01-12 11:00 to 19:00 | confirmed and stored |
| TC-4 | F-1, above the maximum | R-306 | 2027-01-12 11:00 to 19:01 | rejected, not stored |
| TC-5 | F-2 | R-305 | 2027-01-12 10:00 to 10:30, over TC-1 | rejected, not stored |
| TC-6 | F-1, ending at midnight | R-305 | 2027-01-12 23:00 to 2027-01-13 00:00 | confirmed and stored |
| TC-7 | F-1, across midnight | R-306 | 2027-01-12 23:00 to 2027-01-13 01:00 | confirmed and stored |
| TC-8 | F-1, across midnight above the maximum | R-306 | 2027-01-13 23:00 to 2027-01-14 07:30 | rejected, not stored |

## Steps

Steps 1 to 4 are carried out for each test case, in the order of the table.

| Step | Action | Expected result |
|---|---|---|
| 1 | Open the start page, and choose the room and the day of the start of the slot | the bookings of the room on that day shown |
| 2 | Enter the start and the end of the slot | the slot shown as entered, with its length |
| 3 | Confirm the slot | the expected result of the test case |
| 4 | Open the bookings of the room on the day of the start | a booking confirmed listed once; a booking rejected not listed |

## Evaluation

A test case passes where the results of steps 3 and 4 match its expected result; the procedure passes where every test case passes.
A test case not run, or whose result is not seen, has not passed.

## Wrap-up

Run the job `load-staging-data` again, which removes the bookings the run stored.

## Potential problems

- A booking left on staging by another run makes TC-1, TC-3, TC-6 or TC-7 fail as an overlap: check the bookings at step 1, and load the data set again before the run where any is found.
- A browser in another time zone shifts the slots entered, and with them the cases across midnight: check the time zone before the run.

## Problem resolution

Where a result departs from the expected one, record it in the test log, report it in a test incident report in the tracker with the label `test-incident`, assigned to the Reservation API team for problem resolution, and go on with the next test case.
Where a precondition fails, or step 1 or 2 cannot be carried out, stop the run and record the test cases left as not run.
Once an incident is resolved, run again the test cases it concerns, and the whole procedure before the decision to release.
````
