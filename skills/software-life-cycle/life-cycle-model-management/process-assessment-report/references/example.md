# Typical process assessment report

The example below is the report of a small company on how its teams work, for the decision whether a product can go further.
Follow its form: the answer first, then the ratings beside each other, then what they rest on, what is good, what is missing and what should change.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

````markdown
# How do our three teams work? What we found

Weber Hotel Software. 2028-02-18, by Elena Volkova with Jana Kovac. Answered on 2028-02-21.
For Jonas Weber, who asked for it, and the teams of the Booking API, the calendar and the terminal. A hotel gets it only if he agrees.

**The terminal is not ready for a second hotel by the way it is made: 6 of its last 10 changes were read by nobody but their author, and for 2 of its 3 releases nobody had tried the way back. Both can be put right before 2028-04-10. The Booking API works as its pages say, but for telling a reporter that a day has moved. The calendar gives good results, and lets its changes wait.**

## What was asked, and how we went about it

Jonas Weber wants to decide on 2028-02-21 what has to change before the terminal goes to a second hotel. We looked at reviewing, releasing and handling problems, by the plan of 2028-01-28, version 2, which holds the scale and says who the teams are.

Read from 2028-02-03 to 2028-02-09: of each team the last 10 changes, the last 3 releases and the last 8 problems closed before 2028-02-01; the terminal has had only 5 problems since August. Asked on 02-10 and 02-11: Olga Smirnova, Petr Ivanov, Nora Lindqvist, Jana Kovac, a colleague of hers and Lena Brandt, 45 minutes each.
Elena Volkova led, and rated the calendar and the terminal; Jana Kovac rated the Booking API. We noted each case in a table with the questions of the plan, `assessment/2028-02/cases.csv` in the repository `shelf`. The teams corrected the facts on 02-15 and 02-16.
Otherwise than planned: nothing.

## The ratings

Level 1: done. 2: looked after. 3: by a page of the team; releasing was looked at up to 2.

| | Booking API | Calendar | Terminal |
|---|---|---|---|
| **Reviewing** | **3** | **1** | **0** |
| 1 read by someone else | yes, 10 of 10 | yes, 10 of 10 | partly, 4 of 10 |
| 2 looked over the same working day | yes, 9 of 10 | partly, 4 of 10 | no, 1 of 10 |
| 3 by a page the team follows | yes | partly | no |
| **Releasing** | **2** | **2** | **1** |
| 1 named, and tried before | yes, 3 of 3 | yes, 3 of 3 | yes, 3 of 3 |
| 2 day, content and way back settled | yes, 3 of 3 | mostly, 2 of 3 | partly, 1 of 3 |
| **Handling problems** | **2** | **2** | **2** |
| 1 remedy or answer | yes, 8 of 8 | yes, 7 of 8 | yes, 5 of 5 |
| 2 someone had it, the reporter was told | mostly, 6 of 8 | mostly, 5 of 8, 1 not known | mostly, 3 of 5 |
| 3 by a page the team follows | yes | no | no |

Levels of different ways of working say nothing when added up, so we give no total.

## What they rest on

**Reviewing**
- Booking API: "Review of a change" is followed, and the change that waited had been asked for on the day of a release.
- Calendar: 6 changes lay for 2 to 5 working days before anyone opened them. Its own page is from 2026 and names no time. Nobody could say why it differs from the other.
- Terminal: Petr Ivanov read the 4 that touch `hoteltime` or the payment. Of the 6 nobody read, 2 concern the giving of a key. The terminal has no page. "Who does what" says since August that nobody approves their own change, but Lena Brandt works alone and has nobody to ask.

**Releasing**
- Booking API: each release had its plan, with the way back tried on staging.
- Calendar: for the release of November the way back was thought of only on the day itself.
- Terminal: each release was tried in the workshop for a day. The way back was tried once, for the release of October. For the others it is written down, and nobody knows whether it works.

**Handling problems**
- Booking API: in 2 cases the day moved and the hotel was not told.
- Calendar: 1 report was closed without an answer; in 2 cases nobody was named; in 1 the hotel was called, and nobody remembers when.
- Terminal: in 2 cases the Lindenhof asked how far it was before it was told.

3 of the 60 answers to level 1 and 2 for reviewing were not clear at first, and were settled by reading the cases again.

## What works well

- Every release of all three teams can be named and was tried. Nothing went to a hotel by accident.
- Reviewing at the Booking API: half of the changes are merged within 2 working days, by the figures of the team. The others could take over the page as it is.
- The terminal remedies faster than the others: 3 of its 5 problems on the same day.

## What is missing, and what it can do

- **An error in a change of the terminal can reach a guest unseen.** At night nobody stands beside it, and it gives out keys.
- **When a release of the terminal fails, we may find out at the hotel that there is no way back.** That is two hours away.
- Corrections of the calendar reach the desks up to a week later than they could.
- Hotels ask us how far we are, since we tell them too late. That is so in all three teams.

## What it means for what we owe the hotels

That no booking is lost: the ways of the Booking API serve it well. That no guest is left without help: at the terminal it hangs on a single person today, who may be ill.

## What keeps the teams from working the same way

Asked for by Olga Smirnova. All six said that the pages of the Booking API are not known outside its team. Two said that they speak of a service and do not fit a device. Nobody was against common pages.

## What this does not show

- Three releases for each team are few: a single one moves the value from "yes" to "mostly".
- We looked at whether things are done, not at how good the reviews are.
- Both of us belong to a team that was looked at. Neither rated their own.

## We propose

Each is a proposal in the tracker, label `how-we-work`.

1. Someone reads each change of the terminal before it goes in. Before 2028-04-10.
2. Each release of the terminal goes out only when its way back has been tried in the workshop. Before 2028-04-10.
3. The calendar looks over each request the same working day, as the Booking API does.
4. A common page on handling problems, with what is different for a device.

We do not propose to bring everything to level 3. Releasing a service and a device will stay different.

## Decided

2028-02-21, Jonas Weber with the teams: 1 and 2 as proposed, both by 2028-03-06, by Petr Ivanov and Lena Brandt. 3 by Jana Kovac from 2028-03-01. 4 is put off to 2028-05-15, until the second terminal runs. The terminal goes to the second hotel on 2028-04-10 only if 1 and 2 are done.
````
