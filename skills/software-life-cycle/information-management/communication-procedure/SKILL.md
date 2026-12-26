---
name: communication-procedure
description: Forms and keeps the communication procedure, or communication plan - who tells whom what, on which occasion or how often, by which means, who may speak for the project, and how the addresses are kept up to date -, such as the rules for meetings, channels, status mails and notices to customers, what it holds, its states, how it is checked, and an example. Use when a team settles which meetings, chats, mails or reports it has and who takes part; when customers, partners or managers complain that they hear too late, too much or from the wrong person; when a mailing list, a status page or a contact list is set up or cleaned up; when it is asked who has to be told of a change or a failure. Not for writing a single notice or report, for a note of what was said, for which documents a project keeps, nor for how support answers its requests.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Communication procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the communication procedure - "the procedure" below: how a project and those concerned with it hear from each other, in writing and by word of mouth.
It takes the form the project keeps its rules in, such as a page or a section for contributors.
The communication plan of a project, and a list of contacts or receivers, are parts of it, and may stand apart from it.
The information management plan, the user notification, the customer support procedure and the communication record are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure has everyone who depends on a piece of news get it in time from someone who knows, and spares the others.
It serves the outcomes representations defined and information available.
It is read by those who speak or write for the project, by a new member of the team, and by those outside who want to know what they can expect.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the meetings of a team, hold the elements that part needs.
An element recorded elsewhere, such as in the project plan or in an agreement, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose communication the procedure covers, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | what the communication is to bring about, such as that no customer learns of a failure from a guest, and by what one tells that it does |
| Parties | always | who speaks with whom, such as the team, its managers, other teams, users, customers and suppliers, and what each of them needs to know |
| Occasions | always | each kind of news, such as a changed requirement, a failure, a decision or the state of the work, with the event or the rhythm that calls for it, and by when it has to be there |
| Means | always | by which means each kind goes, such as a meeting, a call, a mail, a channel or a page, and which one counts when something is said in several |
| Meetings | the parties meet regularly | each meeting, with what it is for, who takes part, how often, how long, who leads it and what it leaves |
| Schedule | something is sent or held at fixed times | each, with its times and who sees to it |
| Duties | always | who writes, who agrees, who sends, who may speak for the project to those outside, and who stands in |
| Contacts | always | how each party is reached, and where the addresses stand; who keeps them up to date, how someone comes onto a list and off it, and when the lists are looked through |
| Answers | always | where the other side turns with a question or an answer, and by when they hear |
| Access | always | who may use each means, such as a mailbox, a list or an account, and who may read what was written or recorded there |
| Restricted | some of the news may not be told to everyone | what, to whom it may be told, and by which means |
| Languages | the parties do not share a language or a way of speaking | in which language each hears, and who sees that it is understood |
| When it does not arrive | always | how one notices that a message has not arrived or a means has failed, and what is done then |
| Raising | something waits for an answer or cannot be agreed on | to whom it goes next, and after how long |
| Records | always | what is kept of what was said or sent, where and how long |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> InForce: Bring contacts up to date
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The procedure |
|---|---|
| Draft | is being formed, and the parties go on as before |
| In force | is what the parties go by and can rely on |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer holds, and is kept without the addresses of those concerned |

## Transitions

Move the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one where news has reached someone too late or not at all | a draft that begins from how the parties hear from each other today |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks below, and each party with a duty in it has agreed | the decision recorded, and each party told what it will hear, when, and where to turn |
| Revise | the party that decides on the project's rules; the agent, who records the decision | something reached someone too late, too often or not at all, or a party, a means or a promise to those outside has changed | the change recorded with its reason and the decision, the earlier text retrievable, and the parties it concerns told by the way they have used so far |
| Bring contacts up to date | whoever keeps the contacts, or the agent on their word | someone joins, leaves or changes an address, a message comes back, or the time to look through the lists has come | the lists right in every place that holds them, and the access of someone who has left withdrawn |
| Drop | the agent, on the decision that drops it | the procedure is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another procedure takes the place of this one | the parties told to whom they turn from now on, and the lists of addresses passed on or deleted |

## Work

Do the work on the procedure by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the listener | Begin with what each party has to decide or do and by when, not with the meetings there are |
| Someone of their own | Name for each kind of news a single person or role that sends it, and one that stands in |
| What was promised | Take in what an agreement promises the other side to hear, with its time |
| Works when all fails | Name for urgent news a means that does not depend on what may have failed |
| Lists in a single place | Keep the addresses in a single place, and let other places refer to it or be made from it |
| Fewer | You should propose to end a meeting, a list or a report nobody misses |
| Written after spoken | You should have what was agreed by word of mouth written down where those who were absent look |
| Asked, not told | You should ask the parties after a while whether they hear what they need |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| An event followed | Follow a recent change and a recent failure through the procedure, and check that everyone concerned would have heard in time |
| At night, on holiday | Check that urgent news goes out when the one who sends it is away |
| Promises | Check the times against the agreements with those outside |
| Reaches them | Check some of the addresses, and that no one stands on a list who has left |
| No one too many | Check for each meeting and each mail that everyone who gets it needs it |
| Agrees with the others | Check the procedure against the information management plan, the problem management plan and the customer support procedure where the project has them |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the information management plan | says which documents the project keeps and who receives them; the procedure says how the parties hear from each other |
| the project plan | says who learns how the work goes, or refers to the procedure |
| the user notification; the progress report; the service report | are sent by the procedure |
| the meeting minutes | are what a meeting of the procedure leaves |
| the communication record | holds what was said or sent, to whom and when |
| the customer support procedure | says how the requests of the users are answered |
| the problem management plan | says who is called when something fails |
| the contract; the service level agreement | promise what the other side has to hear |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
