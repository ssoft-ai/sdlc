# Example of a risk management plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A plan of a small service, kept as a page beside the rules for contributors:

````markdown
# How we handle risks

Version 2, 2026-12-07. In force by the decision of Olga Smirnova, maintainer.
Change from version 1: a risk of low likelihood and high harm needs a way back, after we lost a day in October looking for one.

Covers the Booking API, its releases and its operation. ExamplePay and the calendar team handle their own risks. The calendar team tells Petr Ivanov the same day when a date is in danger, and Petr Ivanov reads the notices of ExamplePay. What it means for us stands on our page.

## What is at stake

No booking lost or doubled, the 99.5 % agreed with the hotels, the guests' data, and the dates we have promised.

## Finding them

Anyone who sees a risk writes it into "Risks of the Booking API" the same day. A line is enough.
We look for them on purpose when we plan a release, choose a supplier or a library, and change the database.

## Grades

| | Likely | Harm |
|---|---|---|
| low | we would be surprised | only we notice |
| medium | it can well happen this year | a hotel has extra work, or a release is late |
| high | it happened before, or we expect it | a booking is lost or doubled, the service is down for over an hour, or data gets out |

## What we do

| Likely \ Harm | low | medium | high |
|---|---|---|---|
| **high** | live with it | act | act before going on |
| **medium** | live with it | watch | act |
| **low** | live with it | live with it | have a tried way back |

"Act" means: options, a recommendation and a decision. We ask first whether we can do without what brings the risk, then what makes it less likely or less harmful. For what is left we prepare a way back. Olga Smirnova decides; when she cannot be reached and it cannot wait, Petr Ivanov does and tells her.
Only Olga Smirnova accepts a risk that we should act on. She writes down why, and when we look again.
A vulnerability is written into a confidential issue; the page names only its number.

## Following them

Each risk has an owner, who watches it, sees that its actions are done and says when it changes.
Petr Ivanov keeps the page, which everyone in the project can read, and we go through it on Mondays with the plan. The table at its top shows all risks with their grades and states; Petr Ivanov brings it up to date that day.
We look at the figure each risk names, at actions past their date and at risks nobody has looked at for a month.
Where an action is late by more than its plan allows, or has not helped, it goes back to Olga Smirnova.
A risk that has come true becomes a problem, by "How we handle problems".

We keep a tenth of the time of each release free for what we did not foresee. Petr Ivanov uses it and says for what.
The database and the shared service need a recovery plan.
The hotels hear of a risk when it can touch them, from Elena Volkova.

## Are we any good at it?

After each problem of high harm we ask: did it stand on the page, and did we grade it right? What we learn changes this page.
````
