---
name: commitment-record
description: Forms and keeps the commitment record - what a person, a team or a management has promised inside an organization to give or to do, such as people, hours, money, equipment, rooms, a duty taken on or the backing of a change, with how much, from when to when, on which terms, and who agreed -, such as the yes of another team that lends someone for a month, the word of a management that backs an improvement, or the terms agreed with a person before they take a role or a night duty, what it holds, its states, how it is checked, and an example. Use when people, time, money or means are promised, or such a promise is changed or taken back; when it is to be made sure that a promise is meant alike by everyone and can be kept; when it is asked what a team or a colleague promised and until when, or whether it was kept. Not for asking for resources or dividing them among projects, for a contract with a supplier or a customer, for the levels a service is to reach, for the data kept on a person, nor for a note of a talk.
metadata:
  sdlc-refines: project-planning
  sdlc-level: work-product
---

# Commitment record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `project-planning` for its work product, the commitment record - "the record" below: it holds what someone has promised to give or to do for a project or an organization, and who agreed to it.
It takes the form the project keeps such things in, such as a page, a comment under the request, a message with its answer or a sheet in the personnel folder.
The resource request, the contract, the personnel record and the communication record are other work products.
The terms and the tasks of `project-planning` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `project-planning` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets those who rely on a promise and those who gave it mean the same by it, and shows in time that it cannot be kept.
It serves the outcomes resources requested and roles defined.
It is read by both sides, by those whose work gives way for it, and by those who keep the plan.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a small promise, a sentence with a name and a date is enough, confirmed by the one who gave it.
Where only a part is asked for, such as the terms of a duty, hold the elements that part needs.
What the request or the plan says needs only a reference.
Answer a question on who promised what, or whether it was kept, from the record, in a sentence.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that says what is promised, its date, from when it holds, its state, and an identifier where the project gives one |
| Parties | always | who promises, for which person, team or organization, and to whom; and each other person whose time or work it takes |
| Promise | always | what is given or done, in words by which one can tell whether it was kept |
| Purpose | always | the project, the change or the work it is for, with the reference to the request or the decision it answers |
| Resources | it takes people, time, money, equipment, rooms or other means | each, with how much of it, and from when to when |
| Funding | it takes money | from which budget, and who granted it |
| Duties of the receiver | the one who receives has something to do for it | what and by when, such as introducing someone or giving a thing back whole |
| What gives way | it takes time or means from other work, or changes how others work | what waits or changes, for whom, and that they have accepted it |
| Backing | it carries a change others have to go along with | who in the management backs it, and what that person does when it meets resistance or lacks something |
| Conditions | it holds only under a condition | the condition, and what holds where it is not met |
| Terms with the person | a person takes on a role or a duty | what the person does, when and how much, what they may decide, what they get for it, such as time off or training, and who stands in |
| Ground | always | by what one knows that it can be kept, such as the free time counted, the money granted or a skill shown |
| When it cannot be kept | always | who tells whom, how soon, and who decides what is done then |
| End | always | the day or the event with which it ends, how either side can end it before, and what is given back |
| Agreement | always | who agreed for each side and when, by a signature or another word that can be shown; an agreement still missing is marked as open |
| Changes | it was changed | what, why, when, and who agreed |
| Outcome | it has ended | whether it was kept, and what was otherwise than promised |

## States

```mermaid
stateDiagram-v2
    [*] --> Proposed: Form
    [*] --> InForce: Write down afterwards
    Proposed --> Proposed: Answer otherwise
    Proposed --> InForce: Agree
    Proposed --> Declined: Decline
    InForce --> InForce: Change
    InForce --> Concluded: Conclude
    InForce --> Released: Release
    Declined --> [*]
    Concluded --> [*]
    Released --> [*]
    InForce: In force
```

| State | The commitment |
|---|---|
| Proposed | is worded, and not everyone it binds has agreed; nothing rests on it |
| In force | binds those who agreed, and the plan can rest on it |
| Declined | was not given, and is kept with the reason |
| Concluded | has been carried out or its time is over, and says whether it was kept |
| Released | holds no longer, although it was not carried out to its end, and is kept with the reason |

## Transitions

Move a commitment between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | someone is asked for a commitment or offers one, or a decision needs people or means to be carried out | the wording with each one who has to agree |
| Write down afterwards | the agent | a promise was given in a talk or is being carried out already, and nobody has written it down | the wording sent to the one who gave it and confirmed by them, with the day it was given; what they do not confirm is worded anew by Form |
| Answer otherwise | whoever is asked to agree; the agent, who records it | one of them agrees to less, to another date or under a condition | the new wording with everyone it binds, and the former answers asked for anew where it touches them |
| Agree | each one it binds; the agent, who records the answers | each has seen the same wording | the agreement of each recorded with its date, the plan brought in line, and those whose work gives way told |
| Decline | whoever is asked to agree; the agent, who records it | one of those it needs says no and no other wording is found, or what it was for is given up before all have agreed | the reason recorded, and the one who relied on it told |
| Change | each one it binds; the agent, who records it | what was promised is no longer enough, needed or possible, or someone takes the place of another | the change agreed on by those it touches, recorded with its reason, and the plan brought in line |
| Conclude | the agent, on the word of the one who received | what was promised is done, or its time is over | whether it was kept recorded, what was lent given back, those who gave it told, and what is still missing asked for anew or left |
| Release | the side that has the right to, or both; where neither can give way, whoever stands above both; the agent, who records it | a side cannot or does not want to go on, or the work it is for is given up | the end recorded with its day and its reason, what is still owed or lent settled, and those who relied on it told before the day |

## Work

Do the work on the record by the tasks of `project-planning`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the one who can | Take a commitment only from someone who controls what is promised, and ask whoever leads a person as well as the person |
| Nobody says yes for another | Record an agreement only as it was given, and mark each one you do not have as open |
| Words that can be kept | Put an amount and a date in place of words such as "support", "soon" or "as needed" |
| Meant alike | Send the wording to those who agreed in a talk, and ask whether that is what they meant |
| Counted | Before it comes into force, add up what the same person, money or thing is promised to elsewhere |
| What gives way | Ask what waits for it, and do not take "nothing" for an answer where the time comes from someone who is busy |
| Two want the same | Where projects want the same person or thing, have the one who stands above both decide, and record it with each of them |
| An early word | Agree on the sign by which one sees that it is in danger, and treat a warning as help and not as a breach |
| Looked at | Compare what was given with what was promised at each review of the plan |
| Contract instead | Where money is paid for it, or another organization binds itself, propose a contract in its place |
| Private matters | Keep pay and personal reasons out of a record others read, and refer to where they stand |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| A single sense | Check that someone who was not there would tell from it, on the last day, whether it was kept |
| Accepted | Check that the agreement of each one it binds can be shown, and that no other name is given as agreed |
| Can be kept | Check the amounts against the free time, the money and the means there are, with all other promises counted |
| Covers the request | Check it against the request, and that each difference has been told to those who asked |
| Same in the plan | Check that the plan counts on this and nothing beyond it |

## Relations

| Work product | Relation to the record |
|---|---|
| the resource request | asks for what the record promises, and holds the answer itself where that is enough |
| the project authorization record | lets a project begin, and gives it its lead and its means as a whole; the record holds what a single person or team has promised to it |
| the project plan | rests on what is promised, and says when it is needed |
| the personnel record | takes up the role and the time of the person from it |
| the organizational structure description | says who may promise what, and takes up a duty that lasts |
| the human resource management plan | says how one comes to people nobody can promise |
| the communication record | holds the talk or the message in which something was promised; what the plan rests on is taken from it into the record |
| the contract | takes its place where another organization is bound or something is bought |
| the improvement plan; the reuse plan | name the changes whose backing the record holds |
| the decision record | holds why it was decided so, where projects wanted the same |
| the progress report | tells whether what was promised has come |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
