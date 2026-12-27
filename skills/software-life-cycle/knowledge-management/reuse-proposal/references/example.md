# Typical reuse proposal

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Take `hoteltime` 1.0 into the terminal

Proposed by Lena Brandt on 7 June 2027. Approved.

The terminal asks `hoteltime`, from the shelf, which night it is: at 00:40 a guest's booking is one of yesterday and still counts, and the Booking API and the calendar have to see it the same way. Jonas Weber decides.

## Does it fit?

Tried on 7 June on the computer of the terminal.

| We need | | Seen by |
|---|---|---|
| the night a moment belongs to | yes | 20 made-up arrivals between 22:00 and 03:00 |
| the same without a connection | yes | the cable pulled |
| the right night when the clock changes | yes | its tests, for both changes of 2027 |
| the right time to begin with | no; I set the clock by each answer of the Booking API | a clock an hour wrong was right after the next answer |

## What it takes

It brings `tzdata`, free to use and without a known weakness, and needs Python 3.11; the terminal has 3.13. By my estimate it takes a day to take in and me an hour with each new version; to write our own, 5 days. Petr Ivanov maintains it.

## What speaks against it

- A key depends on it, and so far only the Booking API uses it, which knows of no fault. The trial with 40 guests comes before anybody is alone with it at night.
- A fault waits up to 2 working days, longer while Petr Ivanov is away. I review its changes, and correct it myself where a guest would wait.
- To ask the Booking API for the night would be simpler, but fails without a connection.

## Evaluation

Elena Volkova, for the shelf, 9 June: it suits this use. It lets a night end at 12:00; the guests of the Lindenhof leave by 10:00. Ask before the terminal goes to another hotel.

## Decision

Jonas Weber, 10 June: yes; the same night everywhere counts more than the risk of a new part.

---

# Offer for the shelf: our stand-in for ExamplePay

Offered by Petr Ivanov on 10 January 2028. Submitted.

A small server that answers like ExamplePay, in `tests/pay_standin/`. The terminal will use it, as its own cannot refuse a card. Jonas Weber decides on 17 January.

- **Fits?** Not yet: it knows the numbers of our bookings. I need 2 days to take that out, describe it and test it with the terminal.
- **Upkeep:** me, an hour each quarter to hold it against their test server.
- **Instead:** both keep their own, and each change of ExamplePay is followed twice.
````
