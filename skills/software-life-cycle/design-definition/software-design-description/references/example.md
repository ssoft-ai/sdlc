# Typical software design description

Follow the form of the example below, and replace the content with that of the software at hand.

````markdown
# Design of Reservations

Part of the room booking service. Version 2.1, baselined on 1 December 2026.
Built to the requirements 1.3 and the architecture 1.2, to run in containers (C-1).

It books rooms and lists the bookings for the web client: 300 users at once, 50 calls a second.

## Decisions

- **The database rejects an overlap, in the statement that stores the booking.** Two instances may store at once. It ties us to a database that can do this.
- **No session is kept in memory; the signed cookie says who calls.** Any instance serves any call, so that an update stops nobody. A cookie stays good for 8 hours, even after a dismissal.
- **Each instance keeps the booking rule for a minute.** This saves queries; a new rule holds a minute late.

## Units

| Unit | Answers alone for | Calls | Meets |
|---|---|---|---|
| `Handler` | reading the request, and the answer | `Sessions`, `SlotValidator`, `Store` | S-1 |
| `Sessions` | whether a cookie is genuine and valid | nobody | S-1, H-1 |
| `SlotValidator` | whether a time may be booked | the database | F-1 |
| `Store` | storing bookings in open rooms, and listing them | the database | F-2, F-4, H-2, Q-1, Q-2 |
| `Retention` | deleting old bookings, nightly at 02:00 UTC | the database | S-2 |

A booking runs through `Sessions`, `SlotValidator` and `Store` in this order. Of these only `Store` writes.

## Calls

The first two need the cookie; `api.md` holds their format.

| Call | Takes | Gives |
|---|---|---|
| `POST /bookings` | room, start, end | the number of the booking, once it is committed; 409 when sent a second time |
| `GET /bookings` | room, day in UTC | the bookings that touch the day, by their start |
| to the database | a statement | its result within 2 seconds, connecting included; a booking needs two at most, and Q-2 allows 5 seconds |

## Data

`schema.sql` holds the tables. In a booking:

- `start_at`, `end_at`: UTC, whole minutes. The end is free for the next.
- `employee`, `name`, `department`: from the cookie, not the request. `Retention` deletes the booking once its end is two years past.

The rule sets the bounds, now 15 and 480 minutes, both included. `SlotValidator` holds it within F-1.

## When something fails

| What | The client gets | Afterwards |
|---|---|---|
| no valid cookie | 401 | the employee signs in |
| the request cannot be read, breaks the rule or names no open room | 400 with the reason | nothing is stored |
| the room is taken | 409 | nothing is stored |
| the database does not answer in time | 503 | it may be stored all the same: the client reads the day before a second try |
| `Retention` stops halfway | | the next night takes the rest |
````
