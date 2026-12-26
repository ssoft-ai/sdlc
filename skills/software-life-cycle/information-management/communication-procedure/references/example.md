# Typical communication procedure

The example below is the procedure of a team that runs a small web service for hotels, kept as a page beside its other rules.
Follow its form: what the communication is to bring about, then who hears what, when and from whom, first outside and then inside, then how it is done and what happens when it fails.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Who hears what from us

Booking API. Version 1, 2027-06-28, in force from 2027-07-01 by the decision of Olga Smirnova. Written by Elena Volkova; Jonas Weber, Petr Ivanov, Nora Lindqvist and Jana Kovac have agreed to their parts.

**No hotel learns from a guest that we have a failure. No one of us learns from a hotel what another of us has promised it.**

In the survey of February two hotels wrote that they get mails which do not concern them. In April a hotel heard a date from support that Petr Ivanov did not know. Whether this page helps we see in the next survey, and by the complaints.

## The 30 hotels

| They hear | When | By | From |
|---|---|---|---|
| no guest can book | within the hour, every 2 hours after that, and when it is over | mail; `booking.example/status` shows it at once | support; at night whoever is on call |
| someone may have seen data they should not | within the hour; once more when it is over | telephone, then mail; only the hotels concerned | support, then Olga Smirnova |
| work they could notice | a week before | mail | Elena Volkova |
| a new version, or the end of one | before it comes; the end four months before | mail, with what they have to do | Elena Volkova |
| what we have reached | by the third working day of each month | mail | Olga Smirnova |
| five questions, and what we make of the answers | February, March | mail | Elena Volkova |

All but the second and the last are promised in "What you can count on", version 3; the second is in "How we protect the data". When a mail and the status page differ, the mail counts.
In German or English, as the hotel has chosen. Another of us reads each mail to all hotels before it goes, except that of a failure: it goes at once, from the text that lies ready beside the runbook.

**Their questions** go to support@booking.example, and are answered by the next working day; at night 555-0140. How, says "How we answer the hotels".
**A date or a price** a hotel hears only from Olga Smirnova, or from Elena Volkova once Olga Smirnova has said yes.

## Others

| | They hear | When | By | From |
|---|---|---|---|---|
| calendar team | a change of the interface they use | before we decide on it; they answer within two working days | `#calendar` | Petr Ivanov |
| platform team | a release, more load, work on the database | the day before | `#platform` | Petr Ivanov |
| Jonas Weber | a missed goal, a complaint, anything about guests' data | the same week; guests' data the same day | talk or call | Olga Smirnova |
| ExamplePay | an error on their side | the same day | their portal, our account is in the vault | Petr Ivanov |

## We ourselves

| | For | Who | How long | Led by | Leaves |
|---|---|---|---|---|---|
| each morning, `#booking` | where someone needs help | all four | a line | - | - |
| Monday 09:00 | what moves this week, the risks | all four | 20 minutes | Petr Ivanov | the tasks in the tracker |
| first Monday, 10:00 | problems, figures, actions, our own rules | all four | an hour | Elena Volkova | issues and the register of actions |
| third Monday of January, April, July and October | the goals and what we share | Olga Smirnova with Jonas Weber and Jana Kovac | an hour | Jonas Weber | the board "Quality" |

What is decided in a talk or in `#booking` counts once it stands in the issue. Whoever asked for it writes it there the same day.
The talk of Wednesday is gone: in May nobody could say what it was for.

## Addresses

`files/hotels` holds for each hotel its manager, a person for the desk, mail, telephone, language, and which mails it wants beside those everyone gets. All other lists are made from it: the mailing list each night, the printed one in the red folder each quarter.
Elena Volkova keeps it. A hotel comes onto it with its contract, and is taken off, with its names, a month after the contract ends. In January and July she asks every hotel whether its entry still holds.

## Who may use what

| | |
|---|---|
| mailbox support@ | Elena Volkova, Petr Ivanov, Nora Lindqvist |
| mail to all hotels, `status` | the same, and Olga Smirnova |
| `files/hotels` | all four; the platform team keeps the backup and does not open it |
| `#booking` | everyone in the company reads; so no names of guests and no keys |

A hole in our service that is not closed yet is told to Olga Smirnova and Petr Ivanov by telephone, and to nobody else.

## When it does not arrive

- A mail comes back: Elena Volkova calls the hotel the same working day and corrects `files/hotels`.
- Our mail does not work: from the address of the company, which runs elsewhere. That does not work either: by telephone, with the list in the red folder.
- A hotel that has to do something has not answered after two weeks: a call.
- One of us waits for an answer for more than a working day: ask Olga Smirnova. She is away: Petr Ivanov.

Elena Volkova is away: Petr Ivanov does her part, and until the end of July Nora Lindqvist helps.

## What we keep

Mails with the hotels for 3 years, by the agreement, in the mailbox. For a mail a hotel has to act on: who got it, when, and what they answered, in `records/told/`. Of a call, a note in the request, when something was promised or asked. `#booking` is deleted after a year.
````
