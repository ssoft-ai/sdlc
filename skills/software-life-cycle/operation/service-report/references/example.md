# Typical service report

The example below is the monthly report of a small web service to the hotels that use it.
Follow its form: whether the hotels got what was agreed, then the numbers beside the targets, then what happened and what comes.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Booking API in January 2027

Issued by Olga Smirnova on 2027-02-03 to the 24 hotels on the shared service. The numbers of the support are from Elena Volkova.

**We kept the agreed availability, and missed the time of answer for 3 of 58 requests. On 27 January no guest could book for 39 minutes.**

## Agreed and reached

| | Agreed | January | December | November |
|---|---|---|---|---|
| Requests answered without an error | 99.5 % | 99.9 % | 99.9 % | 99.9 % |
| Half of the answers within | 300 ms | 180 ms | 170 ms | 170 ms |
| Critical problems taken up within | 30 minutes | 5 minutes, 1 problem | none | none |
| Requests to support answered by the next working day | all | 55 of 58 | 41 of 41 | 38 of 38 |

The first two are measured at the gateway, over all hours of the month. The last two are taken from the tracker.

## Missed

Three requests of 5 January were answered a day late: the colleague who answers was away, and her stand-in was not told. An absence now shows in the channel of the team.

## What happened

- 27 January, 14:02 to 14:41: no bookings at any hotel, the disk of our database was full. No booking was lost. You had our mails that day; the report is #103. An alarm now tells us before the disk is full.

## Use

19 million requests, 14 % more than in December. Most of the 58 requests to support were about moving a booking; the help page now shows it with pictures.

## What comes

- **Version 2.0 is out since 2 February.** If your own program reads our bookings, it has to change. Version 1.5 is supported until 30 June.
- In February we ask you how content you are: five questions, by mail on the 8th.
````
