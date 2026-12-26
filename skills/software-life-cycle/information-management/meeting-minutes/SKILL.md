---
name: meeting-minutes
description: Forms and keeps the minutes of a meeting with its agenda - what it is for, who takes part, which topics come up, what was reached and decided, what stays open, who does what by when, and when one meets next -, such as an invitation with an agenda, or the minutes of a kick-off, a weekly team meeting or a meeting with a supplier, by video too, what they hold, their states, how they are checked, and an example. Use when a meeting is prepared or called off; when notes, a transcript or a recording are turned into minutes or action items; when minutes are sent round, corrected or disputed; when it is asked what was agreed in a meeting or what became of it. Not for a review that judges a document, a change or a project, for a call, a talk or a chat nobody was invited to beforehand, for the reasons of a decision that binds beyond the meeting, nor for settling which meetings a team has.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Meeting minutes

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the meeting minutes - "the minutes" below: the agenda of a meeting, and the record of what came of it.
They take the form the project keeps them in, such as a page that begins as the agenda and is filled in as the meeting goes on, an entry in the tracker or a mail.
The agenda and the minutes of a meeting between the parties of an agreement are this work product too.
The review minutes, the communication record, the decision record and the corrective action register are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the minutes themselves.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The minutes let those who come be prepared, and hold those who came and those who did not to the same outcome.
They serve the outcomes information handled and information available, and the outcomes of the process that holds the meeting.
They are read by those invited, by those who have something to do afterwards, and by the other party of an agreement.

## Content

Hold in the minutes each element below whose condition holds, complete as its last column states.
Before the meeting, hold the elements of the agenda: Identification to Earlier minutes, and Next meeting where it is known.
For a short meeting, an element may take a few words, and a topic nobody has anything to say on needs no line.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which meeting it is, its date and time, and its place or the means by which it is held |
| Purpose | always | what is to be known, decided or agreed when the meeting ends |
| Participants | always | who is invited and who came, each with the party or the role they speak for, and who left earlier where a decision fell without them |
| Agenda | the meeting is still to come, or was called with an agenda | the topics in their order, each with who brings it, what is wanted of it, such as a decision or an opinion, and its time where that is short |
| Preparation | something has to be read or brought along | what, by whom, and where it is found |
| Earlier minutes | an earlier meeting bears on this one | the reference to its minutes, and the state of each point they left open |
| Outcome | always | for each topic, what was reached, in as few words as let an absent person follow |
| Decisions | something was decided or agreed | each, with who decided it and the reason, and whether it still needs someone's word |
| Questions raised | a question or an objection was raised that bears on the outcome | each, with who raised it and the answer it got |
| Open questions | a question stayed open | each, with who settles it and by when |
| Actions | someone is to do something | each, with a single person, the day it is due, and where it is followed |
| Next meeting | there is a next one | its day or what it waits for, and the topics known already |
| Recording | always | who wrote the minutes, who got them and when, and until when a correction can be asked for or who agreed to them |

## States

```mermaid
stateDiagram-v2
    [*] --> Called: Call
    [*] --> Draft: Record
    Called --> Called: Change
    Called --> Cancelled: Cancel
    Called --> Draft: Record
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Closed: Close
    Cancelled --> [*]
    Closed --> [*]
```

| State | The minutes |
|---|---|
| Called | are the agenda of a meeting to come |
| Draft | are being written, and no one can be held to them yet |
| Issued | are with those invited, and count as what was agreed |
| Cancelled | are the agenda of a meeting that was not held |
| Closed | leave nothing open that is not followed elsewhere, and are kept |

## Transitions

Move the minutes between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Call | the agent, for whoever calls the meeting | something needs several people at the same time | the agenda with those invited, early enough for what has to be prepared |
| Change | the agent, for whoever calls the meeting | a topic, the time or a participant changes, or someone without whom a topic cannot be settled cannot come | those invited told of the change |
| Cancel | whoever called the meeting | its purpose is reached or gone, or those it needs cannot come | those invited told, with what becomes of the topics |
| Record | whoever the meeting names, or the agent from the notes or the recording | the meeting is held | a draft holding each element whose condition holds |
| Issue | whoever wrote the draft | the draft passes the checks below | the minutes with those who came, those who were invited and those who have something to do |
| Correct | whoever wrote the minutes | someone who came says that they do not tell what was said or agreed | the correction agreed by those it concerns and sent to all who had the minutes; where they do not agree, both views |
| Close | the agent | each action and each open question is settled, or has been taken over by the tracker, a register or the agenda of the next meeting | where each went noted |

## Work

Do the work on the minutes by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Is a meeting needed | You should propose a message in place of a meeting where nobody has to answer anybody |
| Purpose first | Write the purpose so that everyone can tell at the end whether it was reached |
| Those it needs | Name for each decision wanted who has to be there for it |
| Outcome, not course | Write what was reached and why, not who said what in which order |
| Said, not made up | Write no decision, owner or day that nobody named; where one is missing, put it down as open and ask |
| Decided or thought about | Keep apart what was decided, what was proposed and what was only thought about |
| Whose word it needs | Where those present may not decide something, such as a change of a contract, write it as a proposal, and name who decides and in which form |
| Read out | You should have the decisions and the actions read out before the meeting ends |
| Soon | You should send the minutes on the day of the meeting or the next |
| Followed elsewhere | Enter each action where the project follows its work; the minutes do not follow it |
| From a transcript | Where the minutes are made from a transcript, check names, numbers and dates, which it often gets wrong, and leave out what was not meant for the record |

## Checks

Check the minutes by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the minutes, complete as Content states |
| Understood by the absent | Check that someone who was not there can tell what was decided and what they have to do |
| Purpose reached | Check that the outcome says of the purpose whether it was reached |
| Every topic | Check that each topic of the agenda has an outcome or was put off |
| Someone and a day | Check that each action and each open question has a person and a day |
| True | Check each decision against the notes or the recording |
| Nothing beyond the power | Check that no decision goes beyond what those present may decide |

## Relations

| Work product | Relation to the minutes |
|---|---|
| the review minutes | record a meeting or another review that judges a work product, a service or the state of a project |
| the communication record | records an exchange nobody was invited to beforehand, and that the minutes were sent |
| the communication procedure | says which meetings there are, and who takes part |
| the decision record | holds a decision that binds beyond the meeting, with the options weighed |
| the corrective action register | follows the actions against a problem |
| the change request | asks for a change the meeting wants |
| the contract | says what the parties may settle in a meeting and what needs a form of its own |

## Example

Where you form an agenda or minutes and the project sets no form of its own, read `references/example.md` and follow its form.
