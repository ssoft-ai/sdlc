# Typical review plan

The example below is the plan of the reviews on the way to a new main version of a small web service, a page beside its project plan.
Follow its form: what the reviews are for, then the reviews as a table with their days and people, then how each begins and ends.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Reviews on the way to Booking API 2.0

Version 2, 2027-01-11, kept by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-01-11, with version 2 of the project plan.
Change from version 1 of 2026-12-18: the release moves to 2027-02-02, so R-6 moves from 2027-01-22 to 2027-01-29. R-4 is new: the platform team has said yes.

**They are to find what a test does not: an interface nobody wants to use, a conversion that cannot be undone, a way in for strangers.** Each is held while the work can still be changed without moving the release.

Every change is read by a second person before its merge as well, as "How we assure the quality of the Booking API" asks. That is not planned here.

## The reviews

| | What | Measured by | When | Who | State |
|---|---|---|---|---|---|
| R-1 | the migration of the dates, with its trial on a copy | the list "Migration" | Thu 2027-01-07 | **Elena Volkova**; Jana Kovac, who has done it for the calendar. Presented by Petr Ivanov | held, passed after a correction; closed 2027-01-08 |
| R-2 | the description of the interface 2.0 | the list "Interface" | Fri 2027-01-08 | **Elena Volkova**; Jana Kovac, whose program uses it. Petr Ivanov | held, passed after a correction; closed 2027-01-11 |
| R-3 | the end of `POST /login`, the change as a whole | the requirements on signing in; the list "Strangers" | Mon 2027-01-25, corrected by the 27th | **Olga Smirnova**; Elena Volkova. Petr Ivanov | |
| R-4 | the access keys of 2.0, from their making to their end | the platform's own list for access from outside | Tue 2027-02-09, corrected by the 19th | **whoever has the week in the platform team**, as none of us knows how such keys are attacked. Petr Ivanov | |
| R-5 | where we stand: tasks, dates, risks | the project plan, the list of risks | every Monday, 09:30, from 2027-01-11 to 2027-02-01 | **Olga Smirnova**; Petr Ivanov, Elena Volkova; on the 25th Jana Kovac too | 2027-01-11 held |
| R-6 | is 2.0 ready to go out? | the criteria of the release plan | Fri 2027-01-29, 14:00 | **Olga Smirnova**; Petr Ivanov, Elena Volkova | |

In bold is who leads and writes down. In R-1 to R-4 they also decide whether it is passed; in R-5 and R-6 Olga Smirnova decides.
R-1 to R-4 look at the matter, R-5 and R-6 at the progress and the release. Whether we keep to our way of working is looked at in none of them; the first Monday of each month is for that.

**R-4 comes after the release,** since the platform team has nobody free before February. Olga Smirnova accepts that until then the keys have been read by us alone, in R-3, and that a finding of R-4 can mean a 2.0.1 at once.

## How they go

| | Each reads alone | Together | It can begin when |
|---|---|---|---|
| R-1 | 2 hours, in the merge request | an hour, by video | the trial on the copy is done and its counts are in the merge request |
| R-2 | an hour, in the merge request | 30 minutes, by video | every request has an example; the pipeline has passed |
| R-3 | an hour, in the merge request | - | no program of a hotel uses `POST /login` any more, or Olga Smirnova has decided to go on |
| R-4 | half a day, by the platform team | an hour | staging runs 2.0.0, and they have an account there |
| R-5 | 10 minutes | 20 minutes | the tasks in the tracker are up to date |
| R-6 | 30 minutes | 30 minutes | the test report is there, two hours before |

Whoever reads gets a link to a fixed commit, two working days before. Altogether that is about 9 hours for Elena Volkova, 5 for Jana Kovac and 4 for Olga Smirnova. R-4 costs us nothing but the time of Petr Ivanov.

**Passed** is a review when no finding "before the release" is open. **Passed after a correction:** who leads has seen the correction, without a new round. **Not passed:** the work is changed, and the review is held anew; Olga Smirnova hears of it the same day, as it moves the release.
R-5 ends with the tasks that change, R-6 with yes, no, or not yet and until when.

A finding is "before the release" when a hotel or a guest would be harmed by it, otherwise "later". Petr Ivanov corrects the first at once; the second become issues. From 2027-01-12 to 2027-01-20 he works on the payments, so no review is planned then.

## What we ask

- **Migration.** Is every booking there afterwards, with the same nights? What about a night on which the clock changes? Can it be stopped halfway? How do we get back?
- **Interface.** Can someone who has only this page write a program by it? What does a program of 1.5 have to change? What is promised that we cannot keep?
- **Strangers.** What does someone get who has no key, the key of another hotel, one that has been withdrawn? Where is a key written down that should not be?

## What stays

The remarks stay in the merge request; who leads writes the result below them, in a line for each finding, and tells it to Olga Smirnova the same day. R-4 to R-6 have minutes in `docs/reviews/`. Of R-5 only what was decided is written down.
For each of R-1 to R-4 whoever leads enters in `docs/reviews/figures.md` the hours, the findings of each weight and the day of the last correction. On 2027-03-01, when the project plan is closed, we see which review was worth its hours, and plan the next version by it.

## If it goes otherwise

- Somebody cannot come: they send their remarks in writing. For Jana Kovac a colleague of the calendar team steps in.
- The commit is not there two working days before: the review moves by as many days. Petr Ivanov says so in the Monday review.
- Somebody wants a review that is not here: ask Olga Smirnova. An hour can be found, a day moves something else.

Not reviewed: the look of the booking pages, which do not change in 2.0, and the texts of the help, which someone who did not write them follows to the end before the merge.
````
