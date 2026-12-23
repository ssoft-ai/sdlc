# Typical maintenance strategy

The example below is the strategy of a small web service: what its users see, then what those who maintain it work by.
Follow its form: the versions and what they receive, then the rules of deciding, then the regular work with who does it.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Supported versions of the Booking API

| Version | Receives | Until |
|---|---|---|
| 2.0 | corrections and new functions | the next version with a new first number, and half a year beyond |
| 1.5 | corrections of critical and high problems | 2027-06-30 |
| 1.4 and earlier | nothing | ended with 1.5.1, 2026-12-21 |

We correct a critical vulnerability at once in each supported version, as "How we handle problems" says.
````

````markdown
# How we keep the Booking API up

Version 3, 2027-02-03, by the decision of Olga Smirnova. Change from version 2: 2.0 is out, 1.5 receives corrections only.

## What we change

- **Corrections**: by the severity and the times of "How we handle problems".
- **Into 1.5**: only what is critical or high there. It is made on `main` first and carried back. Olga Smirnova decides on a correction that would change an answer of the API.
- **Improvements**: only in 2.x. Olga Smirnova looks at the wishes once a month.
- We do not correct a version a hotel has changed itself.

Each change goes the way of any other: an issue, a review, the tests, a release by the release plan. It reaches the shared service with the rollout, and hotels on their own server by the changelog and a mail.
What it leaves: for the hotels the release, for us the issue with what was found and done.

## Regular work

| What | When | Who |
|---|---|---|
| outdated and vulnerable packages, told by the nightly run | small updates each Monday; a vulnerability by its severity | Petr Ivanov |
| PostgreSQL | a new main version within a year of its release | Petr Ivanov |
| the key of the calendar | each year in March | Petr Ivanov |
| the backup restored on staging | the first Monday of a month | Petr Ivanov |

Work that interrupts the service is done on a Tuesday from 04:00 to 06:00. The hotels hear of it a week before.

## With what

Staging runs 2.0, `staging-15` runs 1.5 until 1.5 is removed; 18 EUR a month. Petr Ivanov and Elena Volkova have the role `booking-operator`.
Only Petr Ivanov knows the payments. Elena Volkova takes the next change there with them, by 2027-04-30.

## Do we keep up?

Once a quarter Olga Smirnova looks at the corrections made late and at the hours maintenance took, 6 of 40 a week in January.
````
