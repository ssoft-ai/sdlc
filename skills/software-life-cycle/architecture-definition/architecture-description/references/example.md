# Typical architecture description

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# Architecture of the room booking service

Version 1.2, baselined on 1 December 2026 with release 1.4.0.

## What it is for

The employees of the company find a free room and book it. The office manager keeps the rooms and the rule of who may book how long.

```mermaid
flowchart LR
    E[Employee] -->|books, in the browser| S(Room booking service)
    O[Office manager] -->|rooms, rule| S
    S -->|who is it| D[Company directory]
    K[Calendar program] -->|reads the bookings| S
```

Every arrow but the one to the directory points at the service: it needs nobody else to take a booking.

## The parts

| Part | Answers alone for | Calls | Runs |
|---|---|---|---|
| Web client | what the employee sees | Reservations, Administration, Sign-in | in the browser |
| Reservations | storing and deleting bookings, and which room is free | the database | on the container platform, twice |
| Administration | the rooms, the rule, the cost report | the database | as Reservations |
| Calendar feed | the bookings as a calendar file, without names | the database | as Reservations |
| Sign-in | who the employee is | the company directory | as Reservations |
| Database | keeping the data, and rejecting bookings that overlap | nobody | on two servers of the IT department |

A change of a table touches every part that calls the database. The calls of each part are described beside its code, in `api.md`.

## A booking, step by step

1. At sign-in, Sign-in asks the directory and gives the browser a signed cookie with the name and the department.
2. The web client sends the booking with the cookie to Reservations.
3. Reservations checks the cookie and the rule, and stores the booking.
4. Only when the database has taken it does the employee see "booked".

## When something fails

| Fails | The users notice | They can do without it | Lost after that | Comes back |
|---|---|---|---|---|
| the directory | nobody new can sign in | for a working day, as long as a cookie holds | booking altogether | by itself |
| an instance of a part | nothing | until the other fails too | that part | the platform starts another |
| the database | nothing can be booked or seen | not at all | no booking already confirmed | the second server takes over in a minute |

## Reasons

The system must keep to two things nobody here chose: the company runs only containers on its own platform, and its directory is the only list of employees.

- **The database rejects overlaps.** Two instances may store at the same moment. Rejected: a lock in Reservations, which is lost with the instance. Open again if the database is changed for one that cannot do it.
- **The parts share a database.** A single team keeps them, and the cost report needs all bookings. Rejected: a database for each part, whose copies have to be kept alike. Open again when a second team takes over a part.
- **The rule is data, not code.** It changes each year, and the office manager does not wait for a release; only the limits of F-1 stand in the code. Rejected: all of it there. Open again if the rule needs more than values can say.

## Not settled

A long cost report slows the bookings, as both use the same database. It runs at night until both have been measured together.
````
