# Typical validation plan

The example below is the plan of a trial of a feature of a small web service with the people who will use it.
Follow its form: the question and what counts as success first, then who takes part and how, then what follows from the result.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Can receptionists book for a group? (Booking API 2.1.0)

Version 1, 2027-02-09. Kept by Elena Volkova. Approved by Olga Smirnova on 2027-02-10.

## Question

A receptionist takes a group's call and books its rooms while the caller waits. Can they do it on the new page "Group booking", without training? It concerns the need SN-7, "a group is booked within a call".

## Success

- At least 5 of 6 receptionists book a group of eight in 5 minutes without help.
- No one ends with rooms booked twice or on a wrong date.

## How

Six sessions of 30 minutes by the validation procedure VP-2, each with one receptionist at their own desk, on the build of 2.1.0 the pipeline put on staging from `main`, with made-up guests.
Each session is a row in the sheet of the trial: for each task the time, whether it was done alone, and the rooms booked.
Unlike in the real use, the caller is played by Elena Volkova, and no other guest waits at the desk.

Other ways were weighed by what they show and by when: a survey is cheaper and does not show where people stop, and a pilot in a hotel ends after the content of 2.1.0 is closed.

## Who takes part

Six receptionists of three hotels, two of them in their first year. The hotels name them; no one who saw the drafts takes part.
Six are enough to find what stops most people. They do not show how many of all receptionists will cope.

They are told that the page is tried and not they. The screen is recorded, neither face nor voice, and only with their agreement; the recordings are deleted on 2027-03-31.

## When and by whom

| Date | What | Who |
|---|---|---|
| 2027-02-12 | VP-2 tried out with a colleague from support | Elena Volkova |
| 2027-02-15 to 2027-02-17 | the sessions | Elena Volkova conducts, Petr Ivanov observes |
| 2027-02-18 | the report to Olga Smirnova and the three hotels | Elena Volkova |

The content of 2.1.0 is closed on 2027-02-22, so the page can still be changed.

## What follows

Olga Smirnova decides. Success: the page goes into 2.1.0. Otherwise it is corrected and tried with three others, or left to 2.2.0.
The trial is done after the six sessions. It stops early where the first three receptionists fail at the same place.

## Left out

Booking for a group on a phone: a few receptionists do it, and the page for phones is not ready. Whether they can do it there stays unknown.

## Risks

A hotel withdraws its people at short notice: a fourth hotel has agreed to step in.
````
