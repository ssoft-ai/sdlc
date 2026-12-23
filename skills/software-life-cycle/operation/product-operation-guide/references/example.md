# Typical product operation guide

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# Runbook of the Booking API

For 1.5 on production. In force since 1 February 2027. You need the role `booking-operator` from Olga Smirnova. A copy on another server: `files/runbooks/booking.md`.

All is well when `https://booking.example/health` answers `ok` and the board "Booking" shows less than 1 % errors.

## Bookings fail: alarm `booking-errors`

1. The board shows instance N failing, the other well: `platform logs booking-production --instance N > booking.log` saves its log; then `platform restart booking-production --instance N`. Over when the board is well for 5 minutes.
2. Both fail, or it is not over after 15 minutes: `platform flag booking-production closed=on` shows the guests "Please call the hotel".
3. `platform logs booking-production --last 50` says `no space left on device`: go to "The disk fills up". It began with a rollout: call Olga Smirnova. Neither: call Petr Ivanov.
4. The health address answers `ok`: `platform flag booking-production closed=off`, then make a test booking. It fails: step 2 again, and call Petr Ivanov.

## The disk fills up: alarm `booking-disk`

1. `platform exec booking-production-db -- du -h -d 1 /data` shows what takes the space.
2. `/data/dumps`: `platform exec booking-production-db -- clean-dumps --older 7d --dry-run` lists what would go. One is not in `backup list booking-production`: go to step 3. **This deletes them here for good:** `platform exec booking-production-db -- clean-dumps --older 7d`.
3. Something else, or not enough: **the disk cannot be made smaller again:** `platform disk booking-production-db --add 20`, in GB.

Over when the board shows less than 70 %; then step 4 above, if the pages are closed. Not over after 30 minutes: call Petr Ivanov.

## Restoring the bookings

When bookings are gone or wrong. No guest can book for 30 minutes. **What was booked since the copy is lost: Olga Smirnova has to agree first.**

1. `backup list booking-production` shows the copies and counts. COPY is the last from before the fault.
2. `platform flag booking-production closed=on`
3. `backup run booking-production` saves what is there. It fails: stop, and call Petr Ivanov.
4. **This overwrites the bookings:** `backup restore COPY --to booking-production` prints a count. Not that of the list: call Petr Ivanov.
5. Open the pages: step 4 of "Bookings fail".

## Regular work

First Monday of the month, Petr Ivanov: restore the last copy with `--to booking-staging`, in the role `staging-operator`, which cannot reach production; delete it there the same day. Last: 1 February 2027, 20 minutes.

## Whom to call

The service: Petr Ivanov, 555-0117; no answer in 10 minutes: Elena Volkova, 555-0118. Going back, a restore: Olga Smirnova, 555-0111; then Jonas Weber, 555-0112.
````
