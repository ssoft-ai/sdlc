---
name: incident-report
description: Forms and keeps the incident report - what happened to a running service, whom it affected and how, how it was brought back, why it could happen and what is changed so that it does not happen again -, such as a post-mortem, a notice to customers after an outage or a summary for the management, what it holds, its states, how it is checked, and an example. Use when an outage, a loss of data, a security incident or a breach of an agreed service level is recorded, told to others or looked back on; when the course, the cause or the lessons of an incident are asked for; when several incidents are looked at together. Not for restoring the service, the rules on who is called, nor for a defect no one met in operation.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Incident report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the incident report - "the report" below: what is known of an operational incident and what follows from it; also called a post-mortem.
It takes the form its readers need, such as an entry in the tracker, a page or a message to the customers.
A problem report that already holds the elements below is the report, and you form no other.
A report on several incidents and an opportunity report, on an event that did or could bring something good, are forms of it.
An answer to a question takes the rules below without becoming an output of the project.
The test incident report, the problem report, the installation record and the product operation guide are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those affected know what happened to them, and lets the project keep it from happening again.
It serves the outcomes performance monitored and customer supported.
It is read by the operators, by those who resolve problems, by the customers affected and by those who answer for the service.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
Leave out of the report how you checked the report, and tell that to the user.
In a report for readers outside the project, hold what happened, its effect, its state and what they have to do, and of the rest what they need.
Where a gap lets in someone who has no right to, tell them what was reached through it, and leave out the way in, such as the address or the steps, as long as the gap may be open anywhere.
An element recorded elsewhere, such as in the problem report, needs only a reference.
In a report on several incidents, hold the summary, the effect, the cause and the actions for all of them together, and leave the course and the place of each to its own report.
In an opportunity report, take the event for the incident, and what it brought or could bring for the effect.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the report is kept | its identifier, who formed it and when, its state, and who or what first reported the incident |
| Summary | always | in the first lines, what did not work, for whom, how long, whether it is over, and anything still owed to those affected, with its day |
| Effect | always | who was affected and how, in numbers where they are known, with what is lost for good |
| Severity and priority | the project sorts its incidents by them | the category, the severity and the priority, each as far as the project has a scale for it, and who set them |
| Responsible | the incident is not over at once | who answers for it, and, where it was passed on, to whom and when |
| Course | always | when it began, was noticed, was passed on and ended, and what was done between, each with its time and the time zone |
| Place | always | the environment, the part of the system and its version |
| Restoring | the service was brought back by an action | what brought it back, and whether that is a remedy or a way around |
| Cause | always | what made it happen, with the evidence, or that it is not known or not sought and why |
| Noticing | the incident could have been noticed or ended sooner | what delayed it, such as a missing alarm or a step the guide lacks |
| Obligation | an agreement or a rule the project works by is touched, such as a service level or a duty to notify | which, how far it was missed, and what it asks for and by when, as a duty and not as a choice |
| Data concerned | data was lost, changed or seen by others | whose and which data, never the data itself |
| Actions | something is to be done so that it does not happen again or does less harm | each action, with who does it, by when, and its state; an action, a person or a day not agreed to is marked as proposed |
| Related | something recorded bears on the incident, such as a like incident, a known problem or a complaint | each, by its identifier |
| Several incidents | the report looks at several together | their number by kind, how they were answered, what repeats, what they share, the trend, what follows from it, and the reference to the report of each |
| Lessons | the incident teaches something others can use | what, and to whom it is passed |
| Opportunity | the event did or could bring something good | what it makes possible, and what is done to have it |
| Told | others were or are to be informed | who was told what, and when |
| Approval | the project requires one for the remedy or the report | who gave it, and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Open: Update
    Open --> Issued: Issue
    Issued --> Issued: Update
    Issued --> Issued: Correct
    Issued --> Closed: Close
    Closed --> Closed: Correct
    Closed --> [*]
```

| State | The report |
|---|---|
| Open | is written while the incident goes on or is looked into |
| Issued | was given to its readers with what is known of the cause |
| Closed | has each of its actions done or passed on, and is kept as a record |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent | an operational incident or an opportunity arises, a past one is to be recorded, or several are to be looked at together | what happened, for whom and since when written, or which incidents are looked at |
| Update | the agent | something is found or done about the incident or one of its actions | the time and the fact added, and those informed who are to be told |
| Issue | the agent; the party that approves it, where an approval is required | the incident is over and the report passes the checks below | the report given to its readers, and each action passed to those who do it |
| Correct | the agent | an issued or closed report is found wrong or incomplete | the correction with its date, given with what was wrong to those the earlier one reached |
| Close | the agent | no action is open: each is done, dropped with a reason or carried on in a problem report | the closing and the state of each action recorded, each with its date |

## Work

Do the work on the report by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Service first | Do nothing for the report that delays bringing the service back |
| From the sources | Take the times and the numbers from the logs, the monitoring and the messages |
| Source named | In a report that is kept, name the source of the times and the numbers |
| Known and assumed | Mark what is assumed |
| What, not who | Tell what the system and the rules allowed to happen |
| No one blamed | Name no person who worked on the system as the cause |
| Deeper than the trigger | You should ask on from the trigger until something is found that can be changed |
| Actions that change something | Name as an action a change of the system, of its watching or of the way of working, not a call for more care |
| Few actions | You should keep the actions to those the project is going to do |
| Message during the incident | Where those affected are told while it goes on, say what does not work, what they can do and when they hear again |
| Told wrongly | Where a message about the incident proves wrong, tell those it reached what was wrong and what holds instead |
| Extent | You should give the report the extent the effect calls for, such as a few lines for a short disturbance |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Times agree | Check that the course has no gap that matters and agrees with the duration stated |
| Cause shown | Check that the cause explains each effect stated, or is named as not known or not sought |
| Actions meet the cause | Check that each cause found, and each delay, has an action or the reason for none |
| Fit for the reader | Check that a report for readers outside holds no secret, no data of others and nothing that helps repeat an attack |

## Relations

| Work product | Relation to the report |
|---|---|
| the problem report | carries the cause of the incident to its resolution |
| the problem management plan | says how incidents are handled, what their severities are and who is called |
| the product operation guide | held the steps taken, and is revised where they were wrong or missing |
| the installation record | records the installation an incident came from |
| the corrective action register | holds the state of the actions, where they are kept apart |
| the service report | sums up the incidents of a period |
| the knowledge management record | keeps a lesson of the incident for others |
| the test incident report | reports what a test met, not what happened in operation |
| the user notification | tells of a change or an interruption that is planned |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
