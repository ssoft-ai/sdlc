# Example of an improvement plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The plan of a small team, kept as a page in its repository:

````markdown
# Changes wait too long for their review

Version 1, 2027-02-15. In force by the decision of Olga Smirnova of 2027-02-15. Led by Elena Volkova.

**From 2027-06-01 half of our changes are merged within 2 working days after the review is asked for. Today it takes 4.**

A correction a hotel waits for lies ready for days. Hotels asked about this in four calls since November. The plan serves the aim of "How we work": the hotels get what they ask for in weeks.

It concerns the changes of the Booking API. How the calendar team reviews stays theirs.

## Today

From 2026-11-01 to 2027-01-31 we merged 58 changes. We read the 20 that took longest.

| Why it waited | Changes |
|---|---|
| more than 400 lines; the reviewer put it off until there was an afternoon for it | 9 |
| the reviewer did not know that it was waiting | 6 |
| the question was what the change is for, and the answer took a day | 3 |
| something else | 2 |

## What we change

| | Answers | We expect | From | Who |
|---|---|---|---|---|
| 1. The reviewer looks over every new request the same working day | not knowing, not understanding | a day less for one in two | 2027-02-22 | Petr Ivanov, Elena Volkova |
| 2. A change is at most 300 lines, tests not counted: what one of us reads in half an hour. The pipeline says so when it is more; the author splits it or writes why not | size | no more waiting for a free afternoon | 2027-03-15 | Petr Ivanov sets up the pipeline, half a day |

A day less until the merge is a day less a hotel waits for its correction, which is what the aim asks for.

The first one comes first: it costs nothing. The second waits three weeks, so that we can see what each of them does.

If we leave it, a hotel goes on waiting about a week for a correction that takes a day.

Not taken: an agent that approves small changes. We could not say which are small enough. Reviewing on fixed days: urgent ones would wait longer.

## What has to be rewritten

"Review of a change" with number 1, and again with number 2. The template of the request gets the line "What this is for".

Half an hour a day for reviews is taken from the work on new functions; Olga Smirnova has agreed.

## How we will tell

| | Before | Wanted |
|---|---|---|
| Time from the request for review to the merge, half of the changes, working days, by month | 4 | 2 |
| Errors found by hotels, for a release | 3 for 1.5.1 | no more than 3 |
| Changes with more than 300 lines | 21 of 58 | fewer than 1 in 10 |

The second must not become worse: quick reviews that see nothing would be no improvement.

Elena Volkova takes the figures from the tracker on the first Monday of each month, and we look at them together. On 2027-06-07 she reports to Olga Smirnova.

If by 2027-05-03 the time is not below 3 days, we stop and look at the causes anew. If the errors go up for two releases running, number 2 stays and number 1 goes back to "within a working day".

Splitting may cost Petr Ivanov more time than it saves. He says so on the first Monday, if it does.
````

The actions of a retrospective, kept in the tracker:

````markdown
## After the retrospective of 2027-02-12

- **The release notes are begun with the first change, not on the last day.** Last time we forgot the new field. Elena Volkova, from the next release. It helped if nobody asks us what is new.
- **No meeting on Wednesday mornings.** Petr Ivanov had no two hours in a row. All, for four weeks, then we decide. It helped if he says so.
````
