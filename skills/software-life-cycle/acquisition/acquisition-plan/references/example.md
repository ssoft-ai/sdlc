# Example of an acquisition plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The plan for an app a small team has built by someone else, kept beside the project plan:

````markdown
# An app for the arrivals

2027-06-21, version 1. Olga Smirnova. In force by the decision of Jonas Weber of 2027-06-23.

**We have a small phone app built by another firm, for 25,000 EUR at most, ready for the hotels on 2027-12-01.**

## Why

When the network of a hotel is down, the desk does not know who arrives. Hotels work by the mail of the evening before, which misses the bookings of the day. 11 of our 30 hotels have asked for the arrivals on their phones. The desks and the housekeepers would use the app. Without it they go on with the mail.

What it has to do stands in "Arrivals app, requirements", A-1 to A-7. The app reads and writes through version 2 of the Booking API; nothing in our service changes. It runs on the phones of the hotels.

## Ways

| | Cost | Speaks for it | Speaks against it |
|---|---|---|---|
| an app at hand; we looked at two on 2027-06-14 | 9 EUR a month for each hotel | there tomorrow | both copy the guests to servers of their own, which each hotel would have to agree to; neither can check a guest in |
| we build it | about 10 weeks of Petr Ivanov, 20,000 EUR | we know the service | none of us has built an app for a phone; the work for 2.3 would wait until winter |
| **another firm builds it** | 18,000 to 25,000 EUR, by a talk with two firms on 2027-06-17 | people who do this daily | we depend on them; about 12 days of our own time |

We take the third. The apps at hand fail at the guests' data, and our own time is what we have least of.

## From whom

We ask three firms: Halden Mobile, Brightpath and Studio Nord. Each has published an app that works without a network.
We choose by points: how they mean to solve A-2 and A-3, 40; two apps of theirs, tried by Elena Volkova, 30; the price, 20; the dates, 10. An offer above 25,000 EUR is out.

A fixed price, paid in three parts, since the requirements are small and clear.

## Who does what

The firm designs, builds and tests, in steps of two weeks. We accept, release and maintain. Olga Smirnova speaks with the firm on the contract, Petr Ivanov on the interface. Jonas Weber decides on the money.

## Steps

| Until | What | Who |
|---|---|---|
| 06-28 | the request goes out | Olga Smirnova |
| 07-16 | the offers are in | the firms |
| 07-23 | the firm is chosen; each gets our reasons | Olga Smirnova, Elena Volkova |
| 08-02 | the contract is signed | Jonas Weber |
| every other Friday from 08-13 | the firm shows what works, 30 minutes | Petr Ivanov, Elena Volkova |
| 09-24 | first version for two hotels; we decide whether to go on | Olga Smirnova |
| 11-05 | delivery | the firm |
| 11-19 | accepted, or not | Olga Smirnova |
| 12-01 | in the stores | Petr Ivanov |
| 2028-11-19 | the contract ends, 12 months after the acceptance | Olga Smirnova |

## Acceptance

Each requirement is tried by us, and two hotels work with the app for a week. All of A-1 to A-7 have to be met. Petr Ivanov writes the acceptance plan by 10-18.

## Afterwards

The code and the accounts in the stores are ours from the start. The firm corrects faults for 12 months; it is a part of the price. From then on Petr Ivanov maintains the app, about 3 days a quarter. Support helps the hotels with it as with everything else.

## Money

| | EUR |
|---|---|
| the firm | 25,000 at most |
| accounts in the stores, the first year | 120 |
| four phones to try it on, bought by Petr Ivanov by 11-01 | 1,100 |
| **together** | **26,220** |

Without VAT. The accounts by the price lists of both stores, the phones by an offer of our dealer, both of 2027-06-18.

Granted by Jonas Weber on 2027-06-23. Our own 12 days are not in it, nor the 3 days a quarter afterwards.

## What could go wrong

- The firm gives up. The code stands in our repository from the first day, and we pay only for parts that work.
- Checking in without a network goes wrong. It comes first, and is seen by 09-24.
- Petr Ivanov is needed elsewhere. Elena Volkova can answer the questions of the firm on the interface.
````
