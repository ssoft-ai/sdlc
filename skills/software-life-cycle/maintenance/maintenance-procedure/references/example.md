# Typical maintenance procedure

The example below is the procedure of a small web service for renewing a key it shares with another system.
Follow its form: when and by whom, what has to be so before, the steps each with its check, then what to do where a check fails.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Renew the key of the calendar

Version 2. Approved by Olga Smirnova, 2027-01-12.

Each year in March, as the table "Regularly" of the runbook has it, and at once when the key may be known to others. By Petr Ivanov or whoever has the role `booking-operator`. 20 minutes; the service goes on.

The calendar reads bookings with this key. The service accepts the old and the new key side by side until step 4.

## Before

- The calendar team is there and knows: `#calendar`.
- `booking key list` shows one key of the calendar, `calendar-<year>`. Two: the last renewal was not finished, go on from step 3.

## Steps

1. Make the new key: `booking key add calendar-2027`. It is shown once. Put it into the vault as `calendar-2027`, nowhere else.
2. Ask the calendar team to take the key from the vault.
3. See that the calendar uses it: `booking key usage --since 10m` shows requests by `calendar-2027` and none by `calendar-2026`. You can wait here for days. Where the key may be known to others, do not wait: take step 4 once the calendar team has the new key.
4. Remove the old key: `booking key remove calendar-2026`. **A program that still uses it is shut out at once, and the key cannot be brought back.**
5. See that a booking made now is in the calendar within a minute.

## When it does not work

- Step 3 still shows the old key: another program uses it. `booking key usage --by address` shows from where. Do not take step 4, unless the key may be known to others.
- Step 5 fails: call the calendar team, 555-0133, and look at `booking key usage` with them.

## Afterwards

Write the date and the name of the key into the table "Regularly" of the runbook, and tell `#calendar` that it is done.

Last done: 2026-03-12, Petr Ivanov. Tried on staging in this form: 2027-01-11, Elena Volkova.
````
