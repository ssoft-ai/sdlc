# Typical recovery plan

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# If the data centre North is gone

For anything smaller take the runbook. In force since 17 February 2027. Printed, with the hotels' numbers, at support and with the three below at home.

## What hotels can count on

| | Without it | Back within | Lost at most |
|---|---|---|---|
| booking | they book by telephone; after a week nobody knows who arrives | 4 hours | 24 ½ hours |

## When, and who

The alarm `booking-outside` has lasted 45 minutes, and the platform names no end within the 4 hours.

| | | Not reached in 10 minutes |
|---|---|---|
| gets the alarm, decides, calls the platform, 555-0160 | Olga Smirnova, 555-0111 | Elena Volkova, 555-0118 |
| types the commands | Petr Ivanov, 555-0117 | Elena Volkova |
| tells the hotels | support, 555-0140 | Olga Smirnova |

## Steps

With it at home: a notebook with `platform` and `backup`, and the key card for South.

| | What | It worked when; if not | Minutes |
|---|---|---|---|
| 1 | Olga has the platform open South, with an empty database, and keep North shut | `platform --site south status` says `ready`, and they confirm North; if South is gone, hotels stay on paper | 40 |
| 2 | Support calls the hotels: work by the arrivals mailed at 22:00 and on paper | each is reached; if not, again hourly | beside 1 to 5 |
| 3 | `backup list booking-production --store remote`, then `backup restore <night> --store remote --site south` | both print the same number; if not, take the night before: a day more is lost, and support says so | 25 |
| 4 | `platform --site south deploy booking --version <printed in 3>` | `/health` says `ok`; if not, 555-0160 | 10 |
| 5 | **Gives up the bookings since the copy; Olga says yes.** `platform dns booking.example south` | a test booking from a telephone goes through; if not, 555-0160 | 65 |
| 6 | Support says it is back; the hotels enter what is only on paper or their list | their next 7 days agree | next day |
| 7 | When North runs, Petr reads the bookings given up out of it | the hotels have them; if not, they stay lost | |
| 8 | On a Tuesday at 04:00 he closes the pages, copies South, and moves back by the runbook | both hold the same number; if not, South goes on | 120 |

## So that it works

- Each night at 03:00, in South too, a copy goes to the remote store, where none of us can delete it. Missing at 03:30: it is begun again.
- In February and August steps 1, 3 and 4 are tried with North cut off, next by Elena alone.

Tried on 16 February in 75 minutes, every booking restored. Never tried: the others.
````
