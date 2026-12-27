# Typical service management plan

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# How we run the Booking API

For the hotels on `booking.example`. In force since 8 September 2027, set by Olga Smirnova. The guests' data come first, then the bookings, then the pages.

## Goals

| The hotels need | Promised | We act |
|---|---|---|
| guests can book at any hour | all but 3.6 hours a month | when the test booking of each minute fails three times running |
| the bookings are back after a failure | within 4 hours, a day of them lost at most | when the newest copy is older than 14 hours |

## Who does what

| What | When | Answers for it | Stands in | Steps |
|---|---|---|---|---|
| failures | an alarm, a call | whoever is on duty | Olga Smirnova | runbook |
| requests | a mail, a call | Elena Volkova | Nora Lindqvist | "How we answer the hotels" |
| releases | their content is closed | Petr Ivanov | Elena Volkova | release plan |
| backup | 06:00 and 18:00; each month one is restored | Petr Ivanov | Elena Volkova | runbook |
| protection | each morning | Petr Ivanov | Elena Volkova | "How we protect the data" |

## When somebody is there

We answer requests Monday to Friday, 08:00 to 18:00. For failures one of us is on duty day and night, a week each from Monday, 08:00: Petr Ivanov, Elena Volkova, Nora Lindqvist.

- Only a call and the values above wake somebody. After 10 minutes it rings at Olga Smirnova's, or, while she is away, at the next of the three. The morning after is free.
- Two are away: Olga Smirnova engages the night service the same day; until it begins, the third is on duty.

## What it rests on

- The platform team runs the servers for 105 EUR a month: `#platform`, at night 555-0160. When they fail: "If the data centre North is gone".
- ExamplePay (help page) takes the payments. When it fails, guests pay at the desk.

## How we go on

- Work that stops the service, with the alarm off: Tuesdays from 04:00. The hotels hear of it a week before, of a failure within the hour.
- Once 2 hours of a month are lost, only corrections go in.
- Each month we go through failures and requests. Olga Smirnova decides what changes, and tells Jonas Weber of each promise missed.
````
