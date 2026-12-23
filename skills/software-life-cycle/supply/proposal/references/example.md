# Example of a proposal

Leave out an element whose condition does not hold.
Replace the content with that of the offer at hand.

The answer of a small firm to a request that asked for four pages with five points:

````markdown
# Offer: an app for the arrivals of your hotels

Halden Mobile to Weber Hotel Software, 2027-07-15, version 1. Approved by Ingrid Halden. It holds until 2027-08-13.

**You get the app with A-1 to A-7 by 5 November 2027 for 22,400 EUR without VAT, fixed.**

Your desks should know who arrives, whatever the network does. So we build the part without a network first, and everything else around it.

## 1. Without a network (A-2 and A-3)

The app always shows the list from its own memory, and brings it up to date when it can. So a lost network changes nothing for the desk, except the time shown above the list.
A check-in gets a number of its own on the phone and is put into a queue. When the network is back, it is sent until your service has confirmed this number. Your interface passes such a number on in the header `Idempotency-Key`, by page 14 of its description; that is how a guest is not checked in twice.
Two phones check in the same guest without a network: the first one to arrive counts, and the other desk gets a notice.

## 2. Your requirements

| | | |
|---|---|---|
| A-1, A-2, A-3 | yes | |
| A-4 | yes | measured on phones up to five years old |
| A-5 | yes | also when the app is not opened: the system deletes the data |
| A-6 | **otherwise** | iOS 17 yes. Android from version 11, not 10: the way we delete data for A-5 does not exist in 10. Android 10 would cost 1,900 EUR more |
| A-7 | yes | the texts stand in a file for each language |
| A-8 | can be added | 3,200 EUR, two weeks more |

You get the app in the test channel of both stores under your accounts, the source code with its tests in your repository, a guide to build and release it, and the list of the components of others with their licences.

Not a part of it: changes to your service, and the texts and pictures for the stores, which you give us.

## 3. Price

| | EUR |
|---|---|
| design, tried with two desks | 2,800 |
| arrivals, memory, deleting (A-1, A-2, A-4, A-5) | 7,400 |
| check-in without a network (A-3) | 5,600 |
| languages, both stores (A-6, A-7) | 3,000 |
| tests, guide, handover | 3,600 |
| **together** | **22,400** |

Paid as you ask, in three parts. The faults of the first 12 months are included.

## 4. Dates

| | |
|---|---|
| 9 August | start; on the 2nd we are still on holiday |
| every other Friday from 20 August | we show what works |
| 24 September | first version, with A-1 to A-3 |
| 5 November | delivery |

They rest on this:

- we have access to your test service, the repository and the accounts in the stores by 6 August
- questions on the interface are answered within a working day, as you write; each working day either of these is late moves our dates by a working day
- the interface does what its description says. We have tried three calls on your public test page; they did

The stores look at an app before they admit it, sometimes for a week. We send the first version in September for this reason, and not only the last.

## 5. We

Ingrid Halden builds the app, Tomas Lind the tests and the part without a network. We work for no one else in these weeks for more than a day, and give nothing to others.
Two apps to try without a network: "Trail Log" for hikers and "Stock Round" for shops, both in both stores.

Your terms suit us, with an addition: if you decide after the first version not to go on, we are paid half of the first part.

If you agree, a mail is enough, and we send our remarks on your contract within two days. Questions: Ingrid Halden, 555-0188.
````
