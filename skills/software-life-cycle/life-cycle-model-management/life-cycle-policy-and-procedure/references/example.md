# Example of a life cycle policy and procedure

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The policy of a small service, kept as a page in its repository:

````markdown
# How we work on the Booking API

Version 4, in force from 2027-02-08 by the decision of Olga Smirnova, maintainer.
Change from version 3: a new main version has a stage "Try", since trying 2.0 with the programs of others found two faults.

24 hotels take bookings through this service day and night. We want them to rely on it, and to get what they ask for in weeks, not in quarters.

The page holds for all work on the Booking API, by people and by agents. The calendar and the servers have teams and rules of their own.

## The way of a piece of work

| | A correction | A new function | A new main version |
|---|---|---|---|
| Such as | the slot is freed when a payment times out | moving a booking | 2.0 |
| **Decide** | the severity, by "How we handle problems" | an issue that says who needs it, what for, and by what we will tell it works. Olga Smirnova takes it into a release | a plan, by its goals, dates and costs. Olga Smirnova puts it in force |
| **Build** | a change with a test that fails without it | changes, each small enough to be reviewed in a sitting | as a new function; the design is reviewed before the code |
| **Try** | on staging, by someone who did not build it | on staging, by the criteria of the issue | with a copy of real data and with the programs of others that use us |
| **Release** | with the next release; a critical one at once | with its release | by itself |
| **Look after** | the reporter is told | a month later: is it used? | the version before is supported as "Supported versions" says |

Each stage uses what the one before has given. What fails in Try goes back to Build. Changes are built side by side; a release waits for all that belong to it.

A usual one: a hotel asks to move bookings. Elena Volkova writes the issue and asks two other hotels whether they need it as well. Olga Smirnova takes it into 1.5. Petr Ivanov builds it in three changes; Elena Volkova reviews them. The day after the content is closed it goes to staging, where the hotel's administrator tries it with her by the criteria of the issue. Olga Smirnova approves the release, and Petr Ivanov rolls it out.

## What has to hold

| Before | | Decided by |
|---|---|---|
| Decide | an issue is written | whoever writes it |
| Build | everyone who reads the issue can tell what is wanted and when it is done | whoever is to build it; no: back to its author |
| a merge | the pipeline has passed, and someone who did not write the change has approved it | the reviewer |
| Try | the content of the release is closed | Petr Ivanov |
| Release | the criteria of the release plan are met | Olga Smirnova |
| Look after | the release runs in production and the hotels are told | Petr Ivanov |
| the end | the reporter has the answer, the use has been looked at, or the version is no longer supported | Olga Smirnova closes the issue or the plan |

An agent may do any of the work, but it approves nothing. For what it writes, the person who gave it the work counts as the author, so someone else approves it.

## Who

| | Decides on | In their absence |
|---|---|---|
| Olga Smirnova, maintainer | what is built, releases, money, these rules and that they are kept | Petr Ivanov, but for money |
| Petr Ivanov | the design, how the service is run | Elena Volkova |
| Elena Volkova | the words the hotels read, the order of problems | Petr Ivanov |

## Smaller or larger

For a change of a text or a comment, "Decide" and "Try" fall away. For a larger one the plan may add stages. The review and the approval of a release are never left out.

## When it does not fit

A critical problem at night: the person on call acts, by "How we handle problems", and what was skipped is made up for the next working day.
In any other case ask Olga Smirnova. She writes her answer into the issue.

A rule that gets in the way is an issue with the label `how-we-work`. Anyone may write one. We go through them on the first Monday of the month; a change comes as a merge request to this page and into `#booking`.

## Where the rest stands

| | |
|---|---|
| Branches, merges, tags | "Configuration management" |
| How code looks | "Coding standard" |
| What is tested, and when | "How we assure the quality" |
| How a review goes | "Review of a change" |
| 99.5 % of the requests answered; mail before each release | the agreement with the hotels |
````

The part of such a policy in the instructions to an agent of a small project:

````markdown
## How work goes here

- Work begins with an issue. Without one, write it and show it to Marta before you go on.
- State your plan in the issue before the first change.
- A change is done when `npm test` passes and the README is right again. Then open a request; Marta merges and releases.
- A rule here does not fit: say so in the request, with a better one.
````
