# Typical system requirements specification

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# Self check-in at the hotel Lindenhof: what the system has to do

Version 1.1, baselined on 12 April 2027. Parts, tests and the stakeholder requirements ("St") are linked in the tracker.

A guest who arrives after 22:00 gets the key without a receptionist. Nobody may be left outside (F-2, X-1 to X-3). It takes no bookings or payments.

Without a "must" it is not accepted.

## What belongs to it

The terminal with screen, reader for identity cards, key dispenser and program, the receptionist who fills it, and the person who answers at night.

| Neighbour | What passes | Set by |
|---|---|---|
| Booking API | bookings in, arrivals out | its "Interface 2.0" |
| Locks | the key cards | their maker |
| Hotel | 230 V, network, telephone line | the hotel |

## Checking in

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| F-1 | Whoever booked gets the key to that room, after midnight too | must | St-1 | test in the workshop |
| S-1 | Nobody else gets that key | must | St-7 | the same test, by a stranger knowing the name |
| F-2 | A guest whose booking is not found talks to a person within 2 minutes | must | St-4 | 20 night calls |
| P-1 | 9 of 10 guests have the key within 90 seconds of the first touch | must | St-1 | trial at the hotel with 40 guests |
| H-1 | A guest can use it standing or from a wheelchair | must | St-2 | the same trial, 4 in wheelchairs |

## At the entrance

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| E-1 | It works from -20 to 40 °C | must | St-4 | a day at each limit in a climate chamber |
| D-1 | Nobody can touch a live part, with the housing wet or open | must | St-7 | spray test, electrician's inspection |
| O-1 | A receptionist fills in 40 cards in 5 minutes, once shown how | should | St-5 | two receptionists try it |

## When something fails

| | Requirement | | From | Shown by |
|---|---|---|---|---|
| X-1 | Without the network it checks in the arrivals known at 22:00 | must | St-4 | test with the network cut |
| X-2 | After a power cut it is ready within 5 minutes | must | St-4 | power cut at each step of a check-in |
| X-3 | When it can give no key or make no call, the screen shows a number to call before a guest begins | must | St-4 | dispenser emptied, line cut |
| X-4 | Once the network is back, it reports the arrivals of X-1 | must | St-4 | as X-1 |
| X-5 | A power cut leads to no second key | must | St-4 | as X-2 |

## What it rests on

Somebody of the hotel answers at night, agreed until the end of 2027; then F-2 needs another answer.
````
