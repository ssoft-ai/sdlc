---
name: communication-record
description: Forms and keeps the communication record - what was said, written or sent, between whom, when and by which means, whether it arrived, and what was asked, answered or promised -, such as a note of a phone call, a filed mail or chat, a log of who got a notice, or the correspondence with a customer or a supplier, what it holds, its states, how it is checked, and an example. Use when a call, a talk or a chat is to be noted down; when it is to be shown who was told of a change, a failure or a document and when; when a message comes back or nobody answers; when it is asked what someone was told, what a customer or a supplier was promised, or whether they agreed. Not for writing the notice itself, for the minutes of a meeting people were invited to, for a decision with its reasons, for people, time or a duty promised to a project, nor for the rules on who is told what.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Communication record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the communication record - "the record" below: the evidence of an exchange between people, in whatever form it took place, such as a letter, a mail, a voice message, a call, a talk or a message in a chat or a social network.
It takes the form the project keeps such evidence in, such as a comment in the tracker, a page, or the mailbox where it shows the elements below.
The record of a notice sent to many is a list of its receivers.
The meeting minutes, the review minutes, the user notification and the decision record are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets someone who took no part see what the parties told each other, and lets both sides hold to it.
It serves the outcomes information handled and information available, and the outcomes of the process that communicates.
It is read by those who carry on the exchange, by those who have to keep what was promised, and by whoever has to show later that someone was told.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
Where a message is kept as it was sent, it holds most elements by itself, and only the rest is added.
Of a short exchange, a line or two are enough.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the exchange is about, and an identifier where the project gives one |
| When | always | the day, and the time where it matters; for an exchange that went on, each message with its day |
| Parties | always | from whom to whom, each with the organization or the role they speak for |
| Means | always | by which means, such as a mail, a call or a channel, and to which address where it can matter |
| Content | always | what was said or sent: the message itself or where it is kept; of a spoken exchange, its substance |
| What goes with it | something was sent along or spoken about, such as a document | each, by its version, or the reference to it |
| Asked and promised | a side asked for something, promised something or agreed to something | what, who, and by when, or that no day was named |
| Answer | an answer was given, or one is waited for | what was answered and when; or by when it is expected, and what happens without it |
| Arrived | someone relies on the message having arrived | how that is known, such as by an answer or by a mail that did not come back, and what was done where it did not |
| Receivers | the same went to many | each receiver, or the list used with its date, and those left out with the reason |
| Belongs to | always | what the exchange concerns, such as an order, a requirement, a problem or a document |
| Who may read it | the record holds something not everyone may read | who may |
| Recorded by | someone other than a party, or later than on the day, wrote it down | who, and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Record
    [*] --> Closed: Record
    Open --> Open: Add
    Open --> Closed: Close
    Closed --> Open: Reopen
    Open --> Open: Correct
    Closed --> Closed: Correct
    Closed --> Disposed: Dispose
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The record |
|---|---|
| Open | holds something that is still waited for, such as an answer, a delivery or what was promised |
| Closed | waits for nothing, and is kept as evidence |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | the agent, or whoever took part | something was said or sent that someone will rely on, or that a plan or an agreement wants to be recorded | the elements whose condition holds, in the place the project names; open where something is waited for, otherwise closed |
| Add | the agent | an answer comes, a message comes back, or what was sent goes to another receiver | what came, with its day, and what is still waited for |
| Close | the agent | nothing is waited for any more, or the one who decides on the matter gives up waiting | the last answer or the reason, with its day, and what was promised passed to where it is followed |
| Reopen | the agent | a side comes back to the matter | what came, with its day |
| Correct | the agent, on the word of a party | a party says that the record does not tell what was said | the correction with the former words still readable, or, where the parties differ, both versions |
| Dispose | the agent, by the time set for the kind of record | the time is over, and nothing is open that rests on the record | the record and its copies removed |

## Work

Do the work on the record by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| On the same day | Write down a spoken exchange on the day it took place |
| As it was said | Write what was said and by whom, and mark what you conclude from it as your own |
| Promises stand out | Set each promise, each request and each consent apart from the rest, so that it is found at a glance |
| Confirmed | Where money, a date or a requirement hangs on something spoken, send the other side what you have understood, and record the answer |
| Silence | Do not record an unanswered message as agreed to |
| Sent is not arrived | Where someone has to act on a message, look whether it came back or was answered, and take another way where it was not |
| Passed on | Bring what the exchange changes to where it belongs, such as a requirement, an order or an issue; the record alone changes none of them |
| No more than needed | Leave out what does not concern the matter, such as remarks on a person |
| Those who listen | You should say to the other side that you are writing down or recording what is said |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Understood by a third | Check that someone who was not there can tell who promised what to whom |
| True to the exchange | Check the record against the message or the notes, and with the other side where something hangs on it |
| Everyone reached | Check for a notice that each one who had to get it stands in the record, as reached or as still to be reached |
| Nothing left open | Check that each open point has a day and someone who looks after it |
| Can be found | Check that the record is reached from what it concerns |

## Relations

| Work product | Relation to the record |
|---|---|
| the communication procedure | says who is told what and which exchanges are recorded |
| the information management plan | says where the records are kept and how long |
| the user notification | is a message whose sending the record shows |
| the meeting minutes; the review minutes | record a meeting with its agenda and its outcome |
| the decision record | holds a decision with its reasons, to which an exchange can have led |
| the customer request | is what a customer asks for, followed to its answer |
| the change request | carries a change somebody has asked for in the exchange |
| the contract | says which messages between the parties have to be in writing |
| the commitment record | holds a promise inside the organization that a project relies on, to which an exchange can have led |

## Example

Where you form a record that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
