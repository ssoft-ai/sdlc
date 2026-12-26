# Typical retirement request

The example below is the request to retire an old version of the interface of a small web service, an issue with its answer.
Follow its form: what is asked in a sentence, then what goes, why and by when, then who relies on it, then the decision.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# #90: Retire version 1.5 of the Booking API after 30 June 2027

Petr Ivanov, who keeps the service, 2027-01-05. Decides: Olga Smirnova. To be heard: Jana Kovac, for the calendar; Elena Volkova, for support.
Needed by 2027-01-08, since the hotels are to hear of the end together with the news of 2.0.

**Switch 1.5 off on the shared service on 1 July 2027, and remove it about a month later.**

## What goes, what stays

The interface 1.5 on `booking.example`: the way to sign in with a password, `POST /login`, and lists that come in a single piece. With it goes `staging-15`, on which we try corrections of it.
2.0, the bookings and the booking pages stay. Hotels that run 1.5 on a server of their own are not touched; they only get no more corrections.

In use since 2026-12-16, and its passwords for longer than that. Since the decision of 2026-12-17 it is to run beside 2.0 until 2027-06-30, and we have told the hotels it is supported until then. Nothing is promised beyond.

## Why

- We cannot make passwords in programs safe. In 2.0 there are none.
- A list of 40,000 bookings takes up to 20 seconds and slows the others down.
- Every serious fault has to be corrected twice, and tested twice.

## Who relies on it

| | How we know | Can they move? |
|---|---|---|
| the calendar | our own | Jana Kovac: "By the end of April. Not before, February is full." |
| programs of hotels | from what the hotels have told support: 6 of the 24 | most in a day or two, says Elena Volkova; each has to be asked |

Not known: who else reads without our having heard of it. All of them use 1.5 today, so the log does not tell them apart yet. From February on, when 2.0 is there, it will.
Seldom but due: the hotels draw their figures for the year in January. In July nobody does.

## If it stays

18 EUR a month for `staging-15`, about a day of work for each serious fault, and the passwords.

## Other ways

- **Until the end of 2027.** Gives the makers of the hotels' programs more time. I think that they begin when there is a date, not when there is time.
- **Only for the calendar, closed to the hotels.** Saves nothing: it has to be corrected all the same.

## What has to be kept

The log of the requests until 2027-12-31, by the agreement with the hotels. The code and the image stay with the repository.

About 3 days for me and 2 for Elena Volkova, spread over the half year. No money.

> **Jana Kovac, 2027-01-06:** fine with 30 June. We move by 30 April, as I wrote.
>
> **Elena Volkova, 2027-01-07:** for it. One thing against: a cash desk changes its maker's program seldom, and nobody at the hotel knows how it reads our bookings. We find those only when something stops. Could we switch it off for an hour in spring, to see who calls?

**Decision, Olga Smirnova, 2027-01-08: accepted,** as proposed, 1 July. Two versions beside each other for longer help nobody.

- It is switched off only when nobody has used it for a week. If somebody still does, I decide.
- The hour in spring is a good thought: into the plan.
- Petr Ivanov writes the plan by 2027-01-11. Elena Volkova writes to the hotels, first in March.

If a hotel turns up that cannot make it by June, we open this again.
````
