# Typical service requirements

The first example is what three hotels ask of a service they pay together, the second a short list for a service bought on published terms.
Follow the form of the one nearest to the work: what the service is for and where it ends, then each requirement with its number and how it is shown met, then what each side does for it.
Leave out an element whose condition does not hold.
Replace the content with that of the service at hand.

````markdown
# Someone on the phone at night, from 2028 on

For the hotel Lindenhof and two other houses. Version 1, 2027-09-06, written by Lena Brandt with the manager of the Lindenhof.
Agreed by the managers of the three houses on 2027-09-10. The offers are asked for by it.

**From 22:00 to 06:00 nobody is at the desk. A guest who does not get in then speaks to a person who helps from afar.**

The agreement we have ends with 2027. At the Lindenhof the guests check in at a terminal, which connects them with this person when it cannot help. At the two other houses they call the number at the door.
We see that it serves when in a month no guest with a booking stays outside.

**In it:** taking the call, finding the booking, helping the guest to the key.
**Not in it:** new bookings, changes of a room, complaints; they wait for the desk. Repairing the terminal.

**How much.** From June to August 2027 there were 138 calls in 92 nights: 1 or 2 a night, 9 at the most, and never more than two at once.

## What it has to do

Must: without it we do not take the service. Should: counts when offers are compared.

| | Requirement | | Why | Shown by |
|---|---|---|---|---|
| T-1 | A person takes each call from the terminal or the number at the door, finds the booking, and lets the terminal go on or gives the code of the box beside the door | must | nobody else is awake | trial calls |
| T-2 | A guest without a booking hears which hotels near by are open at night, from our list | should | nobody is to stand there without a word | trial calls |
| T-3 | By 06:30 the desk has a line for each call: when, what it was about, how it ended | must | the desk has to know who is in the house | the lists of the first week |
| P-1 | In a month 9 of 10 calls are taken within 20 seconds, and each within a minute | must | the guest stands in the cold | the list of the month, against our own calls |
| P-2 | Two calls at once are both taken by a person | must | it happens about once a week | two trial calls at once |
| P-3 | German and English at any hour | must | a quarter of the guests speak no German | trial calls |
| H-1 | Every night from 22:00 to 06:00, holidays included, from 2028-01-01, 00:00 on | must | today's agreement ends in the middle of that night | the roster for January, by 2027-12-15 |
| S-1 | A guest gets a key or a code only when they name who booked, the nights and the price, all three right. The person on the phone names no guest first | must | anyone can call from the street | a trial call by someone who knows a name only |
| S-2 | Whoever answers has an access of their own, and sees the arrivals of the night only | must | the names of guests are not for everyone | the list of accesses |
| S-3 | Nothing of a guest stays with the provider for longer than a week | must | we have promised it to our guests | a word in the contract; we may look |
| F-1 | When the provider cannot answer, the call rings at the manager of the house within 2 minutes. The provider tells them at once, and answers again by 22:00 of the next evening | must | someone has to answer | tried once before the start, then each half year |
| F-2 | When the bookings cannot be read, the person works by the list of the evening | must | it happens a few times a year | a trial call with the list only |
| Q-1 | Each person who answers has been shown the terminal and the door of each house | must | they see nothing from afar | the names with the days, before the first night |

Which telephone system the provider uses, and where its people sit, is its own matter.

## What each side does

| The provider | The hotels | Weber Hotel Software |
|---|---|---|
| answers, writes the lists, puts someone in for whoever is ill | send the list of the evening by 22:00, tell of a changed code the same day | gives each person an access within 2 working days, and ends it on the last day |
| trains its people, with us for the first time | show the house, an hour for each group | shows the terminal, and tells a week before when it changes |
| names a person who can be reached by day | name one for all three houses: the manager of the Lindenhof | names Lena Brandt |

## Keeping in touch

By mail or phone between the two persons named; an answer within a working day. A complaint of a guest goes to the hotel, and the provider says within 2 working days what happened.
By the third working day of a month the hotels get a list for each house: the calls, the time until each was taken, and how many guests did not get in.
Twice a month a hotel calls at night without saying so before. When a "must" is missed twice in a month, the two persons speak within a week about what changes.

## Beginning and end

Each Friday until the start the provider writes to the hotels how far it is.
In December the new person sits beside the one of today for two nights. Before that, ten trial calls at night with made-up guests; all "must" have to be met.
At the end the accesses are closed on the last day, and the lists go back to the hotels. We want to be able to leave with three months' notice.

## Limits

The line and the numbers of the houses stay. The hotels want to pay together no more than today.

## Open

May the person sell a free room to someone without a booking? The manager of the Lindenhof asks the two others by 2027-09-20. Until then: no.
````

The list for a service that is bought on the terms its provider has published:

````markdown
# What we ask of whoever sends our mails

Elena Volkova, 2027-09-27. Agreed by Olga Smirnova on 2027-09-29. For the trial of another provider in October, and for the talks with the one we have.

It sends the confirmations to guests and the list of arrivals to the hotels each evening at 22:00: about 900 mails a day, 2,000 at the most, by our board from June to August. When it fails, the hotels have no list at night. The texts are ours.

| | It has to | Shown by |
|---|---|---|
| M-1 | deliver 95 of 100 confirmations within a minute, and each list by 22:15 | our board, for a month |
| M-2 | take our mails in 99.9 % of the minutes of a month | our board; its figures of the last year |
| M-3 | tell us of a failure within 15 minutes, and have someone who answers at night | its terms; a call at night |
| M-4 | keep a mail for 30 days at most, and use an address for nothing else | its terms; the report of its auditor |
| M-5 | give us our data in a form others can read, and let us go within three months | the data read out once |
| M-6 | send us its figures each month | the first month |

We keep the addresses right, and tell a week before when we expect more than 2,000 a day. Elena Volkova speaks with it.
Without M-1 to M-5 we do not take it. What its terms leave out is asked of it in writing, and stands beside the point.
````
