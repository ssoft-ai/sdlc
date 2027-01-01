# Form of an architecture description

Use these parts, and leave out one its readers have no question for, and a part or a column that would stay empty.
Where only a part is asked for, such as a diagram, form that part alone.
A small system takes a picture and a page.

| Part | Holds |
|---|---|
| Title | the system, and the version of the description with its state |
| What it is for | who uses it for what, and the systems it works with, in a few sentences or a picture |
| The parts, a single table | for each part what it alone answers for, the requirements it carries, whom it calls, with where the call is described, where it runs |
| A use, step by step | the one or two uses that touch most parts |
| When something fails, a single table | for each part and neighbour that can fail: what the users notice, how long they can do without it, what is lost after that, how it comes back |
| Reasons | what the system must keep to, such as a requirement or a platform prescribed; each choice costly to change: why, what was rejected, and what would open it again |
| Not settled | what is known to be weak, open or other than promised |

What a failure does stands in the table of failures alone, and why something is so under the reasons alone; elsewhere it is only named.

## Typical example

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

| Part | Answers alone for | Carries | Calls | Runs |
|---|---|---|---|---|
| Web client | what the employee sees | E-1 | Reservations, Administration, Sign-in | in the browser |
| Reservations | whether a booking may be made or cancelled, by whomever it is asked, and which room is free | F-1 to F-5, S-2 | its tables; Administration for the rule | on the container platform, twice |
| Administration | the rooms, the rule of who may book how long | O-1, O-2 | its tables | as Reservations |
| Cost report | what each department used | O-3 | Reservations, Administration | as Reservations, at night |
| Calendar feed | the bookings as a calendar file, without names | S-1 | Reservations | as Reservations |
| Sign-in | who the employee is | S-1, H-1 | the company directory | as Reservations |
| Database | keeping the data, and rejecting bookings that overlap | F-2, H-2 | nobody | on two servers of the IT department |

Each table is read and written by a single part, so a change of a table stays within it. The calls of each part are described beside its code, in `api.md`.

## A booking, step by step

1. At sign-in, Sign-in asks the directory and gives the browser a signed cookie with the name and the department.
2. The web client sends the booking with the cookie to Reservations.
3. Reservations asks who it is and what the rule allows them, and stores the booking or says why not.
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
- **The parts share a database.** A single team keeps them, and all is restored from a single copy. Rejected: a database for each part, whose copies have to be kept alike. Open again when a second team takes over a part.
- **The rule is data, not code.** It changes each year, and the office manager does not wait for a release; only the limits of F-1 stand in the code. Rejected: all of it there. Open again if the rule needs more than values can say.

## Not settled

A long cost report slows the bookings, as both use the same database. It runs at night until both have been measured together.
````
