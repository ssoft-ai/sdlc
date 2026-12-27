# Typical integration plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Connecting ExamplePay 3 and the calendar to the Booking API

Approved by Olga Smirnova on 12 January 2027.

## Parts

| Part | From | There on | Meets |
|---|---|---|---|
| Booking API with payments | Petr Ivanov | 14 January | the two below |
| ExamplePay, test account | ExamplePay | since 8 January | the Booking API: start of a payment, and notice of its result; ExamplePay's reference, version 3 |
| calendar showing "paid" | Jana Kovac, calendar team | 20 January, may be late | the Booking API: `GET /bookings/{id}` with the new field `paid`; `docs/api.md` |

ExamplePay gives its times in UTC, the Booking API in the time of the hotel: the Booking API converts.

## Steps

All on staging. Petr Ivanov does steps 1 to 3, and step 4 with Jana Kovac.

| | Added | Ready before | Goes on when |
|---|---|---|---|
| 1, 14 January | the start of a payment; a script stands in for the notices | the Booking API has passed its own tests | a payment begun at 00:30 at the hotel stands in ExamplePay's console with the number of the booking, and in the Booking API under the day of the hotel; the script's notice of success confirms the booking, its notice of a refusal does not |
| 2, 15 January | ExamplePay's notices, in place of the script | an address of staging ExamplePay can reach; Petr Ivanov, 14 January | a paid booking is confirmed (BR-21); a notice without ExamplePay's signature changes nothing; a refused payment leaves the room free (BR-22) |
| 3, 18 January | the field `paid`; a small reader stands in for the calendar | step 2 is passed | the reader gets "paid" for a paid booking and "not paid" for a refused one |
| 4, 20 January | the calendar, in place of the reader | the calendar's change is on its staging, tested | the calendar shows both rightly (BR-23) |

The payment comes first, as we know version 3 least. The pipeline runs the checks of all earlier steps again after each one and after each change of a part.

The test account charges no card. A real payment is first seen on the day of the release, by the release plan.

## When it goes wrong

- ExamplePay's console shows what it got and what it sent: where both are as its reference says, the fault is ours.
- The result of each step stands in `#booking` the same day.
- Petr Ivanov corrects the Booking API, Jana Kovac the calendar; a fault of ExamplePay goes to its support.
- The calendar is not there on 20 January: Olga Smirnova decides that day whether we release after step 3, without the mark in the calendar.
````
