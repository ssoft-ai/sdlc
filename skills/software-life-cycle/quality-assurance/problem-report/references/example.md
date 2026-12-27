# A typical problem report

The example below is the report of a defect in a small web service, filed by an agent as an issue of the project's tracker and analysed since.
Follow its form: the title of the issue naming the problem and where it lies; a table of fields for the identification, the reporter, the dates, the state, the severity, the classification, the known error, the persons responsible and the planned resolution, which a tracker keeps as fields of an issue; a heading per other element of Content in its order; an element whose condition does not hold kept with the reason.
Replace the content with that of the problem at hand.

````markdown
# #214: Reservation API rejects a booking that crosses midnight

| Field | Value |
|---|---|
| Identifier | #214 |
| Tracking | labels `bug` and `booking-api`; iteration 24 of the Reservation API team |
| Reported by | Maria Ivanova, office manager, maria.ivanova@example.com; filed by the coding agent at her request |
| Dates | occurred 2026-12-09 21:41 UTC; opened 2026-12-10; analysed 2026-12-11 |
| State | Analysed |
| Severity | major: no room can be booked across midnight, which the night shift of the operations team needs; 14 bookings refused since 2026-12-02, by the log; a workaround exists |
| Category | defect, functional |
| Priority | P2: fixed in the next patch release |
| Known error | since 2026-12-11; the way around stands under Temporary solution |
| Responsible | analysis: the coding agent; correction: Ivan Petrov, Reservation API team, 1 person-day; check of the resolution: Anna Kuznetsova, quality lead |
| Fix in release | 1.4.1 |
| Expected closure | 2026-12-22 |

## Description

Booking a room from 23:00 to 01:00 fails: the web client shows "The slot is not valid", and no booking is stored.
Every slot that crosses midnight in the office's time zone fails the same way; slots within a day are booked as before.

## Requirement not met

F-1 of the software requirements specification 1.3: an employee books a free room for a time slot of 15 to 480 minutes.
A slot from 23:00 to 01:00 lasts 120 minutes.

## Location

The software item SI-2 Reservation API: the unit C2.1 SlotValidator, which checks the length of a slot for the unit C2.2 BookingService.
The web client SI-1 only shows the rejection it receives.

## Configuration

Release 1.4.0 of the Room booking service, in production since 2026-12-02, with PostgreSQL 16 on the container platform of the company; reproduced on staging, which runs the same release.
The browser plays no part: the call `POST /bookings` returns the rejection.

## Occurrence

| Item | Value |
|---|---|
| Step of the procedure | "Book a room", step 3: confirm the slot |
| Steps | 1. open room R-305; 2. enter the slot; 3. confirm it |
| Inputs | room R-305, 2026-12-09 from 23:00 to 01:00, office time zone Europe/Berlin |
| Expected result | the booking stored and confirmed |
| Actual result | `400` with `INVALID_SLOT`; nothing stored |
| Anomaly | a slot of 120 minutes, within the rule in force, rejected as not valid |
| Date and time | 2026-12-09 21:41 UTC |
| Environment | production, release 1.4.0 |
| Attempts to reproduce | 3 of 3 on staging with the same inputs, 2026-12-10; the slot from 23:00 to 23:45 booked as expected |
| Observers | Maria Ivanova; the coding agent, on staging |

## Related

- #198 "A booking ending at 00:00 is rejected", closed resolved in release 1.3.2: a similar problem reported earlier, whose fix covered an end at 00:00 alone.
- CR-44, the change request for the fix of C2.1, approved on 2026-12-12.

## Additional information

- The log lines of the bookings refused since 2026-12-02, attached as `refused-slots.log`.
- The request and the response captured on staging, attached as `response-214.json`.

## Analysis

Cause: C2.1 computes the length of a slot from the times of the day of its start and its end in the office's time zone, so a slot that crosses midnight gets a negative length and fails the minimum of 15 minutes.
Confirmed by a run of C2.1 with the slot of 23:30 to 00:30: it gives a length of -1380 minutes, and the slot of 22:30 to 23:30 a length of 60.
The fix of #198 added the end at 00:00 as a case of its own; the tests of the slot limits hold no slot that crosses midnight.

Impact: every booking across midnight is refused.
No booking stored is wrong, and no other function is affected.

Options:

1. Compute the length from the full timestamps of the start and the end in C2.1: a change of a unit, the requirements unchanged.
2. Forbid the slots that cross midnight: a change of F-1, against the need of the night shift.

Response decided: option 1, the resolution recommended, agreed with Ivan Petrov, maintainer of the Reservation API, on 2026-12-11; option 2 rejected, as it drops a need the requirements carry.

Internal analysis: the review checklist of the project asks for the limits of a slot to be tested, not for a slot across the boundary of a day; the same gap let #198 through.

## Prevention

Test every check of a time span with spans that cross midnight and a change of daylight saving time; CA-3 adds them to the review checklist.

## Corrective actions

| Id | Action | Responsible | Due | State |
|---|---|---|---|---|
| CA-1 | Compute the length of a slot from its full timestamps in C2.1, under CR-44 | Ivan Petrov | 2026-12-18 | in progress |
| CA-2 | Add tests of slots across midnight and across a change of daylight saving time | Ivan Petrov | 2026-12-18 | open |
| CA-3 | Add the spans across the boundary of a day to the review checklist | Anna Kuznetsova, quality lead | 2026-12-20 | open |

## Closure criteria

- A booking from 23:00 to 01:00 is stored and confirmed, on staging and in production, with release 1.4.1.
- A slot from 23:00 to 07:30, 510 minutes, is rejected as longer than 480 minutes.
- The tests of #198 and those CA-2 adds pass.
- Checked again by: the tests of the slot limits run again, and step 3 of "Book a room" repeated with the inputs above, by Anna Kuznetsova, on staging by 2026-12-21 and in production by 2026-12-22.

## Solution

Temporary, applied on 2026-12-11: a slot that crosses midnight is booked as a booking up to 23:59 and a booking from 00:00.
No change to the software.
Responsible: Maria Ivanova; approved by Ivan Petrov on 2026-12-11, and announced to the night shift in the operations channel at 17:05 that day.

Permanent: not applied yet; CA-1 carries it.

## Temporary solution

It fits release 1.4.0.
It does not serve a slot with less than 15 minutes on either side of midnight, as each part is a booking of its own.
The slot stands in the list as separate bookings, and each has to be cancelled for itself.
Steps: book the room up to 23:59; book it from 00:00 of the next day; where the second booking fails, cancel the first.
It works when both stand in the list of the room.
Nothing to install, to back up or to take back.

## Deferral

Not applicable: the resolution is not deferred.

## Closure

Not applicable yet: the report is not closed.
````
