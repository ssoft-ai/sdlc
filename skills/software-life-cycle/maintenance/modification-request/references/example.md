# A typical modification request

The example below is a request to enhance a small web service in use, filed by an agent as an issue of the project's tracker at a user's request, analysed and approved since.
Follow its form: the title of the issue naming the modification asked for and what it concerns; a table of fields for the identification, the requester, the dates, the state, the classification, the priority, the planned release and the person responsible, which a tracker keeps as fields of an issue; a heading per other element of Content in its order; an element whose condition does not hold kept with the reason.
Replace the content with that of the request at hand.

````markdown
# #221: Book a room for a whole night shift

| Field | Value |
|---|---|
| Identifier | #221 |
| Tracking | labels `enhancement` and `booking-api`; milestone 1.5.0 |
| Requested by | Pavel Orlov, lead of the night shift of the operations team, pavel.orlov@example.com; filed by the coding agent at his request |
| Dates | opened 2026-12-11; assigned 2026-12-11; analysed 2026-12-14; approved 2026-12-15 |
| State | Approved |
| Classification | enhancement; perfective; concerns the software and its requirements; set at the submission, confirmed by the analysis |
| Priority | P3: in the next minor release; set at the submission, confirmed by the analysis |
| Planned release | 1.5.0 |
| Responsible | Ivan Petrov, Reservation API team |

## Description

The night shift of the operations team works from 22:00 to 06:30 and holds its briefing and its handover in room R-410.
It asks to book R-410 for the whole shift, 510 minutes, in a booking of its own, so that no other booking takes the room during the shift.

## Configuration

Release 1.4.0 of the Room booking service, in production since 2026-12-02 on the container platform of the company, with the booking rule in force of 15 to 480 minutes.
The shift books from the desktop browsers of the office; the browser plays no part.

## Affected systems

The software item SI-2 Reservation API - the unit C2.1 SlotValidator and the component C3 Storage -, and SI-3 Administration, where the office manager keeps the rooms and the booking rule.
No interface with another system: the web client SI-1 and the calendar feed SI-4 show the bookings as stored.

## Impact

Until #214 is fixed, the shift splits its booking of R-410 each night at midnight.
Once release 1.4.1 fixes #214, a booking from 22:00 to 06:30 is still rejected as longer than 480 minutes, so the shift goes on splitting it, at 06:00.
On 3 nights since 2026-12-01 the day team had booked R-410 from 06:00 before the shift booked its morning part, and the handover took place in the corridor.
Making the modification changes nothing for the other teams, whose bookings keep their bound.

## Criticality

Medium: the shift loses its handover room on some mornings.
No service of the operations team stops, and neither safety nor security is concerned.

## Expected response

A decision by 2026-12-18, when release 1.5.0 is planned.
Closed once the shift books R-410 from 22:00 to 06:30 in a booking of its own, accepted by the office manager on staging.

## Requirements

As stated: F-1 of the software requirements specification 1.3 bounds a slot to 15 to 480 minutes; the request needs a booking of 510 minutes in R-410.

Firm requirements, set by the analysis on 2026-12-14:

- F-1 changed: an employee books a free room for a time slot of 15 to 480 minutes, or, in a room the office manager marks for shift work, of 15 minutes up to the maximum set for that room, at most 720 minutes.
- O-1 extended: the office manager marks a room for shift work and sets its maximum without a restart of the service.
- Standards: the coding standard and the test procedure of the project's contributor guide.

## Attachments

- The roster of the night shift for December, attached as `night-shift-roster-2026-12.pdf`.
- The bookings of R-410 since 2026-12-01, from the booking log, attached as `r410-bookings.csv`.

## Related

- #214 "Reservation API rejects a booking that crosses midnight": its closure criteria keep a booking longer than 480 minutes, such as from 23:00 to 07:30, rejected as F-1 requires; this request carries the need of the night shift for such a booking.
- CR-47, the change request for option 1, passed to configuration management on 2026-12-15.

## Workaround

Not applicable: the request is an enhancement.

## Analysis

Type: perfective, an enhancement of the booking of rooms.

Impact: on the organization, the office manager marks the rooms for shift work and keeps their maxima; on the operations, none beyond the update of release 1.5.0, within the downtime P-2 allows; on the existing system, C2.1, C2.2, C3.2 and the table `room` of DBD-1, and SI-3; on the related systems, none - the directory and the calendar clients are untouched; on the interfaces, IF-3 and IF-4 gain a column of `room`, IF-7 passes the room to C2.1 and IF-8 returns its maximum, no interface with another system changes; on the requirements, F-1 and O-1.

Scope: 3 units, a table of DBD-1 and SI-3; 4 person-days, estimated from the change of C2.1 for #214, which takes 1 person-day; in iteration 25, for release 1.5.0, planned for 2027-01-20.

Criticality: performance, none - C2.1 reads the maximum with the room, with no further call, and F-3 holds; safety, none; security, the maximum is set in SI-3 alone, by the office manager.

Resources: Ivan Petrov, 4 person-days in iteration 25, within the budget of the Reservation API team; no further funding.
Work under way: CA-1 and CA-2 of #214 change C2.1 too and finish on 2026-12-18, before this work starts.

Costs: immediate, 4 person-days; long-term, none beyond keeping the column; managing the change, the review of CR-47 and its place in release 1.5.0, 0.5 person-days.

Benefits: the shift holds R-410 for its whole shift in a booking of its own, and loses no handover.

Leaving it unmade: the shift goes on splitting its booking each night; no effect on the interfaces, the expected life of the system, the priorities of other work, safety or security.

Schedules: release 1.5.0 keeps its date; no other item moves.

Tests and evaluation: unit tests of C2.1 with a room marked for shift work and a room not marked; the system test of "Book a room" with 510 and 730 minutes in R-410 and 510 minutes in a room not marked; the acceptance by the office manager on staging.

The analysis rests on the software requirements specification 1.3, the software design description 2.1 of the Reservation API and the booking rule in production, each current on 2026-12-14.

Options:

| Option | Impact | Risks |
|---|---|---|
| 1. A maximum per room, at most 720 minutes, set in SI-3 for the rooms marked for shift work; F-1 and O-1 changed | C2.1, C2.2, C3.2, the table `room`, SI-3, IF-3, IF-4, IF-7, IF-8; 4 person-days | a room marked by mistake takes long bookings: low, the office manager alone marks rooms, and the mark shows in the list of rooms |
| 2. The maximum of the booking rule raised to 720 minutes for every room; F-1 changed | the booking rule alone, under Q-2, no code; 0.5 person-days | any room can be held for a whole working day by a booking: high, against the bound F-1 sets on an ordinary booking |
| 3. F-1 kept, and the handover of the shift moved to end by 06:00 | no change of the system; the operations team changes its roster | the need left unmet: the requester rejects it, as the roster ends the shift at 06:30 |

## Recommendation

Approve option 1: it meets the need within 4 person-days and keeps the bound of 480 minutes for every room not marked; option 2 lifts that bound for every room, and option 3 leaves the need unmet.

## Decision

Option 1 approved by Maria Sokolova, product owner of the Room booking service, on 2026-12-15, on the grounds the Recommendation gives; recorded in the configuration record, entry CC-19.

## Confirmation

Not applicable yet: the modification is not carried out.

## Closure

Not applicable yet: the request is not closed.
````
