# Typical change request

Follow the form of the example below, and replace the content with that of the change at hand.

````markdown
# #223: The review checklist asks for tests of time spans across midnight

*In the fields of the tracker:* Open; `docs`; Anna Kuznetsova, 11 December 2026, for #214

Twice a fault in the length of a booking has come through a review (#198, #214), as nobody asked for a test across midnight.

`docs/review-checklist.md` gets a line under "Tests": "A time span is tested across midnight and across the change to summer time." The other lines stay.

Done when the line stands in `main`.

---

# CR-52: A room can be booked for up to 12 hours

*In the fields of the tracker:* Approved; P3; release 1.5.0; asked for by Maria Ivanova, office manager, on 5 January 2027; Ivan Petrov makes it

## Problem

The night shift works from 23:00 to 07:30, which is 510 minutes. The service takes 480 at most, so the shift makes two bookings each night. 5 times since November somebody else had taken the last half hour.

## Changes

| Item | Now | Then |
|---|---|---|
| requirement F-1, software requirements 1.3 | 15 to 480 minutes | 15 to 720 minutes |
| `SlotValidator` with its tests, as in release 1.4.1 | refuses more than 480 | refuses more than 720 |
| user guide 1.4, "Book a room" | "up to 8 hours" | "up to 12 hours" |

The shortest booking and the bookings already stored stay as they are. The calendar shows bookings of any length, so its team has nothing to do.
The new F-1 meets the stakeholder requirement S-4, "each shift can book a room for its whole length", for the night shift too.

## Checks

On staging, 23:00 to 07:30 is booked in one step and shown on both days; 720 minutes are booked, 721 refused.

## Evaluation

Ivan Petrov, 8 January:

- Effort: a day; #221, much like it, took as long.
- Risk: somebody keeps a room all day. In December 3 of 2,100 bookings used the full 8 hours, those of the shift aside, so it will be rare.
- If nothing changes, the shift goes on with two bookings and loses the room now and then.
- Another way, longer bookings for the night shift alone, takes 4 days, as the service knows no groups.

Recommended: as asked for.

## Decision

Approved by Maria Sokolova, product owner, on 11 January for release 1.5.0. Maria Ivanova was told the same day.
````
