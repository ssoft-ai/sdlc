# Typical resource request

The first example is a request to the management of a small company, granted in part; the second is a message to another team.
Follow the form of the one nearest to the work: what is asked for and by when the answer is needed, then what for, what it rests on, and what happens without it.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Help and a card reader for the payment at the terminal

Lena Brandt, 2027-08-16, to Jonas Weber. Granted in part on 2027-08-20 and closed on 2027-10-29; see the end.

**I need 5 days of someone who knows ExamplePay, between 2027-09-06 and 2027-09-17, and 380 EUR for a card reader. Please decide by 2027-08-20, as the reader takes two weeks to come.**

You decide on both: someone would go to another team for a week, and the money is in no plan.

## What for

Guests are to pay at the terminal before they get the key, F-3 of the system requirements. Today half of the bills at the Lindenhof are open until the departure. I have told its manager the end of September.

| | How much | When | Has to | Rests on |
|---|---|---|---|---|
| 1. a developer | 5 days | 2027-09-06 to 2027-09-17 | have built payments with ExamplePay before | 3 days to build it with me, 2 to try it with refused cards; an estimate of Petr Ivanov |
| 2. a card reader for the workshop | 1, for good; 380 EUR, once | here by 2027-09-06 | be the model that stands at the Lindenhof | the price list of its maker, 2027-08-13 |

The first matters more. No day and no euro in it is a reserve.

## What I have

Myself. I have never worked with ExamplePay, and alone I need about 12 days beside the rest. The only reader we have stands at the hotel and reads the identity cards there.
Petr Ivanov and Elena Volkova know these payments, Nora Lindqvist does not yet. I asked Petr Ivanov and Olga Smirnova on 2027-08-13. He would do it. She says that the arrivals app needs him until its first version, on 2027-09-24.

## What waits for it

5 days of his work for the arrivals app and for version 2.3.

## If not

- **No developer:** I learn it myself, and guests pay at the terminal a month later. Until then the bills stay open, as today. Nobody is left without a key.
- **No reader:** I can try the payment only at the hotel, two hours away, with guests around. I would not put it into use like that.
- **What would help too:** someone who knows ExamplePay reads each of my changes to the payment.

## Answer

2027-08-20, Jonas Weber, after a talk with Olga Smirnova and Petr Ivanov:

1. Refused. Two hotels wait for the arrivals app on a day we have named. In its place Petr Ivanov reads each change to the payment within a working day. He has agreed.
2. Granted, 380 EUR.

So the payment comes by 2027-10-29. The plan of the terminal says so since today, and I have told the Lindenhof.

## What came

- 2027-09-03: the reader, the right model. It stays in the workshop.
- 2027-10-29: the payment is in use at the Lindenhof. Petr Ivanov read each change to it. Nothing goes back, and the request is closed.
````

A message to another team:

````markdown
To: Jana Kovac. From: Petr Ivanov. 2026-12-17

**Can your team give our version 2.0 two days, so that the calendar works with it on staging by 2027-01-20? Please answer by 2027-01-11.**

2.0 answers long lists in parts and gives each time with its offset. The calendar of today would show only the first part of a list. Only you can change it.
You can begin when both are on staging, on 2027-01-08. The two days are my guess; yours counts.
If it comes later, 2.0 moves by as much, since we test the two together. In production there is no hurry: 1.5 runs beside 2.0 until 2027-06-30.

> 2027-01-11, Jana Kovac: two days, yes, but by 2027-01-25. Until 2027-01-20 we are at the field `paid`.

Granted for the later day. Release 2.0 moves to 2027-02-02, and the plan says so. *2027-01-25: done, closed.*
````
