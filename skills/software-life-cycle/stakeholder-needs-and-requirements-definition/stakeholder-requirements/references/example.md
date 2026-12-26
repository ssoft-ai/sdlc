# Example of stakeholder requirements

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A story with the requirements it brings, kept as an issue:

````markdown
# Let a guest move a booking (#71)

A guest whose plans change can move the booking to other days, **so that** the room is not lost while they cancel and book again.

Asked for by Olga Smirnova on 2026-12-03, after five hotels had told of guests who lost their room that way.
High: each such guest is angry at the hotel.

**BR-14 A guest can move a booking to a free slot.**

- A booking for 10 to 12 March is moved to 17 to 19 March: the guest sees the new days at once, and the hotel sees them in its list.
- The new days are taken: the guest is told so, and the old booking stays as it was.
- The stay has begun: it cannot be moved; the page says to ask the hotel.

**BR-15 A moved booking is neither lost nor doubled.**

- Two guests move to the last free room at the same time: one gets it, the other keeps the old booking.
- The connection breaks while moving: afterwards there is the old booking or the new one, not both and not none.

Not included: the price of a moved booking, which is #74.

Agreed by Olga Smirnova on 2026-12-04, with the words "the stay has begun" added by her.
````

The set of a small new system, a terminal at which hotel guests check in by themselves:

````markdown
# What we ask of the self check-in terminal

Version 2, 2027-03-29. Agreed on 2027-03-31 by the manager of the hotel Lindenhof, two receptionists, the person on the phone and Jonas Weber.
Change from version 1: St-7, after a talk about who can reach the terminal.
How a night with it goes: "How guests will check in at night", version 2.

For the guests who arrive late, the receptionists, the person on the phone at night and the manager of the hotel.
All but St-3 are needed before the hotel accepts it; St-3 can follow.

| | We need | Because | Met when | From |
|---|---|---|---|---|
| St-1 | A guest with a booking gets the key at night without a receptionist, soon after arriving | the reception is empty from 22:00 to 06:00 | in a trial with 40 guests, 9 of 10 have the key within 2 minutes by themselves; one comes after midnight, three come together | the manager |
| St-4 | Whatever fails, a guest is not left outside | a guest at the door at 2:00 has nowhere to go | with the line, the power, the dispenser and the payment cut off in turn, each guest gets a room or a person on the phone | the manager; the person on the phone |
| St-7 | Nobody else gets into a room, learns who stays with us, or is hurt | it stands at the street | a stranger with only the name of a guest gets nothing; the card read leaves no trace; the certificate for outdoors is there | the manager; inferred from the place, and agreed |
| St-6 | It fits the house: the locks and the line stay, the way to the door stays free | new locks cost more than the terminal | it stands at the entrance beside the way, its keys open the rooms, and the certificate of its maker holds for the cold and the heat there | the manager |
| St-2 | Any guest of ours can use it | a quarter speak no German; some use a wheelchair | a guest from abroad and a guest in a wheelchair check in alone | the receptionists |
| St-5 | The receptionists look after it beside their work | they are alone in the evening, and new ones come each summer | a new one fills and cleans it after half a day | the receptionists |
| St-3 | The bill is paid on arrival | half of the bills are open when guests come | a guest pays at the terminal, and the desk sees it in the morning | the manager |

**By this we will see that it serves.** St-1: 9 of 10 guests have the key within 2 minutes by themselves. St-4: no guest is left outside. Both are counted in the trial with 40 guests.

**Limits.** The bookings are in the Booking API, and payments go through ExamplePay, by the contract of the hotel. The manager asks for it before the winter of 2027.

**In conflict.** St-3 and St-4, when a payment fails at night: the guest gets the key, and the bill waits until the departure. Decided by the manager on 2027-03-24.

**Declined.** St-8, drinks sold at the terminal, asked for by the manager: they make the queue longer at the time St-1 is about. Decided by Jonas Weber on 2027-03-24; the manager accepts it.

Answered by the system requirements, 1.1.
````
