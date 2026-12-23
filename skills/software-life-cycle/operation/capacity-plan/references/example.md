# Typical capacity plan

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# Capacity of the Booking API until the end of 2027

Draft of 10 February 2027.

**Two instances do until the end of May. From 1 June a third is needed, with 32 hotels as with 40: 35 EUR a month.** Olga Smirnova decides on it, and on the other steps, by 26 February.

## Load

| | January, 24 hotels | August, 32 to 40 hotels |
|---|---|---|
| requests at the peak, Monday 10:00 | 34 a second | 60 to 75 a second |
| data in the database | 9 GB | 14 to 17 GB |

January is from the board "Booking", by the minute. A hotel brings 1.4 requests a second at the peak, and a third more in summer, as in August 2026. The data grows by 0.7 to 1.1 GB a month. Eight hotels have signed; eight more are undecided.

## What the parts carry

| Part | Carries | Short |
|---|---|---|
| an instance | 45 requests a second with half of the answers within 300 ms, as promised; measured on staging on 9 February | when one of two fails, the other is short above 32 hotels, in summer above 24 |
| the database | about 130 a second: at 34 it uses 13 % of its processor, and we count on half of what follows from that, as nobody has measured it | not in 2027 |
| its disk | 45 GB; 18 used, half of it by the dumps of 7 days | at the upper growth 80 % full in October, nearly full in December |
| ExamplePay | 20 payments a second by contract; 1 used. More takes two weeks | not in 2027 |

## Steps

| When | What | Takes | Who | Cost |
|---|---|---|---|---|
| 1 June, or before that 40 requests a second on two Mondays | a third instance, which stays, as 32 hotels need it in winter too | a day | Petr Ivanov | 35 EUR a month |
| 80 requests a second | a fourth | a day | Petr Ivanov | 35 EUR a month |
| the peak below 80 for all of October | the fourth given back | an hour | Petr Ivanov | saves 35 EUR a month |
| the disk 80 % full | 20 GB more | 10 minutes | whoever is on call | 2 EUR a month |

Prices by the platform's list of 10 February; the times as Petr Ivanov estimates them. The board tells whoever is on call when a sign is reached.

## If it comes otherwise

Above what the instances carry with one failed, the gateway lets the programs that read bookings wait, before the guests who book. Petr Ivanov holds the plan against the board on the first Monday of each quarter, and works it out anew in February.
````
