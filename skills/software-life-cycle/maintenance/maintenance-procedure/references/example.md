# Typical maintenance procedure

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Renew the key of the calendar

Version 2, approved by Olga Smirnova on 12 January 2027. Each year in March, and at once when others may know the key. By whoever has the role `booking-operator`; 20 minutes and a wait. Users notice nothing.

The calendar reads bookings with this key each minute; several keys work side by side. Below, `<new>` is the day you begin, such as `2027-03-08`, or, if you go on with work broken off, the day of the newer key; `<old>` is that of the older.

## Before you begin

- The calendar team answers in `#calendar` or on 555-0133.
- You can write to the folder `calendar` of the vault.
- `booking key list` shows a single `calendar-` key. If two, somebody broke off: go on from step 3 if the newer one is in the vault; otherwise remove that one and begin.

## Steps

1. Make the new key: `booking key add calendar-<new>`. It is shown this once.
2. Put it into the vault as `calendar-<new>`, nowhere else. The entry shows the key.
3. Ask the calendar team to change to it, and to answer when they have.
4. See which key is used: `booking key usage --since 1h`. An hour after step 3 it shows `calendar-<new>` and no longer `calendar-<old>`. You can pause here for days. If others may know the old key, do not wait: look with `--since 5m`, and go on once it shows the new one.
5. Look at `booking key list`: the older of the two is `calendar-<old>`.
6. **Whoever still uses the old key is shut out at once, and it cannot be brought back.** Remove it: `booking key remove calendar-<old>`. The list shows the new one alone.
7. Book a room in the hotel "Test". The booking is in the calendar within two minutes.

## When it does not work

| You see | Do |
|---|---|
| step 3: no answer | call 555-0133, and wait: the old key still works. If others may know it, ask Olga Smirnova, 555-0111, whether to shut the calendar out |
| step 3: the calendar cannot read with the new key | have them go back to the old one, and compare what they entered with the vault |
| step 4: the old key is still used | `booking key usage --by address` shows where; have it changed there, and look again |
| step 7: the booking does not come | call 555-0133 |

## Afterwards

Cancel the test booking. Write the day and the name of the key into the table "Regularly" of the runbook, and tell `#calendar`.
````
