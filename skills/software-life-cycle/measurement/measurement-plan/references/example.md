# Typical measurement plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# What we measure at the Booking API

In force since 11 January 2027, by the decision of Olga Smirnova. The platform team measures the servers; how soon problems are taken up stands in the tracker.

## What we want to know

1. Do we keep what the hotels were promised? Olga Smirnova
2. Does a guest who is choosing a room wait too long? Petr Ivanov
3. Do errors get out that we could have found? Olga Smirnova

## Figures

| | For | How it is worked out | From | Who acts, and when | It does not show |
|---|---|---|---|---|---|
| **Answered without an error**, % | 1 | requests answered with anything but 5xx, of all requests; `/health` left out; the last 30 days, and for the hotels each month, in UTC | the gateway, each night | below 99.7, as 99.5 is promised: Olga Smirnova stops releases until the cause is known | requests that never reach us |
| **Wait for free rooms**, ms | 2 | of all `GET /rooms/free` from Monday to Sunday, the time 95 of 100 stay below | the gateway, each Monday | above 400 in two weeks running, as guests noticed the wait from there in our trial: Petr Ivanov looks for the cause | slow telephones and networks |
| **Errors found by hotels**, number | 3 | issues `bug` a hotel opened within 30 days after the release that brought the error in | the tracker, on the first Monday after the 30 days | above 3, the most in 2026: Olga Smirnova decides what is tested more | errors nobody reports |
| **Oldest change waiting**, days | 3; whether testing slows us | from the merge of the oldest change not yet released until today | the repository, each Monday | above 28, two of our releases: Olga Smirnova looks whether the tests hold it up | why it waits |

## So that we can rely on them

- An hour by day without a request alarms Petr Ivanov.
- On the first Monday of a month Elena Volkova works out a day of the first figure from the log, by her own query; at 0 errors she looks for issues without the label.
- All four stand on the board "Booking", for all. Olga Smirnova sends the hotels the first one by the 5th.
- Results are kept for 3 years, the log for 90 days.

## How we use them

- None is worked out for a single person.
- One worked out in a new way gets a new name. Both run for a month, and the value to act at is set anew.
- Each January Olga Smirnova takes out what nobody has decided anything by.
````
