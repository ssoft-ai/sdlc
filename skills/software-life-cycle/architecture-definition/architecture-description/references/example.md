# Typical architecture description

The example below is the description of the architecture of a small web service by which the employees of a company book rooms, kept beside its code.
Follow its form: the whole with its surroundings, the parts, how they work together, then the reasons.
Leave out an element whose condition does not hold.
Replace the content with that of the system at hand.

````markdown
# Architecture: Room booking service

Version 1.2, baselined on 2026-12-01 with release 1.4.0. New since 1.1: the calendar feed SI-4.
Written by Ivan Petrov; agreed by Maria Sokolova and the IT department on 2026-11-30.

## What it is for, and what lies around it

Employees find a free room and book it. The service knows who they are from the company directory and keeps the bookings itself.

```mermaid
flowchart LR
    E[Employee] -->|books, in the browser| S(Room booking service)
    O[Office manager] -->|rooms, booking rule| S
    S -->|who is it, which department| D[Company directory]
    K[Calendar program] -->|reads the bookings| S
```

Not part of it: the directory, the calendar programs, the doors of the rooms.

## What shapes it

- Two people must never hold the same room at the same time (F-2 of the specification 1.3).
- An outage of the directory must not stop who is already at work (H-1).
- The rules of booking change each year, and no release should be needed (Q-2).
- The company runs containers on its own platform, nothing else (C-1).
- The directory is the only list of employees (AD-1).

## Who asks what

| Who | Asks | Answer | Shown in |
|---|---|---|---|
| employees | is my booking safe once confirmed | yes, it is confirmed only once stored | A booking, step by step; When something fails |
| office manager | can I change a rule without a release | yes, the rules are data | The parts; Principles |
| developers | where does my change belong | in the part that answers for it; each kind of data has a single part that changes it | The parts; Principles |
| IT department | what do I run, and what if the directory is down | containers and a database; who is signed in goes on | Where it runs; When something fails |

In the pictures a box is a part built and tested apart, and an arrow goes from the one that asks to the one that answers. Boxes and arrows are enough here: every reader knows them.

## The parts

```mermaid
flowchart LR
    SI1[SI-1 Web client] --> SI2[SI-2 Reservation API]
    SI1 --> SI3[SI-3 Administration]
    SI1 --> SI5[SI-5 Sign-in]
    SI5 --> D[Company directory]
    SI2 --> DB[(Database)]
    SI3 --> DB
    SI4[SI-4 Calendar feed] --> DB
```

| Part | Answers for | Leaves to others |
|---|---|---|
| SI-1 Web client | the pages, for desktop and mobile browsers | every decision whether a booking is allowed |
| SI-2 Reservation API | bookings: the only part that stores and deletes them | who the employee is: SI-5 |
| SI-3 Administration | the rooms, the booking rule, the cost report | bookings: it only reads them |
| SI-4 Calendar feed | the bookings as a calendar file, with room and time and no names | everything else |
| SI-5 Sign-in | who the employee is; the only part that talks to the directory | what the employee may book |
| Database | keeps the data; rejects overlapping bookings | the length of a booking: SI-2 |

SI-2, on which every booking depends, is divided further: C1 Web API receives the calls, C2 Booking core holds the rules, C3 Storage reaches the database. C1 uses C2 and C3, C2 uses C3, nothing the other way. The other parts are small enough for their own design.

The parts share the database, so a change of a table concerns every part that reads it; who reads what stands in the database design DBD-1. The calls are described in the design of each part.

## A booking, step by step

1. SI-5 asks the directory once, at sign-in, and gives the browser a signed cookie with the name and the department.
2. SI-1 sends the booking to SI-2 with the cookie.
3. SI-2 checks the cookie and the rule and stores the booking. The database rejects an overlap in that same statement.
4. Only then does the employee see "booked".

## When something fails

| Fails | What still works | How it comes back |
|---|---|---|
| the directory | who is signed in goes on booking; no new sign-in | by itself |
| an instance of a part | everything: any instance answers any call | the platform starts another |
| the database | nothing is confirmed | with every booking confirmed before (H-2) |

## Where it runs

On the container platform of the company, each part in two instances, the database in a primary and a second server run by the IT department. The keys and passwords come from the secret store of the platform.

## Principles

- Each kind of data is changed by a single part. Others may read it.
- No part keeps a session in its memory.
- What the office manager may change is data, not code.
- A part never calls another to answer a call. If that is needed one day, this page is thought over first.

## How the requirements are met

| Requirement | Parts | How |
|---|---|---|
| F-1 book a free room | SI-2 | checks the rule and stores |
| F-2 no overlap | SI-2, database | rejected by the database |
| F-3 answer in 1 second | SI-2, and each other part for its own calls | no call to the directory or to another part |
| F-4, E-1, E-2 browsers, steps, accessibility | SI-1 | |
| B-1 charge the department | SI-2 stores it, SI-3 reports it | |
| D-1, L-1 keep 2 years, then delete | SI-2 | a job each night |
| H-1 directory out of reach | SI-2 goes on, SI-5 refuses new sign-ins | the signed cookie |
| H-2 no confirmed booking lost | SI-2, database | confirmed only once stored |
| I-1 directory | SI-5 | |
| I-2 calendars | SI-4 | |
| O-1 rooms, Q-2 rule without a release | SI-3 changes, SI-2 follows | both stand in the database |
| Q-1 available | all | two instances, no session in memory |
| S-1 names only for employees | SI-2, SI-3 check the cookie; SI-4 gives no names | |
| C-1, P-1, P-2 platform, delivery, update | the container image and its deployment | |

The help and the guide (U-1, U-2) are no part of the software. AC-1 is met by the trial use.

## Decisions

| Decision | Why | Rejected |
|---|---|---|
| overlaps are rejected by the database (DR-7) | two instances can store at the same moment | a lock in SI-2: lost with the instance |
| the parts share a database | five small parts, a single team; the cost report needs all bookings | a database for each part: copies to keep alike |

## What the evaluation found

Tried on 2026-11-27 with 300 users at once and with the directory switched off: F-3 and H-1 hold. One risk stays: a slow cost report of SI-3 slows the bookings, as both use the same database. It runs at night until both have been measured together.
````
