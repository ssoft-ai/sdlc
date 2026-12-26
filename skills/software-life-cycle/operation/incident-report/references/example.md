# Typical incident report

The example below is the report of a small web service on an outage, kept in the tracker, with the message its customers got.
Follow its form: what happened to whom first, then the course, then why, then what is changed.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# No bookings on 2027-01-27, 14:02 to 14:41

**For 39 minutes no guest could book at any hotel. No booking was lost. It is over; the disk of the database was full.**

| | |
|---|---|
| Identifier, state | #103; issued on 2027-01-29, an action open |
| Severity | critical, set by Petr Ivanov |
| Answered for by | Petr Ivanov, on call; passed on to no one |
| Where | production, Booking API 1.5.1, the database |
| First reported by | the alarm `booking-errors`, 14:07 |
| Written by | Elena Volkova, 2027-01-29, with Petr Ivanov and Olga Smirnova |

## Effect

37 attempts to book failed, by the log of the gateway, at 9 of the 24 hotels. Bookings already made could be seen but not changed.
The month stays within the agreement: 99.9 % of the requests until today, 99.5 % agreed.

## Course

Times in UTC+2, from the log, the alarms and the channel `#booking`.

| Time | |
|---|---|
| 14:02 | the first booking fails with `no space left on device` |
| 14:07 | the alarm `booking-errors` calls Petr Ivanov, on call |
| 14:09 | the hotel Lindenhof calls support |
| 14:15 | both instances restarted, no better |
| 14:24 | the full disk found |
| 14:30 | support tells all hotels |
| 14:38 | dumps older than 7 days deleted, after a look that the backup server has them |
| 14:41 | a test booking goes through, errors below 1 % |

## Why

The job that copies the nightly dump to the backup server stopped deleting the local copy when the server was replaced on 2026-12-29: its new address was missing in the second half of the script. 29 dumps filled the disk.

No one noticed, since nothing watched the disk. The runbook had no step for a full disk, which took 17 minutes to find.

Deleting the dumps was a way around; #101 is the remedy.

## What we change

| Action | Who | By | State |
|---|---|---|---|
| the job deletes the copy again, and fails aloud if it cannot (#101) | Petr Ivanov | 2027-01-28 | done |
| an alarm at 80 % of the disk (#102) | Petr Ivanov | 2027-01-29 | done |
| "The disk fills up" in the runbook | Elena Volkova | 2027-02-01 | open |

For others: after a server gets a new address, a job can fail halfway without a sign. It stands in "What we have learned" since 2027-01-29.

## Told

The hotels at 14:30 and 14:50, by mail:

> Since 14:02 guests cannot book on your pages. Bookings already made are safe. Please take new ones by phone. We write again by 15:00.

> Booking works again since 14:41. No booking was lost. The disk of our database was full; we are adding an alarm for it.
````
