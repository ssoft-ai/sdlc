# Typical domain model

Follow the form of the example below, and replace the content with that of the field at hand.

````markdown
# Hotels, nights and arrivals

For the Booking API, the calendar, the terminal and the arrivals app. Version 2, in force since 4 October 2027 by the decision of Olga Smirnova. Petr Ivanov keeps it; changes are asked for in `shelf`. Drawn from the four products and a morning each at the desks of two hotels.

## Borders

| Belongs to it | Does not | What passes |
|---|---|---|
| rooms, bookings, nights, arrivals | payment: ExamplePay | to us: whether a booking is paid |
| the time at the hotel | doors and keys: the maker of the locks | from us: the room and the nights |

## Words

| Word | Means | Do not say |
|---|---|---|
| hotel | a house with rooms and a time zone of its own; two houses of an owner are two hotels | property |
| booking | the promise of a room for one or more nights to a guest; `booked`, `changed` or `cancelled`. A cancelled one promises nothing. A new room or new nights leave it the same booking | reservation |
| night | from the evening of a day to the hour at which the hotel lets it end; called by the day of the evening | date |
| guest | whoever sleeps in the room, not always who booked | customer |
| arrival | the coming of a guest for a booking, one for each; `expected` or `arrived` | check-in |

## What holds everywhere

1. A room is promised to at most one booking for a night, or a guest has no bed.
2. At 00:40 the night of yesterday counts, or a guest who comes late has no booking.
3. An arrival marked twice is one arrival, as desks mark it without a network.
4. Only who booked, the guest and the staff see a guest's name, or others learn where someone sleeps.

## Where they may differ

| | Choice | Settled by, when | Today |
|---|---|---|---|
| V-1 | the night ends at 12:00, or later | each hotel, at any time | all at 12:00 |
| V-2 | without a network: show the last state, or go on; who goes on sends each mark later with a number of its own, for rule 3 | the product, in its design | calendar shows; terminal and app go on |

## Common parts

- The Booking API alone keeps bookings and arrivals; the others ask it, by its interface.
- `hoteltime` works out nights and times for all.

A product keeps to this page when it passes the tests "same everywhere".

## Open

- The calendar says "check-ins" for arrivals until its next version, by 17 December 2027.
- What is a booking of several rooms? Elena Volkova asks the four hotels that want it, by 26 November. Until then each room is a booking of its own.
````
