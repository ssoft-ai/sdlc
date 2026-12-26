# Example of a request for proposal

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The request of a small company to three firms, sent by mail with the requirements in it:

````markdown
# Request for an offer: an app for the arrivals of hotels

Weber Hotel Software, 2027-06-28. Questions and offers: Olga Smirnova, olga@booking.example, 555-0111.

We run a booking service for 30 hotels. Their desks need to see on a phone who arrives today, also when the network of the house is down.
**We are looking for a firm that builds this app for a fixed price, from August to 5 November 2027.**

## What the app does

| | The app | |
|---|---|---|
| A-1 | shows the arrivals of today and of the next 7 days, with name, room, number of guests and time | must |
| A-2 | shows the last list it has read when there is no network, with the time it was read | must |
| A-3 | checks a guest in without a network, and passes it on, once, when the network is back | must |
| A-4 | opens the list within 2 seconds, with 200 arrivals in it | must |
| A-5 | keeps no guest on the phone for longer than a day after the departure | must |
| A-6 | runs on phones with Android 10 or iOS 17 and later versions | must |
| A-7 | can be used in English and German; another language can be added without a programmer | must |
| A-8 | shows the arrivals of several houses of an owner | would be good |

Not wanted: making or changing bookings, payments, a program for tablets.

The app reads and writes through our published interface, `booking.example/api/v2`. It needs no server of its own and may use none: the guests' data must not reach anyone else.

## What we get

- the app in the test channel of both stores, under our accounts; we release it ourselves on 1 December
- the source code in our repository, from the first day, with a guide to build and release it
- the tests, which run without your help

## What you get

From the day the contract is signed: access to our test service with made-up guests, a person who answers questions on the interface within a working day, and two hotels that try the first version.

## Dates

| | |
|---|---|
| 2 August | start |
| every other Friday from 13 August | you show us what works, 30 minutes by video |
| 24 September | first version, with A-1 to A-3, for two hotels; we then decide whether to go on |
| 5 November | delivery |
| 19 November | accepted |

We accept the app when each requirement marked "must" was shown to us and two hotels have worked with it for a week without an arrival missing or a guest checked in twice.

## Terms we have in mind

- a fixed price, in three parts: after the first version, on delivery, on acceptance
- all rights to the app and its code are ours; list the components of others you use, with their licences
- faults are corrected free of charge for 12 months
- what you learn of our hotels stays with you
- you may give work to others if you name them in the offer and answer for them as for yourself

Is one of them difficult for you? Say so in the offer. It does not rule you out.

## Your offer

Four pages are enough:

1. how you mean to solve A-2 and A-3
2. each requirement: yes, no, or otherwise, and how
3. the price as a whole and for each part, and A-8 by itself
4. your dates, and what they depend on
5. who does the work, and two apps of yours that work without a network and that we can try

Please send it by **Friday, 16 July, 18:00**. We answer questions until 7 July; all three firms get all questions and answers, without names.

We choose by points: your solution for A-2 and A-3, 40; your two apps, 30; the price, 20; the dates, 10. An offer above 25,000 EUR without VAT we cannot take.
You hear from us on 23 July, with our reasons, whichever way it goes.
````
