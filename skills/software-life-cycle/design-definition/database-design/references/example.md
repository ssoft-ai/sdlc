# Typical database design

Follow the form of the example below, and replace the content with that of the database at hand.

````markdown
# Database of the room booking service

Version 1.4.0, baselined on 1 December 2026. PostgreSQL 16 with `btree_gist`; the migrations in `db/`, up to `0009`, show the types.

## What is kept

| Table | A row is | Written by |
|---|---|---|
| `room` | a room; a closed one has `bookable` false | administration |
| `booking` | a `room` taken by an employee from `start_at` until before `end_at`, moments in UTC; name and department as on that day | booking program |
| `booking_rule` | the shortest and longest booking allowed, within F-1; a single row | administration |

## Rules

| | Kept by | When broken |
|---|---|---|
| bookings of a room do not overlap (F-2) | constraint `booking_no_overlap` | `23P01`; the program answers "taken" |
| a booking ends after it starts | constraint `booking_slot` | `23514`, a fault of the program |
| a room with bookings is not deleted | foreign key | `23503`; close it instead |
| the length lies within `booking_rule`; a closed room is not booked | booking program | the database stores it all the same |

## Access and load

| Program | May | Main queries |
|---|---|---|
| booking program | read all; add and delete bookings | a room on a day, asked as an overlap, within a second (F-4, Q-1): index of `booking_no_overlap`; each night the bookings past their time: `booking_end` |
| administration | change rooms and the rule; read bookings | the cost report, once a month: the whole table, 2 seconds |
| migrations | change the schema | |

2,000 bookings a day make 1.5 million rows in two years, and stay so.

## Keeping and failures

- A booking is deleted two years after its end, and with it the only personal data. The backups hold it 30 days longer.
- No confirmed booking may be lost (H-2): the program confirms once the second server has it too. Against a wrong deletion: 30 nightly backups with the log since.
- No answer in 2 seconds, or a warning that the second server has not answered: the program confirms nothing. The booking may be stored all the same, so the employee looks at the day before trying again.

## Changing it

Maria Sokolova decides. The migrations make an empty database whole; `0006` enters 15 to 480 minutes. Each is tried on a copy of real data, and applied whole or not at all. The former release has to run with it, so a column goes only a release after the last program stopped using it.

## Decisions

| | Why |
|---|---|
| the database rejects overlaps | two instances can store at the same moment |
| name and department are copied | the cost goes to the department of that day |
| random ids, **costly to change**: calendars hold them | a link does not tell how many bookings there are |
````
