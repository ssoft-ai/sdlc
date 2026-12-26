# Typical audit plan

The example below is the plan of a small company that audits its own teams for the first time, kept as a page all of them can read.
Follow its form: what one is to know afterwards, which audits are held and why these, the questions of each, then how an audit goes and what becomes of a finding.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

````markdown
# What we audit in 2028

Weber Hotel Software. Version 1, 2028-03-06, by Elena Volkova, for March to October 2028.
In force by the decision of Jonas Weber of 2028-03-08. Lena Brandt, Olga Smirnova and the platform team have agreed to their days, to the questions and to how an audit goes.

**By the end of October we know whether we do what we have written down, in the three places where a fault harms a guest most: the keys at the terminal, the data of the guests, and the backups.**

Three hotels have asked since autumn how we make sure that the data of their guests are safe. We send them our pages. Nobody has yet looked, from outside the team, whether we keep to them.
In February we rated how our teams work. This is something else: we take what we have promised or decided, and look whether it is done.

A firm from outside would have cost about 6,000 EUR for all three. We weighed what a hotel would believe, what it costs and how soon we know. We begin ourselves: it costs days and no money, and we know about the terminal before April. If a hotel wants the word of someone outside, Jonas Weber decides anew.

## The audits

| | What | Why it is on the list | Day | Led by |
|---|---|---|---|---|
| 1 | changes and releases of the terminal | it gives out keys at night with nobody beside it, and goes to a second hotel on 2028-04-10 | Wed 2028-03-29 | Elena Volkova |
| 2 | who can reach the data of guests in the Booking API | the greatest harm, and what the hotels ask about | Wed 2028-06-14 | Jana Kovac |
| 3 | the backups the platform team makes | everyone relies on them | Wed 2028-10-11 | Nora Lindqvist |

The first is first because of its date. The others go by the harm.

Left out: the calendar, since the desks can work a day without it; the keys of other programs that read the Booking API, since the calendar has one of them and Jana Kovac leads that audit; ExamplePay, whose auditor writes a report each year, which we read; Halden Mobile, whose contract gives us no right to an audit.

## The questions

Held against the version of a page in force on the day; the report names it.

**1. The terminal**

| Question | Held against | We look at |
|---|---|---|
| Has someone other than the author read each change before it went in? | decision 1 of 2028-02-21 | every merge request since 2028-03-06 |
| Was the way back of each release tried in the workshop before it went out? | decision 2 of 2028-02-21 | the note of the trial, for every release since 2028-03-06 |
| Was each key given only for a room and a night that were booked? | S-1 of the system requirements, version 1.1 | the log of the terminal and the bookings, for 20 nights since January |

**2. The data of guests**

| Question | Held against | We look at |
|---|---|---|
| Does everyone who can reach production stand on the list, and nobody else? | "How we protect the data", Access | the accounts on the platform, the issues that granted them |
| Did Olga Smirnova look through the record of who read the database, each month? | the same, "What could happen" | her notes on it, June 2027 to May 2028 |
| Was each secret changed within the last year? | the same, Secrets | the dates in the vault, not the secrets |
| Was each change that touches sign-in or guests read for whose data it can reach? | the same, Changes | 10 merge requests |

**3. The backups**

| Question | Held against | We look at |
|---|---|---|
| Is there a backup of every night, in both places? | "If the Booking API is gone", Backups | the lists of both stores for September |
| Can the platform team bring one back without our help? | the same | a restore in South on the day, of a night Nora Lindqvist picks |
| Were the monthly trials held and written down? | the quality plan of the Booking API | the records from April to September; Jana Kovac looks at them, since the team of Nora Lindqvist holds the trials |

## How an audit goes

| When | What | Who |
|---|---|---|
| two weeks before | day, questions and people confirmed; access to read is given | whoever leads, the team |
| the day before | the team sees that everything under "We look at" can be opened | the team |
| the day | an hour of questions, then the records, then a case followed from its beginning to its end | whoever leads, someone who knows the work |
| 3 working days later | the facts found go to the team, which has 2 working days to correct them | whoever leads |
| 2 weeks after the day | the report, and half an hour to go through it together | whoever leads |
| a week after the report | for each finding: accepted or why not, what is done, by whom, by when | the team |

It begins when the access works and someone who knows the work is there. Otherwise it moves by up to a week. It ends when each question has a yes, a no, or the reason why it could not be answered.
Whoever leads picks the nights and the requests on the day itself.
A record that nobody can find within half an hour is a finding, and we go on.

For audit 1 the report is there on 2028-04-05, since Jonas Weber decides by it whether the terminal goes to the second hotel.

The nights of the terminal show names of guests. We read them on the screen of Lena Brandt and write down the number of the booking only.

## What becomes of a finding

A finding is a question answered with no, with the place where one sees it. It is **heavy** when a guest or a hotel can be harmed, and **light** otherwise. A heavy one is told to Jonas Weber the same day.
Each becomes a problem in the tracker of the product, label `audit`. What is done about it stands in the register of actions of the product, with a name and a day.
Whoever led the audit looks on that day whether it helped, and closes the finding.
No report names who did something, only what was not done.

## Who

| | |
|---|---|
| Jonas Weber | asked for the audits; decides on this page and on what is done about a heavy finding |
| Elena Volkova | plans the audits, keeps this page and the records |
| Lena Brandt; Olga Smirnova; whoever has the week in the platform team | answer for the facts of audits 1, 2 and 3, decide what is done about a light finding, and see that the actions are done |

Whoever leads has nothing to do with what they look at, and can read a merge request, a log and a list of accounts. Elena Volkova and Jana Kovac have rated by written questions before, in February. Nora Lindqvist has not, and goes along on 2028-03-29; on 2028-06-14 it is their own team.

It takes 2 days for whoever leads and half a day for the team, each time. No money. Jonas Weber has given the time; each team gives the access.

## What we keep

The reports and the answers in `audits/` of the repository `shelf`, for five years. Our notes are deleted when the answer is there. Everyone here may read the reports; a hotel gets one if Jonas Weber agrees.

## What could go wrong

- We know each other and look away. So whoever leads picks the samples, and a second one of us reads the report before it goes out.
- Whoever leads is ill: the audit moves by up to two weeks. Audit 1 cannot move; Jana Kovac holds it then.

After each audit we look whether the next ones still fit. Jonas Weber decides on a change. In January 2029 we plan anew.
````
