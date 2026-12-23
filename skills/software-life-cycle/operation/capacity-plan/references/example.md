# Typical capacity plan

The example below is the plan of a small web service for the next summer.
Follow its form: until when it holds and what has to be decided, then the load, then what the parts can carry, then the steps.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Capacity of the Booking API until the end of 2027

Version 1, 2027-02-10, Petr Ivanov. In force by the decision of Olga Smirnova of 2027-02-12. Compared with the load that came on the first Monday of each quarter.

**Two instances do until about June. In summer we need a third, with 32 hotels as with 40: 35 EUR a month. The database does for the whole year; its disk may have to grow in autumn.**

It has to answer half of the requests within 300 ms and 99.5 % without an error, as agreed with the hotels.

## Load

| | January 2027, 24 hotels | August 2027, 32 to 40 hotels |
|---|---|---|
| Requests at the peak, Monday 10:00 | 34 a second | 60 to 75 a second |
| Data in the database | 9 GB | 14 to 17 GB |

January: the board "Booking". August: 1.4 requests a second for each hotel at the peak, and a third more in summer, as in August 2026. The data grows by 0.7 to 1.1 GB a month, by the bookings made. Six hotels have signed, ten are talking to us; we expect at least two of the ten.

Each February Petr Ivanov works the plan out anew: from the board he takes the requests and the data of each hotel by month, multiplies them by the hotels to come, and compares the result with what the parts carry.

## What the parts carry

| Part | Carries | Short from |
|---|---|---|
| an instance | 45 requests a second within 300 ms, measured on staging on 2027-02-09 | two carry 90, but **one alone, when the other fails, 45: from about 32 hotels, in summer from 24** |
| the database | 260 requests a second, estimated from its load of 13 % at the peak | not in 2027 |
| the disk of the database | 45 GB, 18 used with the dumps of 7 days | about October at the upper figure: 36 GB, where the alarm is |
| ExamplePay | 20 payments a second, by contract; under 1 now. To raise it takes them two weeks | not in 2027 |

An instance is short first, since the service has to go on when one fails.

## Steps

| When | What | Takes | Who | Cost |
|---|---|---|---|---|
| more than 40 requests a second at the peak in two weeks of a month, or 2027-06-01 | a third instance | a day | Petr Ivanov | 35 EUR a month |
| more than 80 requests a second at the peak | a fourth | a day | Petr Ivanov | 35 EUR a month |
| the disk 80 % full | the disk grown by 20 GB | 10 minutes | the person on call | 2 EUR a month |
| the end of October | the fourth given back, if the peak is below 80 | an hour | Petr Ivanov | saves 35 EUR a month |

Prices by the price list of the platform, 2027-02-10; the times are estimates.

With three, two remain when one fails: 90 requests a second, for the 75 expected. The third stays after the summer: 32 hotels bring 45 at the peak then too.
The board raises an alarm at 40 and at 80 requests a second, and at a disk 80 % full. 40 leaves room below the 45 one instance carries alone; 80 does the same below the 90 of two.

## If more comes

Above what the instances carry, the gateway makes the readers of `GET /bookings` wait before the guests who book.
````
