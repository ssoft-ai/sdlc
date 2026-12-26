# Examples of a service management plan

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the service at hand.

The plan a small team runs its service by:

````markdown
# How we run the Booking API

Version 2, 2027-09-06, kept by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-09-08.
Change from version 1 of 2027-02-15: three of us share the night duty, and what we have promised the hotels since 2027-07-01 is taken in.

**Hotels take bookings through us day and night. We act before a promise is broken, and nothing hangs on a single person.**

It covers the service on `booking.example`, in production and on staging. The servers and the network are run by the platform team, the payments by ExamplePay, the calendar by its own team. A hotel with a Booking API on its own server runs it itself; we help it.

## What comes first

The guests' data, then the bookings, then that the service is there, then the day we have named, then new functions: so says "What our customers can rely on". It binds the four of us. Olga Smirnova answers for our keeping to it.

## What we want to reach

| The hotels need | Promised | We act |
|---|---|---|
| guests can book at any hour | 99.5 % of the requests in a month without an error | below 99.7 % |
| no guest waits for a page | half of the answers within 300 ms | above 250 ms for a month |
| help when no guest can book | taken up within 30 minutes, day and night | nobody has answered after 10 minutes |
| an answer to anything else | the next working day | a request is still open at noon of that day |
| nothing is lost for good | back within 4 hours, a day of bookings lost at most | no backup for 26 hours |

Promised in "What you can count on", version 3. How the first two are worked out: "What we measure". The alarms: the runbook.

## Who does what

| What | Set off by | Answers for it | Stands in | Leaves | Told in |
|---|---|---|---|---|---|
| watching the service | the alarms | whoever is on call | Olga Smirnova, after 10 minutes without an answer | a line in the log of the alarms | the runbook |
| failures and problems | an alarm, a report | Elena Volkova; at night whoever is on call | Petr Ivanov | an issue; after a critical one a report | "How we handle problems" |
| requests of the hotels | a mail, a call | Elena Volkova | Nora Lindqvist | the request in the tracker | "How we answer the hotels" |
| changes and releases | the content of a release is closed | Petr Ivanov; Olga Smirnova approves | Elena Volkova; Jonas Weber approves | the approval, the record of the rollout | the release plan |
| backup | each night; on the first Monday of a month one is restored | Petr Ivanov | Elena Volkova | an entry in the runbook | the runbook |
| capacity | the first Monday of a quarter | Petr Ivanov | Elena Volkova | the load beside the plan | "Capacity of the Booking API" |
| protection | the check each night, a notice | Petr Ivanov; Olga Smirnova for access | Elena Volkova; Petr Ivanov for access | an issue | "How we protect the data" |
| the report to the hotels | the third working day of a month | Olga Smirnova | Petr Ivanov | the report | "What we measure" |

Olga Smirnova decides on the service and on this page. Those of us who build it also run it.

## When someone is there

The service runs day and night. We answer hotels Monday to Friday, 08:00 to 18:00.
Beside that one of us is on call for a week, from Monday 08:00 on: Petr Ivanov, Elena Volkova and Nora Lindqvist in turn. The roster stands in our calendar for three months ahead. A week of it brings a day off.

- One of the three is away: the other two take turns.
- Two are away: the third has the duty for two weeks at most. For any longer we engage a firm that answers at night, 1,500 EUR a month; Olga Smirnova asks for it on the first day.

**Why not the firm from the start.** We weighed it in February by its cost and by what it can repair. It knows only what stands in the runbook.

## What we need for it

- **People:** three who have carried out each section of the runbook on staging, and two who know the payments. We have both.
- **The platform:** three instances and the database in North, the empty space in South. The instances cost 105 EUR a month, the space 12 EUR. Jonas Weber grants the money each January.
- **Information:** the board "Booking", the runbook and its printed copy, the telephone numbers of the hotels.

**What limits us:** we are few, and the company runs everything on its own platform. So nothing we run may need someone awake at night, and nothing may need a server of its own.

## When it does not run as usual

| | From when | Until | Decides |
|---|---|---|---|
| the pages say "Please call the hotel" | no better after 15 minutes, or a backup is restored | a test booking goes through | whoever is on call; Olga Smirnova, where bookings are lost |
| programs that read bookings wait | more requests than the instances carry | fewer again | the gateway, by itself |
| we run in South | North will not be back within 2 hours | North is back, then on a Tuesday | Olga Smirnova; not reached within 15 minutes, Elena Volkova |

The steps: the runbook, and "If the Booking API is gone".

## What goes in, and when

A release goes in when its criteria are met and Olga Smirnova has approved it. Work that interrupts the service is done on a Tuesday from 04:00, and the hotels hear of it a week before.
From 19 December to 10 January only what cannot wait goes in. When fewer than 99.7 % of the requests are answered in a running month, nothing goes in until we know why.

## Who we work with

| | Tells us | Hears from us | Reached at |
|---|---|---|---|
| the platform team | work on its servers a week before, a failure at once | when we need more than we have | `#platform`; at night 555-0160 |
| the calendar team | a date in danger, the same day | each change of an answer it reads, before the release | `#calendar`, 555-0133 |
| ExamplePay | notices, read by Petr Ivanov each Monday | nothing regular | its help page |

## What could go wrong

- **ExamplePay changes something, and we read it too late.** A payment that fails raises the same alarm as any other error, and two of us can look into it.
- **The load grows faster than planned.** The board raises an alarm at 80 requests a second, before two instances are full.

## Who hears from us

The hotels: the report each month, a failure within the hour, work a week before. Jonas Weber: the same week, when a promise is missed. All of us: `#booking`.

## Is it good enough?

On the first Monday of a month we go through the figures, the alarms and what the hotels asked for. Each February we ask the hotels. What should change becomes an issue with the label `how-we-work`, and Olga Smirnova decides.
Petr Ivanov reads this page again each January and after each critical failure. It holds until another takes its place.
````

The plan by which the same company brings a further service into use:

````markdown
# The arrivals app becomes a service of ours

Version 1, 2027-10-25, by Olga Smirnova. In force by the decision of Jonas Weber of 2027-10-27, with the time and the money below. Petr Ivanov, Elena Volkova and Nora Lindqvist have agreed to their parts.

**From 2027-12-01 every hotel on version 2 can use the app, and we help with it as with everything else.**

Building it stands in "An app for the arrivals", and is the work of Halden Mobile. This page is about the time from the acceptance on. From 2028-03-06 on "How we run the Booking API" covers the app, and this page ends.

## What the hotels get

The arrivals of today and the 7 next days on the phone of the desk, and checking in, both also when the network of the house is down. What it has to do stands in "Arrivals app, requirements".
They pay nothing more for it. Whoever does not want it notices nothing; the mail with the arrivals goes on each evening.

**It has worked** when the 11 hotels that asked for it use it on most days of February 2028. The gateway counts which hotel's app has read the arrivals.

## Who runs it

| | | Stands in |
|---|---|---|
| Petr Ivanov | keeps the app up and releases it by the runbook, about 3 days a quarter | Nora Lindqvist |
| Elena Volkova | helps the hotels, Monday to Friday, 08:00 to 18:00 | Nora Lindqvist |
| Halden Mobile | corrects faults until 2028-11-19; one that stops a desk within 2 working days | we ourselves: the code and the guide are ours |
| Olga Smirnova | decides on what changes, and speaks with Halden on the contract | Jonas Weber |

What comes first here: that no guest is checked in twice, then that the list is there. At night nobody is called for the app, as the desk has the mail of the evening.
We looked at having Halden help the hotels itself. Then a hotel would have to know whose fault something is before it calls.

We act when no app has read arrivals for an hour by day, or when two hotels report the same fault.
Until 2028-03-06 only corrections go into the app, each approved by Olga Smirnova.

## What it costs

12 days of Petr Ivanov a year, about 2 hours a month of Elena Volkova, 120 EUR a year for the accounts in the stores.

## Steps

| By | What | Who |
|---|---|---|
| 2027-11-19 | the app is accepted, or not | Olga Smirnova |
| 2027-11-22 | sent to both stores, whose look at it can take a week | Petr Ivanov |
| 2027-11-23 | the app shown to those who help, an hour | Petr Ivanov |
| 2027-11-26 | a version built and put into the test channel by the guide alone | Nora Lindqvist |
| 2027-11-30 | **taken into use, or not** | Olga Smirnova |
| 2027-12-01 | in both stores; a mail to the hotels | Petr Ivanov, Elena Volkova |
| 2028-03-06 | looked at: who uses it, what they asked, what it took | Olga Smirnova |

Taken into use when it is accepted by "Is the arrivals app what we ordered?", both stores have admitted it, the version of 2027-11-26 was built without a question, and the pages below are changed. Otherwise the two hotels that try it go on with it, no other hotel is told, and Olga Smirnova names a new day.

## What else has to change

| | | Who | By |
|---|---|---|---|
| "Help with the Booking API", "How we answer the hotels" | the app, with what to send us: the phone, and the time shown above the list | Elena Volkova | 2027-11-26 |
| the runbook | how a version is released, and how it is taken back | Petr Ivanov | 2027-11-26 |
| "How we protect the data" | names of guests on phones of the hotels, for a day after the departure at most | Olga Smirnova | 2027-11-26 |
| "What we offer hotels" | a new entry | Elena Volkova | 2027-11-30 |
| "What you can count on", the agreement with the hotels | nothing: we promise no figures for the app, and its help page says so | - | - |

## What could go wrong

| | So |
|---|---|
| A phone with names of guests is lost | the hotel withdraws its key on its page, and the app reads nothing more |
| The app disturbs the Booking API | 30 hotels with three phones each that ask every 5 minutes make less than a request a second, and an instance carries 45 |
| After a failure all check-ins arrive at once | the gateway lets 3 a second in for each hotel; the others wait in the app |
| A new Android or iOS breaks the app | Petr Ivanov tries it on the test version of each, in summer |
| A new version of the Booking API breaks the app | each release is tried with the app on staging first |

Olga Smirnova tells Jonas Weber on Mondays how the steps stand, until 2027-12-06. He decides on a change of this page.
````
