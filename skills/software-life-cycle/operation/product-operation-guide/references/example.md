# Typical product operation guide

The example below is the runbook of a small web service, kept in its repository with a copy on the company's file server.
Follow its form: how one tells that all is well, then the failures by what is seen, then the regular work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Runbook of the Booking API

For 1.5.x on production, `booking.example`. A copy for the case that the repository cannot be reached: `files/runbooks/booking.md`.

The service runs in two instances behind the gateway and keeps everything in the database `booking`. The calendar reads from the service; the service needs nothing from the calendar.
What the service needs of the place it runs in stands in "Installing the Booking API 1.5"; how a version is put into operation on the platform, in its release plan.
You need the role `booking-operator` on the container platform. Olga Smirnova gives it.

## All is well when

- `GET https://booking.example/health` answers `{"status":"ok","version":"1.5.1"}`
- the board "Booking" shows less than 1 % errors, and answers within 300 ms

## Alarms

| Alarm | Raised when | Go to |
|---|---|---|
| `booking-errors` | more than 5 % errors for 5 minutes | Bookings fail |
| `booking-disk` | the disk of the database is 80 % full | The disk fills up |
| `booking-backup` | no backup for 26 hours | Backup |

## Bookings fail

1. Look at the board. One instance fails: restart it with `platform restart booking --instance <1 or 2>`. The guests notice nothing. It is over when the errors are below 1 % for 5 minutes.
2. Both fail, and the log says `no space left on device`: go to "The disk fills up".
3. Both fail since a rollout: Olga Smirnova decides on going back, as the release plan says.
4. None of this, or no better after 15 minutes: switch the booking pages to "Please call the hotel" with `platform flag booking closed=on`, and call Petr Ivanov. `closed=off` opens them again.

## The disk fills up

1. See what takes the space: `platform exec booking-db -- du -sh /data/*`.
2. Old dumps in `/data/dumps`: see with `backup list booking` that the backup server has them. **The next command deletes them from this disk; only those the list shows can be had again.** `clean-dumps --older 7d` deletes those older than 7 days.
3. Anything else: let the disk grow by 20 GB with `platform disk booking-db --add 20`. It cannot be made smaller again.

It is over when the disk is below 70 % and a test booking goes through. No better: call Petr Ivanov.

## Backup

Each night at 03:00 to the backup server, kept for 30 days. By hand: `backup run booking`, 6 minutes. It fails: call Petr Ivanov.

Restore, about 20 minutes. **The bookings made since the backup are lost: Olga Smirnova has to agree.**

1. `platform flag booking closed=on`
2. `backup restore booking --from <date>`
3. Compare the count it prints with that of `backup list booking`.
4. `platform flag booking closed=off`, then make a test booking.

Last tried on staging: 2027-01-04, Petr Ivanov, 19 minutes.

## Regularly

| What | When | How |
|---|---|---|
| the backup restored on staging | the first Monday of a month | as above, on staging |
| errors and lost or doubled bookings of the month written down here | the first Monday of a month | the board "Booking", the list of problems |
| the key of the calendar renewed | each year in March | "Keys" in the guide of the calendar |

## Who

The person on call: 555-0142. Decisions on going back or restoring: Olga Smirnova, 555-0111. The database: Petr Ivanov, 555-0117. The platform: its team, `#platform`.
````
