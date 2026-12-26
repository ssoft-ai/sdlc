---
name: user-notification
description: Forms and sends the user notification - what users are told of a change, an interruption, a move or an end of what they use, when, by which way, and what they have to do -, such as a maintenance notice, a deprecation notice, a mail on a migration or on the end of a version, what it holds, its states, how it is checked, and an example. Use when users, customers or other teams are to be told that something will be or was changed, or will be interrupted, moved, withdrawn or shut down; when such a message is written, corrected or called off; when it was missed or misunderstood. Not for the list of what a release changes, a message on an outage, nor for advertising.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# User notification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the user notification - "the notification" below: a message that lets those who use a product prepare for a change that reaches them.
It takes the form its readers will notice, such as a mail, a banner in the product or a line in a channel.
The notice of a migration and the notice of a retirement are user notifications.
The product release information, the incident report and the communication record are other work products.
The terms and the tasks of `maintenance` apply to it; the rules below add what concerns the notification itself.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The notification lets its readers know in time whether something concerns them and what they have to do.
It serves the outcome needs reported.
It is read by the users, by the operators and by other parties the change reaches.

## Content

Hold in the notification each element below whose condition holds, complete as its last column states.
An element its readers already have, such as from an earlier notification, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| What | always | in the first words, what changes, is interrupted, moves or ends, by the name the reader knows it by |
| Whom it concerns | not every reader is concerned | how readers tell whether they are |
| When | always | the date or the event, or that none is set, with the time and the time zone where hours matter, and how long it lasts |
| Effect | always | what the reader will notice, and what stays as it is |
| To be done | the reader has to do something | what, by when, how, and what happens if it is not done |
| Reason | the reader does not know it | why it is done |
| Instead | something is taken away or replaced | what takes its place and from when, or that nothing does |
| New environment | the reader will work in another place, system or platform | what it is like, and what is different there for them |
| Data | data of the reader, or something else they may still need, is moved, kept or deleted | what becomes of it, and how the reader gets a copy |
| Support | the support changes | what is still supported, until when, and what is offered afterwards |
| Help | the reader may not know where to ask | where to ask |
| Next word | the reader will hear again | when |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Sent: Send
    Draft --> Dropped: Drop
    Sent --> Sent: Correct
    Sent --> Withdrawn: Withdraw
    Sent --> [*]
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The notification |
|---|---|
| Draft | is being formed |
| Sent | was given to its readers |
| Dropped | was given up before it was sent |
| Withdrawn | told of something that will not come, and its readers know it |

## Transitions

Move the notification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a notification is asked for, or a plan or a rule of the project has the users told | a draft holding each element whose condition holds |
| Send | the party that speaks to the users; the agent, where the request or a rule of the project has it send | the draft passes the checks below | the notification given to those concerned, and what was sent, to whom or where, and when, recorded in the communication record |
| Correct | the party that speaks to the users; the agent, where the request or a rule of the project has it send | a sent notification is wrong, or its date changes | the correction given to those the first one reached, with what is different in its first words |
| Withdraw | the party that speaks to the users; the agent, where the request or a rule of the project has it send | what was told of will not come | those the notification reached told so |
| Drop | the agent | what was to be told of will not come | the draft marked as dropped |

## Work

Do the work on the notification by the tasks of `maintenance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Decided first | Tell only of what is decided, or say plainly that it is not |
| In time | Where the reader has to act, send it so early that they can |
| Reader's words | Write what the reader will see and do, not what is done inside |
| One subject | You should tell of one matter in a notification |
| Reminder | You should remind those who have not yet done what they have to, shortly before the date |
| Where they look | You should use the way that reaches those concerned even if they do not follow the project |
| Not more often than needed | You should put small changes together |
| After it is done | Where the readers wait for it, tell that it is done |

## Checks

Check the notification by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the notification, complete as Content states |
| First words | Check that a reader who reads only the first words knows whether to read on |
| Agrees | Check the dates and the versions against the plan and the product release information |
| Everyone concerned | Check that those the change reaches are among those it is sent to |
| Nothing confidential | Check that it holds nothing meant for the project only |

## Relations

| Work product | Relation to the notification |
|---|---|
| the product release information | lists what a release changes; the notification refers to it |
| the maintenance strategy; the software retirement plan | set the ends of support the notification tells of |
| the installation plan | sets the day and the steps the notification prepares for |
| the incident report | holds the messages on an outage |
| the communication record | records what reached whom, and when |
| the customer support procedure | takes up the questions |

## Example

Where you form a notification and the project sets no form of its own, read `references/example.md` and follow its form.
