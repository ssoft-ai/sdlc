# Example of a training plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The plan for a new colleague of a small team, kept in the folder of the team:

````markdown
# Nora Lindqvist takes a share of the on-call duty

2027-06-07, version 1. In force by the decision of Olga Smirnova. Nora Lindqvist, Petr Ivanov and Elena Volkova have agreed.

**From 2027-08-02 Nora Lindqvist can take the night duty for the Booking API alone.**

Until now Petr Ivanov and Elena Volkova have it in turn, every other week. When one of them is on holiday, the other has it for a month. Without a third person this happens again in August.

## What Nora can do then

| | Seen by |
|---|---|
| tell from the board and the alarms what is wrong, within 10 minutes | three made-up faults on staging, one of them new |
| carry out each section of the runbook | done once on staging, without help |
| know when to wake someone, and whom | the made-up faults |
| write to the hotels in words they understand | two notices, read by Elena Volkova |

Petr Ivanov judges it on 2027-07-30, with this table. Nora has it from the start.

Nora has run services before, though not at night and not on our platform. Bookings and hotels are new. So we leave out Linux and databases, and begin with what a hotel does.

## How

| When | What | With |
|---|---|---|
| 06-14 to 06-18 | how a hotel works: a day of listening to the support calls; "What we have learned"; the help pages | Elena Volkova |
| 06-21 to 07-02 | two small corrections, from the issue to the release | Petr Ivanov |
| 07-05 to 07-16 | the session "The first hour of an alarm" on 07-06, then each section of the runbook on staging | Petr Ivanov |
| 07-19 to 07-30 | on call by day; at night the alarm reaches both, and Nora acts first | Petr Ivanov, Elena Volkova |

We chose doing it together over the course of the platform's maker: it costs 1,400 EUR and shows little of what goes wrong with us.

## What it takes

Petr Ivanov about 6 days, Elena Volkova about 3, until the end of July. The new report for the hotels moves from July to September for it. No money beyond that.
The session of 07-06 does not exist yet: Petr Ivanov writes it by 06-28, within the 6 days.
Before 06-14 Olga Smirnova sets up the accounts, on staging only. The role `booking-operator` on production follows on 07-19.

## If it does not work out

Not all of the table is reached on 07-30: two more weeks as in the last row, and Petr Ivanov moves his holiday from 08-02 to 08-16. He has agreed.
No real alarm in July is likely. That is why there are made-up ones.

Each January all three of us go through a fault made up by another.
In September we ask Nora what was missing, and change this plan for the next colleague.
````
