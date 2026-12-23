# Example of a recovery plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A plan of a small service that runs on a platform of another team:

````markdown
# If the Booking API is gone

Version 2, 2027-02-17, by the decision of Olga Smirnova. Change from version 1: the size in step 2 corrected after we tried it on 2027-02-16.

**Printed copies:** in the red folder at the desk of support, and at home with Olga Smirnova, Petr Ivanov and Elena Volkova. The file: `files/runbooks/gone.md`, on another server than the service. The agreement with the hotels and that with the platform lie with the copy in the red folder and beside the file.

For the case that the data centre North, the platform in it or our database is lost. For anything smaller take the runbook.

## What the hotels can count on

| | Back within | Lost at most |
|---|---|---|
| guests see and make bookings | 4 hours | the bookings since the last backup, at most a day |
| the calendar | a day | nothing, it is filled anew from the bookings |

Agreed with the hotels on 2027-02-10. Every guest and every hotel has to reach the service. It is back when a guest can open the page, book and get the mail.
After an hour the hotels take bookings by telephone. After a week they no longer know who arrives. So the bookings come first, the calendar last.

## When

The booking pages do not answer, and the team of the platform says that North or the database will not be back within 2 hours, or cannot say.
Olga Smirnova decides, since bookings are lost. Not reached within 15 minutes: Elena Volkova decides.

## Who

| | | Stand-in |
|---|---|---|
| decides, talks to the platform | Olga Smirnova, 555-0111 | Elena Volkova, 555-0119 |
| brings the service back | Petr Ivanov, 555-0117 | Elena Volkova, 555-0119, with this page |
| tells the hotels | support, with the list of telephone numbers in the red folder | Olga Smirnova |

The platform, day and night: 555-0160. The calendar team: 555-0133.

## The hotels meanwhile

Each hotel gets the arrivals of the next 7 days by mail every evening at 22:00. It works by that list and writes new bookings on paper.
Support tells them at once, then every hour until the service is back, and that it is back, by telephone and from the mail address of the company, not from ours, which runs in North.

## Steps

You need: a computer with internet, the key card for the platform South (Olga Smirnova, Petr Ivanov and Elena Volkova have one), and this page.

| | Step | It worked when | Takes |
|---|---|---|---|
| 1 | Ask the platform to open our space in South, 555-0160 | `platform --site south status booking` answers `ready` | 30 min |
| 2 | Create the database: `platform --site south db create booking --size 60` | it is listed as `running` | 10 min |
| 3 | `backup list booking --from remote`, take the newest, then `backup restore booking --from <date> --site south` | the number of bookings printed is that of the list | 25 min |
| 4 | Start the service, and beside it 1.5 for the calendar and the hotels still on it: `platform --site south deploy booking --version 2.0.0 --instances 2`, then the same with `--version 1.5.1 --instances 1` | `/health` and `/v1.5/health` answer `ok` at the address it prints | 10 min |
| 5 | **From here on the bookings since the backup are given up. Olga Smirnova says yes.** Point the site to South: `platform dns booking.example south` | the booking page opens on a telephone outside our network | up to 60 min |
| 6 | Make a test booking and cancel it | both mails arrive | 5 min |
| 7 | Ask the calendar team to read everything anew | today's bookings are in the calendar | next day |

Step 3 fails: take the backup of the night before. The remote store does not answer: the company's IT, 555-0170, has a copy on tape, a day old at most, 3 hours to fetch.
Both miss what the hotels can count on. Support tells them so.
South is not there either: we cannot bring the service back ourselves. The hotels go on by paper, and Olga Smirnova speaks with the platform about a date.

## Backups

Each night at 03:00, on the backup server in North and, since 2027-02-01, in the remote store of the company in another town. Kept for 30 days.

## Afterwards

1. The hotels enter the bookings from paper and compare the day with their list. Elena Volkova helps with doubled ones.
2. Petr Ivanov compares the bookings with those in North, if they can be read again, and gives the hotels what is missing.
3. While we run in South, Petr Ivanov backs the database up to the remote store each night.
   We go back to North on a Tuesday from 04:00: the booking pages are closed, the database is backed up in South and restored in North, and the site is pointed back.
4. Elena Volkova writes the incident report.

## So that it works

| | Who | When |
|---|---|---|
| the copy in the remote store is there and has the right size | alarm `booking-remote` | each night |
| this plan tried up to step 4, in South with a copy | Petr Ivanov, the next time Elena Volkova alone | twice a year |
| the numbers and the printed copies looked through | Elena Volkova | each quarter |

Last tried: 2027-02-16, by Petr Ivanov, steps 1 to 4 in 1 hour 40 minutes. The size of the database in step 2 was too small, corrected.
Not tried: step 5. The time is what the platform tells us.

The space in South costs 12 EUR a month while it is empty, about 9 EUR a day in use. Whoever decides may spend it.
````
