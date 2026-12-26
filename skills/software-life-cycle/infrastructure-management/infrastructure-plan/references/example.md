# Typical infrastructure plans

The first example below is the plan of a small company for a year: where its servers and its workshop are to go, by which principles, and what is done now.
Follow its form: what is to be better, how it stands, the principles, then what is set up, how nobody gets hurt, the steps and the cost.
The second is the move of a small open project to another service, in an issue.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# What we work with in 2028, and where it is to go

Weber Hotel Software. Version 1, 2028-01-24, by Petr Ivanov, with Marek Dahl for the servers and Lena Brandt for the workshop.
In force by the decision of Jonas Weber of 2028-01-26, with the 1,378 EUR it asks for. Olga Smirnova and Jana Kovac read it before.

**From 2028-03-01 we build in two places, so that no single machine stops us. By 2028-02-04 the workshop has room for two terminals.**

It covers what we develop, build and try with: build servers, repository host, workshop, notebooks. The servers our service runs on stand in "How we run the Booking API", how much they carry in "Capacity of the Booking API".

## How it stands

| | Good | Not good |
|---|---|---|
| `build-1`, a server of ours in the data centre North | fast enough, and with room | the only one, five years old in March; its power supply burnt on 2028-01-11, and we stood still until the next afternoon |
| its settings | - | made by hand; only Petr Ivanov knows them all |
| repository host, tracker, registry | run on the platform, backed up each night | - |
| workshop | dry, warm, lockable | a single bench, on which the terminal for trials stands; a second one cannot be put together |
| notebooks | none older than four years | - |

## Where we want to go

1. **Everything can be set up anew from a repository,** by someone who did not make it.
2. **A device of our own only where a hand has to touch it:** the workshop, the notebooks. Everything else runs on the platform. So `build-1` is not replaced when its time comes.
3. **What stops everyone is there in two places,** or we have written down how we work without it.
4. **One tool for one job.** A new one comes when an old one goes.

By the end of 2029 none of our products is built on a device of ours.

## The second place to build

What it has to do stands in "What our build servers have to do", B-1 to B-11.

| Weighed | Costs | |
|---|---|---|
| another server of ours | 1,900 EUR once | against 2; and somebody has to drive to it |
| a firm builds for us | about 90 EUR a month | our signing key would lie with it; above the limit of 50 |
| **on the platform, in South** | 38 EUR a month | set up from a repository, 40 km from `build-1` |

| `build-2`, as planned | |
|---|---|
| Runs on | the platform in South: 4 cores, 16 GB, 200 GB |
| Does | the same as `build-1`, two jobs at a time; `build-1` does four |
| Programs | Docker 27.3, the runner of the repository host; nothing else |
| Settings | repository `build-config`, for both machines |
| Gets in | nobody from outside; the platform team, with their own accounts |

Both take jobs from the same queue. When one is gone, the other goes on by itself, only slower.
There is nothing on them that would have to be backed up. The repository host is.

## The workshop

20 m2, on the ground floor behind the office; Lena Brandt and Jonas Weber have the key.

| | Now | From 2028-02-04 |
|---|---|---|
| wall with the window | bench 1, the terminal for trials | the same |
| wall opposite | shelves | bench 2, bears 150 kg; there the second terminal is put together |
| corner by the door | - | the shelves; the trolley |
| 230 V | a circuit for all, 16 A | a circuit for each bench, each with its own switch by the door |
| network | a cable, with a router that plays the hotel | a cable for each bench |

It stays between 15 and 25 degrees; the oven stands beside the door and is off when nobody is there.
Lena Brandt has asked for a lamp with a magnifier, as she solders small parts.

## So that nobody gets hurt

| Danger | So | Who |
|---|---|---|
| 230 V in an open housing | the bench is switched off at the door before a housing is opened; tried under power only with a second person in the room | Lena Brandt |
| a housing weighs 38 kg | it is moved with the trolley, or by two | whoever moves it |
| fumes from soldering | by the open window, never while others work in the room | whoever solders |
| fire | an extinguisher for electrical fires beside the door | Jonas Weber |
| someone new does not know this | Lena Brandt shows it to everyone before they work there the first time | Lena Brandt |

Our insurance asks that an electrician looks at the circuits once a year: in March, Lena Brandt sees to it.
Boards and batteries go to the collection of the town, disks to the company's IT.

## Where things stand, and whom to call

| | There | Way in |
|---|---|---|
| North | `build-1`, the backup server | Marek Dahl; with a visitor told a day before, 555-0160 |
| South | `build-2` | nobody has to go there |
| workshop | what the terminals are made of and tried with | Lena Brandt, Jonas Weber |

Parts for `build-1` go to North by the dealer, Ferrant Computers, 555-0183. Marek Dahl unpacks and looks at them there, and puts them into our cabinet.
How the second terminal gets to its hotel stands in the plan of that project.

## Steps

| By | What | Who | Days | It is done when |
|---|---|---|---|---|
| 01-31 | a power supply and a disk for `build-1` in the cabinet in North | Marek Dahl | 0.5 | both listed |
| 02-04 | bench 2, trolley, circuits | Lena Brandt, an electrician | 1.5 | the electrician has measured both circuits |
| 02-11 | the settings of `build-1` in `build-config`, and the page how a machine is set up | Petr Ivanov | 2 | nothing on `build-1` differs from it |
| 02-18 | `build-2` set up from it | Marek Dahl | 2 | it builds the Booking API |
| 02-24 | wiped, and set up anew by the page alone | Nora Lindqvist | 1 | within 2 hours, without a question |
| 02-25 | all products built on `build-2` since 02-18, but for the hours of 02-24 | Petr Ivanov, Jana Kovac, Lena Brandt | 2 | the same tests pass as on `build-1` |
| 02-29 | `build-1` switched off for an hour by day; everyone hears it the day before | Marek Dahl | 0.5 | building goes on |
| 03-01 | both in use, the page "Where and with what we build" changed | Petr Ivanov | 0.5 | Jonas Weber has accepted it |

The terminal needs the workshop from 2028-02-07 on, and all of us a second place to build before 2028-04-10.
Until 02-29 we can go on with `build-1` alone, as today. If the week of trial shows a fault, we have until 2028-03-31 to correct it.

## Cost

| | EUR | From |
|---|---|---|
| `build-2`, February to December, 11 months of 38 EUR | 418 | price list of the platform |
| power supply and disk, to keep | 250 | offer of Ferrant Computers, 2028-01-14 |
| bench, trolley, circuits, lamp | 710 | offers of 2028-01-18 |
| **together** | **1,378** | |

And 10 days of work. From 2029 on it is 456 EUR a year.

## What could go wrong

- South is too slow. Marek Dahl measures it by 02-18. Then `build-2` moves to North, into another room than `build-1`.
- The electrician comes late. Then the second terminal is put together on bench 1, and the one for trials waits.

## Afterwards

Marek Dahl looks after the build servers, Lena Brandt after the workshop, both by the page "Build servers and workshop: due and done".
On Mondays Petr Ivanov writes into `#platform` how the steps stand. Jonas Weber decides on changes.
On 2028-07-17 we hold the principles against what has come since, and in January 2029 there is a new plan.
````

````markdown
# Move from the old wiki to pages in the repository (#61)

Accepted by Marta, 2027-05-03. The host of the wiki closes on 2027-08-31.

**Why pages here:** they are changed and reviewed with the code, and nothing new has to be looked after. A new wiki elsewhere would be another account for everyone.

- [x] by 05-16: five pages moved by hand, to see what gets lost. *The pictures; Sanne has a script for them* - Ivo
- [x] by 06-06: all 43 pages in `docs/`, the wiki closed for writing on the same day - Sanne
- [x] by 06-13: the links in the README and in open issues lead to `docs/` - Ivo
- [ ] 08-15: a last copy of the wiki as a file in the release `wiki-archive`, then the account is closed - Marta

Until 08-15 the wiki can still be read, and says at the top where to go. We can go back until 06-06.
Costs nothing, about 4 days. Sanne looks after `docs/`.
````
