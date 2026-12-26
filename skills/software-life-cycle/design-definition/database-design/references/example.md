# Typical database design

The example below is the design of the database of a small web service that books rooms, kept beside its migrations.
Follow its form: what the data means, then what the schema does not show, then the decisions.
Leave out an element whose condition does not hold.
Replace the content with that of the database at hand.

````markdown
# Database design DBD-1: Room booking service

| | |
|---|---|
| Version, state | 1.4.0, baselined on 2026-12-01 |
| Schema | the migrations in `booking-api/db/`, up to `0009_booking_end_index`; types and keys are read there |
| Database system | PostgreSQL 16, relational, with the extension `btree_gist` |

## What is kept

```mermaid
erDiagram
    room ||--o{ booking : "is booked by"
    booking_rule {
        int min_minutes
        int max_minutes
    }
```

| Table | A row is | Owner |
|---|---|---|
| `room` | a room of the building; closed for a time or for good: `bookable` is false | SI-3 Administration |
| `booking` | a confirmed booking of a room by an employee, with the name and the department as they were that day | SI-2 Reservation API |
| `booking_rule` | the shortest and the longest booking allowed; the table has exactly a single row | SI-3 Administration |

A rejected booking leaves no row. Times are in UTC. A booking ends just before `end_at`, so the next may start at that minute.

## Rules

| Rule | Kept by | When broken |
|---|---|---|
| bookings of a room do not overlap | the exclusion constraint `booking_no_overlap` | SQLSTATE `23P01`; SI-2 answers `OVERLAP` |
| a booking ends after it starts | the check `booking_slot` | `23514`; a defect of SI-2, which has checked it before |
| a booking has a room | the foreign key; a room with bookings cannot be deleted | `23503` |
| `booking_rule` has a single row | its key, which admits a single value | `23505` |
| the length lies within `booking_rule` | SI-2 | the database stores it all the same |
| a closed room is not booked | SI-2, in the statement that stores the booking | no row is stored |

## Who reaches it

Maria Sokolova decides on a change of a table; those who keep its owner tell the others.

| Account | For | May |
|---|---|---|
| `booking_api` | SI-2, see SDD-2 | read, insert and delete in `booking`; read `room` and `booking_rule` |
| `admin` | SI-3, see its description | read and change `room` and `booking_rule`; read `booking` for the cost report |
| `calendar` | SI-4, see its description | read `booking` |
| `migration` | the pipeline | change the schema; no program runs with it |

All over TLS. No person has an account that changes data; the IT department can open one for a repair. The uid, the name and the department are personal data: only the accounts above read them.

## Speed and size

| Query or rule | Served by |
|---|---|
| the bookings of a room on a day, asked as an overlap of ranges; no overlap | the index of `booking_no_overlap` |
| the bookings past their time, each night | `booking_end` on `end_at` |

A call has 1 second for 95 % of the requests (F-3), and SI-2 gives up a statement after 2 seconds.

About 2,000 bookings a day, 1.5 million rows and 500 MB after 2 years. It then stays at that, since as many are deleted as come in.

The cost report of SI-3 reads the whole table, in about 2 seconds, once a month.

## Retention, backup, errors

- A booking is deleted by SI-2 more than 2 years after its end. With it go the uid, the name and the department: no other table holds personal data. The backups hold them up to 30 days longer.
- No confirmed booking may be lost (H-2). A commit waits until the second server has it too. **If SI-2 gives up that wait, the database keeps the booking and only warns:** SI-2 takes the warning for a failure and confirms nothing.
- The second server copies a wrong deletion too. For that the IT department keeps a backup of each night and the write-ahead log since, for 30 days: the database can be brought back to the moment before the deletion. How stands in the operation guide of the service.
- Connection lost, or no answer in 2 seconds: SI-2 confirms nothing. The booking may be stored all the same, so the employee looks at the day of the room before trying again.
- The second server down: every change waits, and SI-2 confirms nothing until it is back.
- Disk full: changes fail. Where it is the disk of the write-ahead log, the server can stop.

## How the schema is made and changed

The migrations run on an empty database make it whole; `0006` puts in the rule of 15 to 480 minutes. The rooms are entered through SI-3.

Each change is a migration of its own, tried on a copy of the production data. The former release still works with the changed schema, so a column is removed only a release after the last program stopped reading it. An update stops the service for 5 minutes at most (P-2).

A migration runs as a whole or not at all. One that proves wrong later is followed by another that corrects it; where data was lost, the database is brought back to the moment before the migration, with the service still stopped.

## Decisions

| Decision | Why |
|---|---|
| the database rejects overlaps, not the program | two instances can store at the same moment (DR-7) |
| name and department are copied into the booking | the cost goes to the department of that day, and the directory may be out of reach |
| random ids | an id in a link tells nothing about how many bookings there are |

**Costly to change later:** the ids, which the calendars of the employees hold.

## Requirements met

| Requirement | By |
|---|---|
| F-2 no overlapping booking | `booking_no_overlap` |
| B-1 charge the department | `department` in `booking` |
| D-1, L-1 keep and delete after 2 years | Retention |
| H-2 restore every confirmed booking | the second server; the backups with the write-ahead log |
| F-3 answer within 1 second | Speed and size |
| S-1 names for employees only | Who reaches it |
| P-2 update without loss | How the schema is made and changed |
| Q-2 change a rule without a release | `booking_rule` |

## History

| Migration | Release | Change |
|---|---|---|
| `0001` | 1.0.0 | `room`, `booking` |
| `0006` | 1.2.0 | `booking_rule`; before, the bounds were settings of SI-2 |
| `0009` | 1.4.0 | the index `booking_end`: the nightly deletion had read the whole table |
````
