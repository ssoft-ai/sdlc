# Typical service report

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# Booking API in January 2027

From Olga Smirnova to the 24 hotels on the shared service, 3 February 2027.

**We kept what we agreed on booking, but on 27 January no guest could book for 39 minutes. Three of your 58 requests to support were answered a day late.** If a program of your own reads our bookings, it has to change by 30 June.

## Agreed and reached

| | Agreed | January | December | November |
|---|---|---|---|---|
| Guests cannot book | at most 0.5 % of the month, in January 3 hours 43 minutes | 39 minutes | 4 minutes | none |
| Half of the answers come within | 300 ms | 180 ms | 170 ms | 170 ms |
| Critical problems taken up within 30 minutes | each | 1 of 1, after 5 minutes | none came | none came |
| Requests to support answered by the next working day | each | **55 of 58** | 41 of 41 | 38 of 38 |

The first comes from a test booking each minute from outside, and no minute of January is missing; the second from the gateway, the last two from the tracker.

## What happened

- **27 January, 14:02 to 14:41:** nobody could book at any hotel, as the disk of our database was full. An alarm now warns us before that; tried on 1 February, it came.
- **5 January:** three requests waited a day longer than agreed, as our mail program had put them among the unwanted mail. Since 6 January we look there each morning; whether that is enough, the report on February tells.
- The help page now shows with pictures how to move a booking, as announced in December.

## What comes

- **Version 2.0.0** has run since 2 February. Version 1.5, which your own programs may still read, ends on 30 June; `booking.example/help` lists what changes.
- On 8 February you get five questions by mail on how content you are.
````
