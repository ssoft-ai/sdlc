# Form of a software requirements specification

Use these parts and no others, and leave out a part or a column that would stay empty.
Where only some requirements are asked for, give their rows alone.

| Part | Holds |
|---|---|
| Title and line | the software covered, and the system it belongs to where that is larger; version and state; where the links to design and tests are kept |
| Opening, a few lines | who uses it for what; where settled, which requirements decide whether it is good enough, and what it will not do |
| Requirements, tables by what people do with it and what it runs on | for each: its identifier; what happens, when, how well; its priority, where settled; a mark where it is assumed; how it is shown met, where a plain test does not show it. Failures, data, security, speed, platform, delivery and upkeep are rows too |
| Other systems | for each: which side leads, what is exchanged, where that is described |
| What it rests on | each assumption, and what changes where it does not hold |

## Typical example

Follow the form of the example below, and replace the content with that of the software at hand.

````markdown
# Room booking: what the service has to do

Version 1.3, draft of 2 November 2026. It covers the whole service. The tracker links each requirement to the design and the tests.

The employees book meeting rooms with it, and the office manager keeps the rooms. What decides is that no two groups stand before the same door (F-2) and that a room is booked in passing (E-1). It opens no doors.

The office asked for it; what the authors assumed is marked "assumed" and waits for the word of the office manager. Without a "must" it is not put into use; a "should" may follow later. Where no other way is named, a test shows a requirement met.

## Booking a room

| | Requirement | | Shown by |
|---|---|---|---|
| F-1 | An employee books a free room for 15 to 480 minutes, not for less or more (the limits assumed) | must | test with 14, 15, 480 and 481 minutes |
| F-2 | When two book a room for times that overlap, only the first gets it | must | test with 50 bookings at once |
| F-4 | An employee sees which rooms are free at a time | must | |
| F-5 | An employee cancels a booking of their own | must | |
| E-1 | An employee who has never used it books a room within a minute, without help | must | trial: 4 of 5 manage it |

## Keeping rooms and data

| | Requirement | | Shown by |
|---|---|---|---|
| O-1 | When the office manager closes a room, whoever has booked it gets a mail within 5 minutes | must | |
| O-2 | When the office manager adds a room, it can be booked at once | must | |
| S-1 | Only somebody signed in sees who has booked a room | must | |
| S-2 | The name is deleted from a booking 2 years after it (assumed) | must | |

## Speed, failures, platform

| | Requirement | | Shown by |
|---|---|---|---|
| Q-1 | With 300 users at once for an hour, 95 of 100 pages stand in the browser within a second | should | test under load |
| Q-2 | Under that load every page stands there within 5 seconds | should | the same |
| H-1 | While the directory does not answer, whoever is signed in goes on booking | must | test, directory cut off |
| H-2 | After a failure no confirmed booking is missing | must | test: stopped while 50 book |
| C-1 | It runs on the container platform of the company | must | inspection |

## Other systems

The company directory leads. At each sign-in the service reads name and department from it, by "Directory interface 4.2", and writes nothing back.

## What it rests on

Every employee stands in the directory. If guests from other companies are to book, the service needs accounts of its own.
````
