# Example of a project plan

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A plan of a feature of a few days, kept in its issue:

````markdown
# Let a guest move a booking (#71)

For release 1.5.0, whose content closes on 2026-12-14. Asked for by Olga Smirnova on 2026-12-03, so that a guest need not cancel and book again.

Done when a guest can move a booking to a free slot, and neither loses it nor holds two (BR-14, BR-15).
Not in it: the price of a moved booking, which is #74.

| Task | Who | Days | Waits for | By |
|---|---|---|---|---|
| Lock the old and the new slot together, with tests of parallel moves | Petr Ivanov | 2, a guess: new to us | | 2026-12-08 |
| Agree the field `movedFrom` with the calendar team | Petr Ivanov | 0.5 | | 2026-12-08 |
| Describe `PATCH /bookings/{id}` in `docs/api.md` | Petr Ivanov | 0.5 | the field agreed | 2026-12-09 |
| `PATCH /bookings/{id}` | Petr Ivanov | 0.5 | the lock, the description | 2026-12-10 |
| Migration `0012_moved_from`, tried on a copy of the production data | Petr Ivanov | 0.5 | the field agreed | 2026-12-11 |
| Page "Move a booking" | Elena Volkova | 1.5 | the description | 2026-12-11 |
| Review of the request and the migration | Elena Volkova | 0.5 | both | 2026-12-14 |
| Review of the page | Petr Ivanov | 0.5 | the page | 2026-12-14 |

If the lock is not done by 2026-12-08, Petr Ivanov says so in this issue, and Olga Smirnova decides whether 1.5.0 goes without it.
````

A plan of a larger project, a new main version:

````markdown
# Plan of the Booking API 2.0

Version 2, 2027-01-11, kept by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-01-11.
Change from version 1 of 2026-12-17: the calendar team needs until 2027-01-25, not 2027-01-20; the release moves from 2027-01-26 to 2027-02-02.

## Goals

- A list of any length is answered within a second. Today a hotel with 40,000 bookings waits up to 20.
- No client of 2.0 signs in with a password.
- The time of a booking is right in every hotel, whatever its time zone.

In it: lists in parts, the end of `POST /login`, dates with the offset of the hotel, and the way from 1.5 to 2.0.
Not in it: payments by ExamplePay, which have their own plan.

## Results

| Result | For | Accepted when |
|---|---|---|
| Booking API 2.0.0 on the shared service | the 24 hotels | the release criteria of its release plan are met |
| The upgrade for hotels with their own server, with its guide | their administrators | a copy of real data upgraded by the guide alone |

## We rely on

- The hotels' own programs use access keys by 2027-01-18. If one does not, it stays on 1.5, which is supported until 2027-06-30.
- No rollout before 2027-01-11, the end of the high season.

## Tasks

| | Task and result | Who | Days | Waits for | By |
|---|---|---|---|---|---|
| 1 | Lists in parts, with the field `next` | Petr Ivanov | 3 | | 2026-12-23 |
| 2 | Dates with the offset, the bookings converted by a migration | Petr Ivanov | 4 | | 2027-01-08 |
| 3 | The upgrade tried on a copy of the production data | Elena Volkova | 1 | 2 | 2027-01-13 |
| 4 | The guide: long lists, the way from 1.5 | Elena Volkova | 2 | 1, 3 | 2027-01-22 |
| 5 | Every hotel with its own program asked and helped to use access keys | Elena Volkova | 3 | | 2027-01-18 |
| 6 | `POST /login` removed | Petr Ivanov | 1 | 5 | 2027-01-21 |
| 7 | The calendar for 2.0 ready on staging; in production it moves by 2027-04-30 | Jana Kovac, calendar team | 2 | 1 and 2 on staging | 2027-01-25 |
| 8 | The candidate tested on staging with the calendar, and a copy of real data upgraded by the guide alone | Elena Volkova | 2 | 4, 6, 7 | 2027-01-28 |
| 9 | 2.0.0 released by its release plan | Petr Ivanov | 1 | 8, the approval | 2027-02-02 |

The days are the estimates of those who do the work. Those of task 1 come from the lists of the rooms in 1.4; those of task 2 are a guess, since we have not converted the bookings before.
Petr Ivanov works on the payments from 2027-01-12 to 2027-01-20, so nothing here is planned for them then.
A delay of task 7 or 8 beyond the two working days kept free, 2027-01-29 and 2027-02-01, moves the release.

## How we work

Each change is reviewed, merged and tried on staging. When tasks 1 to 7 are done, the candidate is tested. When it has passed, Olga Smirnova approves the release.

## Who decides

Olga Smirnova decides on the goals, the dates and the release. Petr Ivanov decides on the design, Elena Volkova on the texts for the hotels.
Jana Kovac agreed to task 7 on 2027-01-11.

## Costs

`staging-15`, on which 1.5 stays while we support it: 18 EUR a month until 2027-06-30, from the budget of the service. Approved with this plan.

## Risks

| What can happen | So |
|---|---|
| The conversion takes too long for a hotel with many bookings | task 3 measures it on the largest one |
| A hotel hears of the end of the passwords too late | task 5 asks each by telephone; the log shows who still uses `POST /login` |

## How we keep to it

Each Monday Petr Ivanov brings the state of the tasks in the tracker up to date, and Olga Smirnova looks at it.
Where a task is two days late or the release is in danger, Olga Smirnova decides the same day what gives way. The dates planned stay in this table until then.
Any other change is asked for in an issue. The hotels hear of a new release date by mail from Elena Volkova.

Quality: "How we assure the quality of the Booking API". How each requirement is shown to be met, those on signing in included: the verification plan. Changes and releases: the configuration management plan. Names and the form of the code: the rules for contributors.

## Afterwards

Olga Smirnova closes the plan on 2027-03-01: she compares the goals with the figures of February, and we write down what we would plan otherwise.
Correcting 1.5 passes to the maintenance, by "Supported versions of the Booking API".
````
