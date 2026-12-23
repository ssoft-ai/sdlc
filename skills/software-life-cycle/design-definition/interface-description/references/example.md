# Typical interface description

The example below is the description of an interface between two teams: the calendar of a hotel company reads the bookings of a booking service.
Follow its form: who and what for, what passes, then what a side does when something goes wrong or changes.
Leave out an element whose condition does not hold.
Replace the content with that of the interface at hand.

````markdown
# Interface: bookings for the calendar

| | |
|---|---|
| Version, state | 2.0, baselined on 2027-01-18; offered from 2027-02-02, the calendar moves to it by 2027-04-30 |
| Provides | Booking API 2.0; Petr Ivanov, 555-0117 |
| Uses | the calendar; the calendar team, `#calendar`, 555-0133 |
| Agreed by | Olga Smirnova and the calendar team, 2027-01-15 |
| Kept in | `docs/api.md` of the Booking API |
| Definition | `docs/openapi-2.0.yaml`: every field with its type; it holds where this page differs |
| Protocol | HTTPS with JSON; times as in RFC 3339 |

## What it is for

The calendar shows the staff of a hotel the bookings of its rooms, at most a minute old. It only reads. It is not meant for the search for free rooms.

New in 2.0: long lists come in parts, times carry the offset of the hotel, and `paid` is added (BR-23). All else is as in 1.5.

## What passes

| Call, by the calendar | Answer |
|---|---|
| `GET /bookings?changedSince=<time>`, each minute | the bookings of all hotels made, changed or cancelled since, at most 100, the oldest change first; `next` where there are more |
| `GET <next>` | the next part |
| `GET /bookings/{id}` | a single booking |

```json
{
  "bookings": [
    { "id": "b-48213", "hotel": "lindenhof", "room": "204", "from": "2027-03-04T14:00:00+01:00",
      "to": "2027-03-06T10:00:00+01:00", "state": "changed", "paid": true }
  ],
  "next": null
}
```

What the definition does not say:

- `from` and `to` are the time at the hotel. `to` is the time the room is free.
- `state` is `booked`, `changed` or `cancelled`. A cancelled booking is given for 30 days, then no more.
- The name of the guest is not given: the calendar does not need it.

## Order and time

- As `changedSince` the calendar sends the header `Date` of the first part of the last list it read whole. A change made meanwhile can come twice: the later one replaces the former.
- Without an earlier answer it leaves `changedSince` out and gets all bookings that have not ended.
- The calendar reads all parts before it shows any. A part can be asked for again for 10 minutes; then the calendar asks for the whole list again.
- An answer takes a second at the most. After 5 seconds without one the calendar gives up and asks again at the next minute.

## When something goes wrong

| Answer | Means | The calendar |
|---|---|---|
| `400` | the call is wrong | does not repeat it, and tells the calendar team |
| `401` | the key is unknown or removed | stops, and tells the calendar team |
| `404` for a booking | it does not exist, or was cancelled over 30 days ago | takes it out |
| `410` for `next` | older than 10 minutes | asks for the whole list again |
| `429` | more than 120 calls a minute | waits as long as `Retry-After` says |
| `5xx`, or none | the service has a fault | goes on showing the last state with its time, and asks each minute |

## Who may

The calendar has a key of its own, which only reads, in the header `Authorization`. It is renewed each March; the old and the new one work side by side meanwhile. Neither side writes the key into a log.

The service is interrupted at most on a Tuesday from 04:00 to 06:00, told a week before in `#calendar`.

## How it changes

- Without notice: new fields and new calls. The calendar passes over what it does not know.
- With a new first number: all else, told in `#calendar` and in the changelog. The former version stays for half a year after the new one unless the page "Supported versions" gives another date; for 1.5 it gives 2027-06-30.

A calendar built for 1.5 does not work with 2.0: it would show only the first 100 changes.

## Trying it

`https://staging.booking.example` has two hotels with made-up bookings, one with more than 100 changes a day. The key for it is in the vault as `calendar-staging`. The service tests itself against the definition with each change.
````
