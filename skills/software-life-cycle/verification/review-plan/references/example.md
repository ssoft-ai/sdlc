# Typical review plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Reviews on the way to Booking API 2.0.0

Version 2, in force since 11 January 2027. They look for what no test finds: an interface nobody can use, a conversion with no way back, a way in for strangers.

## The reviews

| | What | Measured by | Begins when | Day | Who, with hours of reading | Result |
|---|---|---|---|---|---|---|
| 1 | conversion of the bookings, `!231`, 400 lines | Is every booking there with the same nights? What if it stops halfway? How do we get back? | the counts of the trial on a copy are in the request | Thu 7 January | **Elena Volkova**, for the way back, 2; Jana Kovac, who has done it for the calendar, for the nights, 2 | passed 8 January |
| 2 | description of the interface, `!236` | Can somebody write a program with this page alone? What must a program for 1.5 change? | each request has an example | Thu 14 January | **Jana Kovac**, whose program uses it, 1; Elena Volkova, for what is new, 1 | |
| 3 | access keys, `!240`, 400 lines | What does somebody get with no key, another hotel's, a withdrawn one? Where is a key written down? | its tests have passed | Wed 20 January | **Marek Dahl**, platform team, for attacks, 2; Elena Volkova, for what is stored, 2 | |
| 4 | can 2.0.0 go out? | the criteria of the release plan | the test report is there | Fri 29 January | **Olga Smirnova**, 0.5; Elena Volkova, 0.5 | |

In bold: who leads, and decides whether it is passed.

## How they go

For 1 to 3 Petr Ivanov, who made all three, sends a link to a fixed commit two working days before. Each reads alone and writes the remarks into the request. On the day they talk for half an hour, only about differences.

A finding that would harm a guest or a hotel holds up the release; any other becomes an issue. Petr Ivanov corrects the former within three working days. The review is passed when whoever leads has read the corrections; they write that into the request and this table.

Review 4 is a talk; Olga Smirnova writes its result here.

## If it goes otherwise

- The commit comes late: the review moves as many days.
- Somebody cannot come: their written remarks count. If it is whoever leads, Olga Smirnova names another; for Marek Dahl, from his team.
- A review is not passed by 27 January, or review 4 ends with a no: Olga Smirnova decides the same day whether the release of 2 February moves.

## Not reviewed

The booking pages, which 2.0.0 does not change.
````
