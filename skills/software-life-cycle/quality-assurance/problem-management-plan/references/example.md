# Typical problem management plan

The example below is the plan of a small web service, kept as a page beside the rules for contributors.
Follow its form: where a problem is reported, how it is sorted, then its way to the closure, then the problems that cannot wait.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How we handle problems of the Booking API

Version 2, 2026-10-26. In force by the decision of Olga Smirnova, maintainer.
Change from version 1: severity is told by the effect on guests and hotels, since "high" had been given to 40 of 52 reports.

## What belongs here

Anything that does not work as the requirements or the guide say, and anything that disturbs the service. A wish for something new is an issue of the form "Improvement".
What disturbs the service now is an incident, and is over when the service runs again. What caused it is a problem, and is over when it cannot come back. Both go the way below.
A hotel that only needs something explained or done, such as an account for a new colleague, has a request. Support answers it.

## Reporting

Everyone reports by an issue of the form "Problem": what happened, what was expected, how to see it again, the version. Support does it for the hotels.
A vulnerability goes by mail to `security@booking.example` and into no public issue. Olga Smirnova and Petr Ivanov read it.
Where someone may have seen data of guests they should not see, Petr Ivanov finds out what was seen, by whom and how, however small it looks. Olga Smirnova reads the result and decides what follows.

## Severity

| Severity | A problem that | Answer | Remedy |
|---|---|---|---|
| critical | stops bookings, loses or doubles one, or opens the guests' data to anyone | 30 minutes, day and night | at once, see below |
| high | keeps a hotel or a guest from something they need, with no way around, or shows a guest's data to another | the next working day | the next release, within 2 weeks |
| medium | can be got around | 3 working days | a release within a quarter |
| low | disturbs no one's work | 2 weeks | when the place is worked on |

Of the same severity, the problem reported by more hotels goes first.
The labels of the issue show its severity and its state.

## The way of a problem

1. Elena Volkova reads new reports each working morning, gives the severity, names who takes it, asks for what is missing and tells the reporter what will happen, with a way around where there is one. Petr Ivanov does it when she is away.
2. Whoever has the issue finds the cause and writes it there. For low ones a likely cause, marked as unconfirmed, will do.
3. The remedy comes with a test that fails without it, and is reviewed as every change.
4. Elena Volkova sees on staging that the problem is gone and closes the issue. The reporter is told the release it is in.

A report without an answer to a question for 4 weeks is closed as not shown to be a problem. When the answer comes, a new report refers to it.
Olga Smirnova decides to leave a problem as it is. The reason stands in the issue.
As long as an issue is open, its labels show the reporter how far it is. When a date moves, Elena Volkova tells them the new one.

## Critical problems

- The person on call is reached by the alarm or by support, at the number in the runbook. No answer in 10 minutes: Olga Smirnova. Whoever is reached leads until it is over.
- They may turn a function off without asking. Whether the last release is taken back is decided as its release plan says. A change of the data waits for Olga Smirnova.
- Support tells the hotels within the hour, and again every 2 hours until it is over.
- Within 5 working days those concerned write down the course, the cause and what will keep it from happening again.

Elena Volkova looks each working morning for times about to be missed and tells Olga Smirnova, who takes people off other work or tells the hotel a new date.

## Looking at them together

On the first Monday of a month Elena Volkova sorts the problems closed by their place and cause. A cause met three times becomes an issue of its own.
````
