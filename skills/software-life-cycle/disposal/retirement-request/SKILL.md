---
name: retirement-request
description: Forms and keeps the retirement request - the request to take a product, a service, a version, a component, a device or a project out of use for good, with what it is, how long it has been there, why it should go, by when, who relies on it and who decides -, such as a proposal to switch off an old interface, to sunset a tool nobody maintains or to end a project, and the answer to it, what it holds, its states, how it is checked, and an example. Use when somebody wants something switched off, dropped or no longer supported and it is not decided yet; when it is asked whether something can go, or why it is still there; when such a request is judged, accepted, declined or put off, or an accepted one is taken back. Not for judging whether a project is still worth its cost, for how the retirement is carried out step by step, for telling the users of it, for the record of what was removed, for removing a function of a product that goes on, nor for taking back a faulty release.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Retirement request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the retirement request - "the request" below: the proposal that something leaves its use for good, and the decision on it.
It takes the form the project defines, such as an issue, a page, a mail to whoever decides or an entry on the agenda of a review.
What such a place shows by itself, such as who asks and when, belongs to the request and is not written again.
The retirement plan, which says how and in which steps it is done, the notification of the users and the record of what was removed are other work products.
The terms and the tasks of `disposal` apply to it; the rules below add what concerns the request itself.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The request lets the one who decides see what is lost and what is gained when the thing goes, before anybody begins to remove it.
It serves the outcomes constraints provided and elements disposed.
It is read by whoever decides on it, by those who run or support the thing, by those who rely on it, and by whoever plans the retirement.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.
For a small tool of a single team, some lines are enough.
In the answer to a question whether something can go, say who relies on it and how you know, what speaks against it, and who decides.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the date of the request, and an identifier where the project gives one |
| What is to go | always | its name and version, down to the part meant, with some words on what it does, where it runs and who keeps it; and what of it stays |
| Requested by | always | who asks for it, and in which role |
| Lifetime | always | since when it has been in use, how long it was meant to last or is promised to last, and what state it is in, such as no longer corrected |
| Reason | always | why it should go, with facts where there are any, such as its use, its cost or its faults |
| Date | always | by when it is to be out of use, what this date rests on, and by when the decision is needed |
| Who relies on it | always | the users, other systems and agreements that rely on it, how this was found out, and what is not known |
| In its place | something takes over what it does | what, whether it is there already, and what is missing in it; or that nothing does |
| If it stays | always | what happens if it is not retired, with what it goes on costing |
| Other ways | there is a way short of retiring it | each, such as to give it to somebody else or to keep it for some users, and why it is not proposed |
| Bound to be kept | something of it has to be kept, such as data by an agreement | what, and by which rule |
| Effort | somebody decides by it | roughly what the retirement takes, in time and money |
| Approver | always | who decides on it, and who has to be heard before |
| Decision | it was decided on | accepted, declined or put off, by whom, when and why, with its conditions and who does what next |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Submitted: Submit
    Submitted --> Submitted: Add
    Submitted --> Accepted: Accept
    Submitted --> Declined: Decline
    Submitted --> PutOff: Put off
    PutOff --> Submitted: Take up again
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    PutOff --> Withdrawn: Withdraw
    Accepted --> Submitted: Reopen
    Declined --> Submitted: Reopen
    Accepted --> Completed: Complete
    Completed --> [*]
    Declined --> [*]
    Withdrawn --> [*]
    PutOff: Put off
```

| State | The request |
|---|---|
| Draft | is being written, and nobody has to act on it |
| Submitted | lies with the one who decides; the thing goes on as before |
| Put off | waits for a day or an event that is named, and the thing goes on as before |
| Accepted | is what the retirement is planned and carried out by |
| Declined | was answered with no, with the reason; the thing stays in use |
| Withdrawn | was taken back by the one who asked |
| Completed | has been carried out, and refers to the record of it |

## Transitions

Move a request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | somebody wants something taken out of use, or what is found shows that it is no longer used or cannot be kept up | a draft holding the elements known, with the use measured where it can be |
| Submit | the one who asks; the agent, on their word | the draft passes the checks below | the request with the one who decides, and those who have to be heard told |
| Add | the agent | a user, a cost or a date comes to light before the decision | the addition visible as one, and the one who decides told |
| Accept | the one who decides; the agent, who records it | those who have to be heard were heard, and the request is to be followed | the decision with its reason, its conditions and the date; whoever plans the retirement, runs the thing or supports it told |
| Decline | the one who decides; the agent, who records it | the thing is to stay | the reason, with what would have to change for another answer; and whoever asked told |
| Put off | the one who decides; the agent, who records it | it cannot be decided yet, such as while the replacement is not there | the reason, the day or the event at which it is looked at again, and who does that |
| Take up again | whoever was named for it; the agent, who brings it up | the day or the event has come | the request brought up to date and again with the one who decides |
| Reopen | the one who decides; the agent, who records it | something new speaks against the decision, such as a user nobody knew of or a use that has ended | what is new in the request; for an accepted one the retirement stopped where it stands, and those told who were told of it |
| Withdraw | the one who asked; the agent, who records it | the reason for it is gone | the reason, and those told who had the request |
| Complete | the agent | the retirement is accepted as done | the reference to the record of what was removed, and whoever asked told |

## Work

Do the work on the request by the tasks of `disposal`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Measured use | Find out from what is recorded who uses the thing, such as its log, and say over which time; the users known are seldom all |
| Unknown is not unused | Say what you could not find out, and never take silence for no use |
| Rare use | Look for uses that come seldom, such as at the end of a year, before you call something unused |
| Nothing before the decision | Switch off and remove nothing on a request that is not accepted |
| The date from what it needs | Derive the date from what those who rely on the thing need for moving, and from what they were promised |
| Against it too | State what speaks against the retirement as fully as what speaks for it |
| Promises first | Where the date is before the end of what users were promised, say so, and have that decided too |
| Ending a project | For a project to be ended, say what becomes of its results, its people, its obligations and its open work |
| No plan in it | You should leave the steps to the retirement plan, and give no more of them than the decision needs |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Told apart | Check that it can be told exactly what goes and what stays |
| Can be decided | Check that the one who decides could answer with yes or no without asking further |
| Nobody left out | Check that each who relies on the thing, by its records and its agreements, stands in it |
| Right approver | Check that the one named may decide on this thing |
| Dates | Check the date against what was promised on the support, and against the plans of what takes its place |

## Relations

| Work product | Relation to the request |
|---|---|
| the software retirement plan | says how an accepted request is carried out |
| the disposal strategy | is derived from the request where a system with more than software is disposed of |
| the user notification | tells the users, once the request is accepted |
| the disposal record | records what became of each thing |
| the maintenance strategy | says how long something is supported, which the date has to agree with |
| the change request; the modification request | ask for a change of something that goes on; a function dropped from it is such a change |
| the decision record | holds the reasons of the decision where it binds beyond this case |
| the portfolio record | holds a project to be ended, with its assessment and the decision on it |
| the product need assessment | can show that a product is no longer needed |
| the customer request | can bring the wish of a customer to have something removed |

## Example

Where you form the request or a template for it and the project sets no form of its own, read `references/example.md` and follow its form.
