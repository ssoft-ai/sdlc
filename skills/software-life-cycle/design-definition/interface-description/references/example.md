# Typical interface description

Follow the form of the example below, and replace the content with that of the interface at hand.

````markdown
# Interface: bookings for the calendar, version 2.0

Baselined on 18 January 2027, offered from 2 February.
The calendar shows the staff of a hotel the bookings of its rooms, at most a minute old. It only reads. It is not meant for the search for free rooms.

- Provided by the Booking API: Petr Ivanov, 555-0117.
- Used by the calendar: calendar team, `#calendar`.
- Agreed by Olga Smirnova and the calendar team on 15 January.
- Every field with its type: `docs/openapi-2.0.yaml`, which holds where this page differs.

## What passes

The calendar calls by HTTPS and gets JSON.

| Call | When | Answer |
|---|---|---|
| `GET /bookings?changedSince=<time>` | each minute | the bookings made, changed or cancelled since, the oldest change first, at most 100; `next` where there are more |
| `GET <next>` | until `next` is `null` | the next part |

```json
{ "bookings": [ { "id": "b-48213", "room": "204", "state": "changed",
    "from": "2027-03-04T14:00:00+01:00", "to": "2027-03-06T10:00:00+01:00" } ],
  "next": null }
```

## What to know about it

- `to` is the time the room is free. Times are those of the hotel, with its offset.
- `state` is `booked`, `changed` or `cancelled`. A cancelled booking comes for 30 days, then no more.
- `changedSince` is the header `Date` of the first part of the last list read whole. Without it come all bookings that have not ended.
- A booking changed while the parts are read can come twice; the later one holds.

## When something goes wrong

| Answer | Means | The calendar |
|---|---|---|
| `400`, `401` | the call or the key is wrong | does not repeat it, and tells the calendar team |
| `410` for `next` | older than 10 minutes | starts the list again |
| `429` | more than 120 calls a minute | waits as long as `Retry-After` says |
| `5xx`, or none in 5 seconds | the service has a fault | shows the last state with its time, and asks again the next minute |

`{ "error": "NEXT_EXPIRED" }` comes with a `410`.

## Who may use it

The calendar has a key that only reads, sent in `Authorization`. Neither side writes it into a log.

## How it changes

New fields and calls come without notice; the calendar passes over what it does not know. All else is a new version, told in `#calendar`; the former stays at least four months.

New in 2.0: lists in parts, times with an offset. A calendar built for 1.5 would show only the first 100 changes, so it has to move before 1.5 ends on 30 June 2027.

To try it: `https://staging.booking.example` has two hotels with made-up bookings, one with over 100 changes a day; Petr Ivanov gives the key.
````
