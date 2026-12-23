# Typical maintenance strategy

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Which versions of the Booking API we keep up

| Version | Gets | Until |
|---|---|---|
| 2.x, the latest | corrections and new functions | half a year after 3.0 comes; no day is set |
| 1.5 | corrections of what is critical or high by "How we handle problems" | 30 June 2027 |
| 1.4 and older | nothing | ended on 21 December 2026 |

If you run 1.5 on a server of your own, install 2.0 by "Upgrade from 1.5" in the guide before it ends. From 1 October 2027 your server needs PostgreSQL 17. On `booking.example` you need do nothing.

A version you have changed yourself we do not correct.

---

# How we keep the Booking API up

In force since 3 February 2027, by the decision of Olga Smirnova. Guests can book in all but 3 hours and 36 minutes of a month.

## What we change

- A fault is corrected in 2.x, by the times of "How we handle problems", which also says where it is reported. Wishes go there too; Olga Smirnova decides on them.
- Where 1.5 has it too and gets it by the table, it is then carried back. If a program of a hotel would have to be changed for it, Olga Smirnova decides.

Each change is reviewed, tested and released by the release plan. Hotels with a server of their own get a mail with each version.

## Regular work

| What | When | Who |
|---|---|---|
| packages the nightly run reports as outdated | Mondays, in small steps | Petr Ivanov |
| packages it reports as vulnerable | the next working morning, then as a fault of that severity | Petr Ivanov |
| the key of the calendar, which runs out on 31 March | by 10 March | Elena Volkova |
| PostgreSQL 15, which gets no corrections after 11 November 2027 | 2.x runs on 17 too by 30 June; 15 is dropped after 30 September | Petr Ivanov |
| the backup, restored on staging | first Monday of the month | Petr Ivanov |

Both stand in for each other.

## What it takes

- Work that stops the service: Tuesdays from 04:00 to 06:00. The hotels hear of it a week before.
- `staging` runs 2.x, `staging-15` runs 1.5. Both have the role `booking-operator`.
- Only Petr Ivanov knows the payments. Elena Volkova makes the next change there, by 30 April.
````
