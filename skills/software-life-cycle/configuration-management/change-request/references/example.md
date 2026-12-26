# A typical change request

The example below is a change request of a small web service, raised for the fix of a problem report, kept as an entry of the register of change requests in the project's tracker, and approved, implemented and verified since.
Follow its form: the title naming the change and what it concerns; a table of fields for the identification, the requester, the dates, the state, the priority, the criticality, the category and the person responsible, which a tracker keeps as fields of an entry; a heading per other element of Content in its order; an element whose condition does not hold kept with the reason.
Replace the content with that of the request at hand.

````markdown
# CR-44: Compute the length of a slot from its full timestamps in C2.1 SlotValidator

| Field | Value |
|---|---|
| Identifier | CR-44 |
| Tracking | register of change requests of the Room booking service; labels `fix` and `booking-api`; iteration 24 of the Reservation API team |
| Requested by | the problem resolution of #214, for its corrective actions CA-1 and CA-2; filed by the coding agent at the request of Ivan Petrov, maintainer of the Reservation API, ivan.petrov@example.com |
| Dates | opened 2026-12-11; evaluated 2026-12-12; approved 2026-12-12; verified 2026-12-17 |
| State | Verified |
| Priority | P2: in the next patch release, as #214 |
| Criticality | major, as the severity of #214: no room can be booked across midnight, which the night shift of the operations team needs; needed in release 1.4.1, before 2026-12-22, the expected closure of #214 |
| Category | corrective; minor: a change within a software unit and its tests, no interface and no requirement changed |
| Responsible | Ivan Petrov, Reservation API team, who presents and implements the change; the code written by the coding agent |

## Description

Change C2.1 SlotValidator so that it computes the length of a slot from the full timestamps of its start and its end, not from their times of the day in the office's time zone.
A slot that crosses midnight then has its true length and is checked against the rule in force like any other slot.

## Rationale

#214: a booking from 23:00 to 01:00, 120 minutes, is rejected as not valid, against F-1 of the software requirements specification 1.3; 14 bookings were refused since 2026-12-02.
With the change, a room is booked across midnight in a booking of its own, and the temporary solution of #214, a booking split at midnight, ends.

## Scope

- Altered: the unit C2.1 SlotValidator of the software item SI-2 Reservation API, file `booking-api/src/main/java/com/example/booking/core/SlotValidator.java`, as release 1.4.0 holds it, and its unit tests.
- Altered: TP-3 Book a room, version 3, baselined for release 1.4.0, which gains the test cases across midnight.
- No other item: C2.2 BookingService calls C2.1 through IF-7, and C3.2 gives it the rule in force through IF-8, IF-7 and IF-8 unchanged; F-1 and the software design description 2.1, which describes C2.1 by the length of a slot, unchanged.
- System affected: the Room booking service; the web client SI-1 shows what the Reservation API returns.

## Assumptions and constraints

- Assumption: C2.1 receives the start and the end of a slot as instants, as IF-7 passes them; basis: the software design description 2.1.
- Constraint: F-1 unchanged: a slot longer than 480 minutes, such as from 23:00 to 07:30, stays rejected.
- Constraint: IF-7 and IF-8 unchanged, and the change delivered in the patch release 1.4.1.

## Impact

As expected at the submission:

- Operation of the existing systems: none beyond the update to release 1.4.1; no booking stored changes, and no data is migrated.
- Related documentation: TP-3 Book a room gains the test cases across midnight; F-1 and the software design description 2.1 hold as they are; the release notes of 1.4.1 name the fix.
- Schedules, costs, products and testing: 1 person-day in iteration 24; the unit tests of C2.1 and the system test "Book a room" on staging gain slots across midnight.

## Related

- #214 "Reservation API rejects a booking that crosses midnight": the problem report whose response, option 1 of its analysis, needs the change; its corrective actions CA-1 and CA-2 carry it.
- CR-47, for option 1 of #221: changes C2.1 again, for release 1.5.0, after this change.

## Evaluation

Evaluated by Ivan Petrov and the coding agent on 2026-12-12.

Analysis: the change replaces the computation of the length of a slot in C2.1 and nothing else.

Items and products affected: C2.1, its unit tests and TP-3 Book a room.
Resources: 1 person-day of the Reservation API team.

Verification: before the merge, the unit tests of C2.1 with those CA-2 adds, the unit tests of C2.2, the code review in the merge request and the technical review of TP-3 version 4; before release 1.4.1, the run of TP-3 Book a room on the release candidate.

Impact:

- plans: none: the work falls within iteration 24 and release 1.4.1, planned for #214;
- costs: 1 person-day;
- benefits: the bookings across midnight accepted, and the split bookings of the temporary solution ended;
- risks: a slot across a change of daylight saving time gets its true length, an hour more or less than its times of the day show; forecast low, as the tests CA-2 adds cover it;
- quality: F-1 met for every slot; no other characteristic affected;
- dates: none: release 1.4.1 keeps its date.

As a system: the change stays within C2.1; C2.2, C3.2, IF-7 and IF-8 are untouched, and no other process of the project changes its work.

Need against impact: a major problem of the service removed for 1 person-day, with no requirement, interface or other unit changed.
Recommended: approve.

## Decision

Approved by Maria Sokolova, product owner of the Room booking service, who decides the changes of its releases, on 2026-12-12, on the grounds the Evaluation gives: the change of C2.1, its unit tests and TP-3 Book a room, to enter the branch the project releases from and release 1.4.1.
Recorded in the configuration record, entry CC-18.

## Implementation

- C2.1 and its unit tests changed, and TP-3 Book a room revised to version 4, at commit `8c41e07` on the branch `fix/214-slot-across-midnight`, merge request !87, by the coding agent.
- Verified on 2026-12-17, before the merge: the unit tests of C2.1 with those of CA-2, and of C2.2, run and passed, their log in the pipeline of !87; the code review passed by Ivan Petrov, recorded in !87; the technical review of TP-3 version 4 passed, its minutes RM-12 approved, in !87.
- Still due before release 1.4.1: the run of TP-3 Book a room, version 4, on the release candidate, by 2026-12-21.

## Closure

Not applicable yet: the change is not yet in the branch the project releases from nor in release 1.4.1.
````
