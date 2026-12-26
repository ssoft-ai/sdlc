# Typical process assessment plan

The example below is the plan of a small company that looks at how its teams work before a product goes further.
Follow its form: what is to be decided by it, what is looked at and how far, the scale, then who, when and what becomes of it.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

````markdown
# How do our three teams work? A look in February 2028

Weber Hotel Software. Version 2, 2028-01-28, by Elena Volkova. In force.
Commissioned by Jonas Weber, who leads the company and the terminal, and to whom the other two teams answer. Agreed with him, Olga Smirnova, Jana Kovac and Lena Brandt on 2028-01-28.
Change from version 1 of 2028-01-24: releasing is looked at up to level 2 only, since a terminal and a service are released in different ways. It has not been assessed before, so nothing is lost for a comparison.

**On 2028-04-10 the terminal goes to a second hotel. Before that Jonas Weber wants to know whether our way of working carries it, and what has to change first.**

It serves what we owe every hotel: that no booking is lost, and that no guest is left without help. A fault in the terminal costs a journey of two hours.
It has done its work when Jonas Weber can decide on 2028-02-21 what changes before April, and when each team finds itself in the report.

## What we look at

| Way of working | Compared with | Up to level |
|---|---|---|
| reviewing a change | "Review of a change", version 5 | 3 |
| releasing | "How we work on the Booking API", version 4 | 2 |
| handling problems | "How we handle problems of the Booking API", version 2 | 3 |

These pages were written for the Booking API. The other teams are not bound by them; we want to see where they would help.

| Team | Who | Makes |
|---|---|---|
| Booking API | Olga Smirnova, Petr Ivanov, Elena Volkova, Nora Lindqvist | the service all hotels take bookings through, day and night; the largest and oldest of the three |
| calendar | Jana Kovac and two others | the calendar the desks work with; when it stands still, they use the list of arrivals |
| terminal | Lena Brandt | the terminal at the Lindenhof, small, but it gives out keys at night with nobody beside it |

Left out: the platform team, whose servers nobody else changes, and planning, which does not decide whether the terminal can go.

## The scale

| Level | Reviewing | Releasing | Handling problems |
|---|---|---|---|
| **1 done** | someone other than the author has read the change before the merge | what went out can be named, and was tried before | the report got a remedy, or an answer with the reason |
| **2 looked after** | the request was looked over the same working day | the day, the content and the way back were settled before | someone had it, and the reporter was told when a day moved |
| **3 by a page** | the team has a page for it and goes by it, and a departure has its reason | - | as for reviewing |

For levels 1 and 2 we take the last 10 changes merged, the last 3 releases and the last 8 problems closed before 2028-02-01, of each team, or all since August 2027 where there are fewer, and count. Fewer than 3 cases give no value.
Level 3 is judged by the page of the team and by how it was followed in these cases.

| Share of the cases | We say |
|---|---|
| more than 85 of 100 | yes |
| 50 to 85 | mostly |
| 15 to less than 50 | partly |
| less than 15 | no |

A level is reached when its line says "yes" or "mostly" and every line below it says "yes". What nobody can show or tell is "not known", and never "no".

## How it goes

| Day | What | Who |
|---|---|---|
| Mon 01-31 | the questions tried on some changes of the Booking API; both rate them alone, then compare; these values do not count | Elena Volkova, Jana Kovac |
| Wed 02-02 | the beginning, half an hour: what for, what is asked, what is not | everyone |
| 02-03 to 02-09 | the cases read in the repositories and the tracker | Elena Volkova, Jana Kovac |
| 02-10 and 02-11 | conversations of 45 minutes, about what the cases do not show | with Olga Smirnova, Petr Ivanov, Nora Lindqvist, Jana Kovac, someone of the calendar team, Lena Brandt |
| Mon 02-14 | rated, each the teams named below; where a case is not clear, they go back to it | Elena Volkova, Jana Kovac |
| 02-15 and 02-16 | each team reads what was found about it and corrects the facts | the teams |
| Fri 02-18 | the report | Elena Volkova |
| Mon 02-21 | decided | Jonas Weber, with the teams |

The steps are our own; we follow no method from outside.
A case and a conversation that say different things: we look at the case again and ask again. What stays open is "not known".

**Who rates.** Elena Volkova leads and answers for the result. She rates the calendar and the terminal, with which she has nothing to do. Jana Kovac rates the Booking API.
Whoever leads has to have evaluated something by written rules before. Elena Volkova did so with our dependencies in January 2027; Jana Kovac learns it on 01-31.
Each team gives them access to its repository and its problems by 02-02.

**What it takes.** Elena Volkova 4 days, Jana Kovac 1.5 days, everyone else 2 hours. No money. Jonas Weber has given the time.
Lena Brandt has no more than a morning, as she prepares the second terminal. If she cannot come, her conversation moves to 02-14, and the report keeps its day.

Olga Smirnova has asked for something besides: what keeps the teams from working in the same way. It is asked in each conversation.

## What becomes of it

- The report goes to Jonas Weber and to all three teams. It belongs to the company; a hotel gets it only if he agrees.
- It is not used to judge anyone or to compare the teams, and it does not say who said what. We are few, and some will guess. What someone wants to keep out of it, they say at once, and it is not written down.
- The notes of the conversations are deleted on 2028-03-31. The list of the cases is kept with the report.
- What should change becomes a proposal in the tracker, label `how-we-work`. Jonas Weber decides on 02-21; what he takes has someone who does it and a day.
- In February 2029 we look again, by the same scale and as many cases.
````
