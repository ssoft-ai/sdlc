# Typical software requirements specification

Follow the form of the example below, and replace the content with that of the software at hand.

````markdown
# Room booking: what the service has to do

Version 1.3, baselined on 2 November 2026. It covers the whole service. The tracker links each requirement to the design and the tests; "StR" are the stakeholder requirements.

The employees book meeting rooms with it, and the office manager keeps the rooms. What decides is that no two groups stand before the same door (F-2) and that a room is booked in passing (E-1). It opens no doors.

Without a "must" it is not put into use; a "should" may follow later.

## Booking a room

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| F-1 | An employee books a free room for 15 to 480 minutes, not for less or more | must | StR-2 | test with 14, 15, 480 and 481 minutes |
| F-2 | When two book a room for times that overlap, only the first gets it | must | StR-2 | test with 50 bookings at once |
| F-4 | An employee sees which rooms are free at a time | must | StR-2 | test |
| F-5 | An employee cancels a booking of their own | must | StR-2 | test |
| E-1 | An employee who has never used it books a room within a minute, without help | must | StR-3 | trial: 4 of 5 manage it |

## Keeping rooms and data

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| O-1 | When the office manager closes a room, whoever has booked it gets a mail within 5 minutes | must | StR-9 | test |
| O-2 | When the office manager adds a room, it can be booked at once | must | StR-9 | test |
| S-1 | Only somebody signed in sees who has booked a room | must | StR-7 | test |
| S-2 | The name is deleted from a booking 2 years after it | must | StR-7 | test |

## Speed, failures, platform

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| Q-1 | With 300 users at once for an hour, 95 of 100 pages stand in the browser within a second | should | StR-6 | test under load |
| Q-2 | Under that load every page stands there within 5 seconds | should | StR-6 | the same |
| H-1 | While the directory does not answer, whoever is signed in goes on booking | must | StR-6 | test, directory cut off |
| H-2 | After a failure no confirmed booking is missing | must | StR-2 | test: stopped while 50 book |
| C-1 | It runs on the container platform of the company | must | StR-11 | inspection |

## Other systems

The company directory leads. At each sign-in the service reads name and department from it, by "Directory interface 4.2", and writes nothing back.

## What it rests on

Every employee stands in the directory. If guests from other companies are to book, the service needs accounts of its own.
````
