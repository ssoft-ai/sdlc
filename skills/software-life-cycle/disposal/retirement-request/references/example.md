# Typical retirement request

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# #93: Switch off version 1.5 of the Booking API on 1 July 2027

Petr Ivanov, who keeps the service, 5 January 2027. Olga Smirnova decides, by 8 January: the hotels are to hear of the end together with the news of version 2.0.

## What goes, what stays

The interface 1.5 on `booking.example`, with its sign-in by password, and the test system `staging-15`, which serves it alone. In use since 16 December 2026; the hotels were told that it is supported until 30 June 2027.

Version 2.0, the bookings and the booking pages stay. A hotel that runs 1.5 on its own server can go on, without corrections. The log of the requests is kept until 31 December 2027, by the agreement with the hotels, in the archive, where Petr Ivanov can read it.

## Why

- Passwords stored in the hotels' programs cannot be made safe; 2.0 has none.
- Each serious fault has to be corrected and tested twice, about a day more each time.
- `staging-15` costs 18 EUR a month.

## Who relies on it

| | How we know | Instead | Can move by |
|---|---|---|---|
| the calendar | our own | 2.0, from February | 30 April, says Jana Kovac |
| programs of 6 of the 24 hotels | they told support | the same | a day or two of work each, says Elena Volkova; not yet asked |

Not known: who else reads our bookings. Until February everybody uses 1.5, so the log does not tell them apart; after that it does.

## What speaks against it

- A cash desk changes its program seldom, and nobody at the hotel knows how it reads the bookings. We would find it only when it stops. We propose to switch 1.5 off for an announced hour in May.
- We could keep 1.5 until the end of 2027. That gives the makers more time, but they begin when there is a day, we think, and the passwords stay for as long.

## Decision

**Accepted** by Olga Smirnova on 8 January 2027, for 1 July: two versions beside each other for longer help nobody.

- It goes only when nobody has used it for a month; otherwise she decides again.
- Petr Ivanov writes the plan by 11 January, with the hour in May. Elena Volkova writes to the hotels, and asks the six by when they can move.
````
