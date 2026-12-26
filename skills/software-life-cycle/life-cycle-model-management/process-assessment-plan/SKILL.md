---
name: process-assessment-plan
description: Forms and keeps the plan of a process assessment - which ways of working are looked at and how far, by which method and scale, on what evidence, by whom, when, and what becomes of the results -, such as the plan of a maturity or capability assessment, of a health check of a team's way of working or of a look at the processes of a supplier, or the standing procedure for such assessments, what it holds, its states, how it is checked, and an example. Use when it is to be found out how well processes are carried out, or whether an organization is ready for something; when the scale, the questions, the sample, the interviews or the assessors are settled; when such a plan is agreed, changed or stopped. Not for an audit of whether set rules are kept, for a figure followed all the time, for writing up what was found, or for planning the improvements that follow.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Process assessment plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the process assessment plan - "the plan" below: what an assessment of processes is to find out, and how it goes.
It takes the form the organization keeps its plans in, such as a page, an issue or a document agreed with a supplier.
The assessment goals and the assessment method are parts of it, and may stand apart.
A process assessment procedure, which holds for every assessment of the organization, is this work product too; the plan of a particular assessment then refers to it.
The process assessment report, the audit plan, the improvement plan and the measurement plan are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets the sponsor get an answer worth its cost, and lets those assessed know beforehand what is looked at and what is done with it.
It serves the outcomes rules established and processes maintained.
It is read by the sponsor, by those assessed, by those who assess, and by whoever repeats the assessment later.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For a small assessment, an element may take a few words, and several may share a table.
Where the plan is a procedure for every assessment, hold what is alike for all of them, and say what the plan of each has to settle.
An element recorded elsewhere, such as in the procedure or in a method taken over, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is assessed, the version of the plan or its date, its state, and who formed it |
| Sponsor | always | who commissions the assessment, and how they stand to those assessed, such as their manager or their customer |
| Goals | always | what the assessment is to find out, which goal of the organization this serves, what is decided by the result and by whom, and by what one will tell that the assessment has done its work |
| Processes | always | each process looked at, the description or the set of processes it is compared with, and the highest level of the scale it is looked at for |
| Those assessed | always | the projects, the teams or the parts of the organization whose work is looked at, how many people they are and what they do, what they make and for whom, and how large, how critical and how complex this is and which qualities matter in it |
| Left out | a reader could expect something else to be looked at | what, and why |
| Scale | always | the values a process can get, and what has to be found for each of them, so that different people arrive at the same value; and how the values of single cases become the value of the whole |
| Evidence | always | what is looked at and who is asked, how much of it, with the least that is enough, how the cases are chosen, and what is done where the evidence is missing or disagrees |
| Course | always | the steps from the beginning to the report, such as telling those assessed what is coming, collecting the data, checking them, rating and reporting, each with who does it and when; and the method they are taken from, where there is one |
| Assessors | always | who assesses, who leads and answers for the result, what each of them does, what whoever leads has to know or to have done before and whether they have, and what each has to do with the work they rate |
| Those who help | always | who of those assessed takes part, with what and for how long, and who gives access to the records |
| Limits | something bounds the assessment | each, such as the longest it may last, people who are hard to reach or a part that has to stay out |
| Cost | always | the time of each person or group and the money, and who has given them |
| Something besides | more is to be collected than the ratings need, such as what stands in the way of an improvement | what it is, who asked for it, and how it is collected |
| Use of the results | always | who gets the report, whom it belongs to, what it may be used for and what not, and how long the evidence is kept |
| Confidentiality | something seen or said is not for everyone | what is not passed on and to whom, and which agreement asks for it, where one does |
| What follows | always | how the results become improvements, who decides on them and when, and whether the assessment is repeated |
| Agreement | always | that the sponsor and those assessed have agreed, who for each of them, and when; or that it is still open |
| Occasions | the plan is a procedure for every assessment | when an assessment is held, who may ask for it, and who decides |
| Changes | the plan has an earlier version | what changed, why, and what can no longer be compared because of it |

## States

A procedure for every assessment is not completed by any of them; it stays in force until it ends or another takes its place.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Agree
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and no evidence is collected by it but to try it |
| In force | is agreed, and the assessment goes by it |
| Dropped | was given up before it was agreed, and is kept with the reason |
| Completed | has led to the report, and is kept with it, so that the assessment can be repeated |
| Stopped | was given up on the way, or as a procedure is no longer used, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an assessment is asked for, or the procedure says that it is due | a draft holding the elements known, the goals first |
| Agree | the sponsor and those assessed; the agent, who records the agreement | the draft passes the checks below and is presented to both | the agreement of both recorded, the time of those who take part given, and each of them told what is expected of them and what becomes of it |
| Revise | the sponsor and those assessed whom the change concerns; the agent, who records it | the assessment cannot go as planned, or something else is to be found out | the change recorded with its reason, and those told whose part or whose results it touches |
| Drop | the sponsor; the agent, who records it | nothing would be decided by the result, or no agreement is reached | the reason recorded, and those told who were asked to take part |
| Complete | the agent | the report is issued | what went otherwise than planned noted for the next assessment, and the evidence kept or deleted as agreed |
| Stop | the sponsor; the agent, who records it | the evidence cannot be obtained, an agreement is withdrawn, the answer is no longer needed, or a procedure is replaced or given up | the reason recorded, those who took part told, and settled with them what becomes of what was collected |

## Work

Do the work on the plan by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Decision first | Ask the sponsor what they would do differently by each possible result, and propose to leave the assessment where the answer is nothing |
| Where it matters | You should take the processes the goals depend on or that give trouble, rather than all of them |
| No higher than needed | Set the highest level for each process by the goals, not by the top of the scale |
| Scale before evidence | Settle the scale and the sample before the cases are read or anyone is asked |
| Seen and said | You should have each value rest on what the work has left as well as on what people say |
| Tried first | You should have those who will rate try the scale on a few cases before the rating begins |
| Not in their own case | Have nobody rate work they answer for; where that cannot be avoided, say so in the plan |
| Promise what holds | Do not promise that nobody can be recognized where the group is too small for it; say what will be done instead |
| Compared with before | Where the result is to be compared with an earlier one, keep its scale and its sample, or say what can no longer be compared |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Goals answered | Check that the processes, the levels and the evidence planned can answer each goal, and that nothing is collected that serves none |
| Same value | Check with a case that different people come to the same value by the scale |
| Can be had | Check that the evidence planned exists, and that those who assess can get at it |
| Time adds up | Check the course against the time each person has given, and against the day of the decision |
| Same text agreed | Check that the sponsor and those assessed agree to the same version |

## Relations

| Work product | Relation to the plan |
|---|---|
| the process assessment report | tells what the assessment found, by the scale of the plan |
| the process description; the life cycle policy and procedure | say how the work is to go, which the assessment compares with; the policy may say when an assessment is held |
| the improvement proposal; the improvement plan | take up what the assessment calls for |
| the audit plan | plans to find out whether rules that bind are kept, by someone independent; the plan asks how well the work is carried out |
| the quality plan | plans the evaluations a project makes of its products and its work as it goes |
| the measurement plan | says which figures are collected all the time; the assessment may use them as evidence |
| the contract | holds what a supplier has agreed to let be looked at |
| the reuse plan | can rest on an assessment of how ready the organization is to reuse |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
