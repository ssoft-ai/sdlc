# Typical infrastructure requirements

The first example below is what a small company asks of the servers it builds its products on, after the only one had failed.
Follow its form: what it is for and why now, what is to be made, then the requirements with the reason and the proof of each.
The second is what was asked of a repair, sent the same day.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# What our build servers have to do

Weber Hotel Software. Version 1, 2028-01-17, by Petr Ivanov with Marek Dahl, who looks after the servers in the platform team.
Agreed on 2028-01-19 by Jonas Weber, who answers for the platform. Olga Smirnova, Jana Kovac, Lena Brandt and Nora Lindqvist read it before.

**When a machine fails, we can still build, test and publish.**

## What it is for

Whatever goes to a hotel is built here: the Booking API, the calendar, the program of the terminal, and the packages of the shelf. After each push the tests run; on a tag the image is built, signed and published.
The developers of all three teams work with it, in the office and from home.

## Why now

On 2028-01-11 at 09:20 the power supply of `build-1` burnt, our only build server. Until the next day at 15:40 nobody could merge or release anything. No hotel noticed. Had the Booking API failed in that time, no correction could have gone out.
On 2028-04-10 the terminal goes to a second hotel. By then this must not happen again.
`build-1` stays; it is fast enough and has room.

## What is to be made

A second place to build beside `build-1`, and the settings of both in a repository, from which each can be set up anew.
Not in it: the repository host and the registry; a staging for each change, which the platform team tries out; our notebooks.
Marek Dahl and Petr Ivanov make it. Handed over by 2028-03-03: both in use, the page "Where and with what we build" brought up to date, and B-1 to B-9 shown, by Marek Dahl where the table names nobody. B-10 and B-11 are looked at after a quarter. Jonas Weber accepts it.

## What it has to do

| | | | Why | Shown by |
|---|---|---|---|---|
| B-1 | 9 of 10 changes have their result within 15 minutes | must | we look over a change the same working day | the times of a week, Petr Ivanov |
| B-2 | three changes are built at the same time, and two while a machine is out | must | in December up to three came at once, by the log | three started together |
| B-3 | a machine is gone: building goes on within an hour, by itself | must | 2028-01-11 | `build-1` switched off by day, Marek Dahl |
| B-4 | every machine builds with Docker 27 for `linux/amd64`, in the same version | must | a hotel gets the same, wherever it was built | a tag built on both, the lists of the builds compared |
| B-5 | the signing key reaches only the job of a tag, and stands in no log and no image | must | whoever has it can give the hotels a false service | the logs searched, Petr Ivanov |
| B-6 | no machine can be reached from the internet; it fetches what it needs itself | must | "Security of the platform" | a look from outside, Marek Dahl |
| B-7 | someone who has never done it sets a machine up from the repository within 2 hours | must | today only Petr Ivanov could | Nora Lindqvist does it, by the page alone |
| B-8 | when a machine burns, nothing is lost but the jobs that were running | must | logs and lists of the builds are kept with the repository | the disk of the new machine wiped, then B-7 |
| B-9 | everyone sees why their build has failed, also from home, without an account on a machine | must | we would all ask Petr Ivanov | Lena Brandt, from home |
| B-10 | on working days, 08:00 to 18:00, a fault is taken up within an hour; at night nobody is called | must | whoever has the week in `#platform` does it | the servicing record, after a quarter |
| B-11 | work that stops the building is told a day before in the channels of the teams | should | a release may be due | the same |

**Limits.** At most 50 EUR a month and 500 EUR once; Jonas Weber, 2028-01-13. A new machine in the data centre North would not do, as it could go with the other one.

**Later.** More terminals bring no more builds. Another product would bring about 10 a day; what B-2 asks for carries that too.

## What it asks of our products

The tests of the calendar count on a database left over from the run before, and would fail on another machine. Jana Kovac has taken it on as a change of the calendar, by 2028-02-11. The others name no machine.

## Open

- Is the way from South to the registry fast enough for B-1? Marek Dahl tries it by 2028-02-18.
````

````markdown
# Repair of `build-1`

To: Ferrant Computers, service. From: Marek Dahl, Weber Hotel Software, 555-0160. 2028-01-11, 12:10
As asked for on the telephone at 11:30. Agreed by Jonas Weber at 11:20.

**The server.** TowerLine 440, number TL4-20771, bought from you in March 2023. It stands in our rack in the data centre North; I let you in and stay with you.

**What is wrong.** Since 09:20 no lamp and no fan. On another cable and another outlet the same.

**When you are done**
1. it starts by itself when the power comes back
2. it runs two hours under full load without an error in its log; I start the test
3. both disks and what is on them are as they were

**Parts.** A power supply its maker names for the TowerLine 440, with 500 W or more, new.
**The disks stay where they are.** They hold our code. If you think that one of them has to go, stop and ask me.
**Cost.** Up to 400 EUR. Above that call me first; Jonas Weber decides.
**By** Wednesday evening, 2028-01-12. Until then we can correct nothing for our hotels. If you cannot make it, tell me today.

*2028-01-12, 15:40, Marek Dahl: 1 to 3 shown. A new power supply, 310 EUR, a year's warranty. Accepted, done.*
````
