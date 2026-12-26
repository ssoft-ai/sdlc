---
name: audit-plan
description: Forms and keeps the audit plan - which processes, services or products are audited, what for, against what, by whom, when and how, and what becomes of the findings -, such as an audit programme for a year, an audit strategy, an audit procedure, or the questions, the sample and the day of a single audit, what it holds, its states, how it is checked, and an example. Use when internal audits or audits of a supplier are set up, scheduled, announced or moved; when an auditor is to be found, or it is asked who may audit whom; when it is to be settled what an audit asks, which records it looks at, or how its findings are recorded and followed. Not for the report of an audit or its findings, for the checks and reviews every change goes through, for rating how capable a way of working is, nor for testing a product.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Audit plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the audit plan - "the plan" below: which audits are held, and how.
It takes the form the project or the organization keeps its rules in, such as a page, a section of the quality plan or an annex of an agreement.
The audit programme, the audit strategy, the audit procedure and the plan of a single audit are parts of it, and may stand apart from it.
The quality plan, the evaluation report with the report of an audit, the review minutes and the process assessment plan are other work products.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan has those audited and those who audit agree beforehand on what is asked, so that the result is believed and followed.
It serves the outcomes procedures implemented and criteria defined.
It is read by those who asked for the audits, by the auditors and by those whose work is audited.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the questions of a single audit, hold the elements that part needs.
An element recorded elsewhere, such as in the quality plan or in an agreement, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose audits the plan covers and for which time, its version or its date, its state, who decides on it, and what changed since the version before |
| Purpose | always | which need the audits serve, such as a question of a customer, a requirement from outside or a fault that came back, and what one is to know after them |
| Approach | another way of getting to know this was open | the ways considered, such as an auditor from outside, what they were judged by, and the way taken with the reason |
| Audits | always | each audit or each kind of audit, with the process, the service, the product or the other activity it looks at and its day, its milestone or how often it is held |
| Priority | always | what is audited first and why, such as by the harm a failure does, by what has changed or by what the last audit found |
| Left out | a reader could expect something to be audited that is not | what, and why |
| Criteria | always | for each audit, what it is held against, by its version, or that the version in force on its first day counts |
| Questions | always | for each audit, the questions it has to answer, and for each question the work products and the records looked at |
| Method | always | how the answers are found, such as by reading, by asking or by watching; how much is looked at; and who chooses the sample, and when |
| Auditors | always | who leads and who conducts each audit, what they have to know for it, and how they stand to what they audit |
| Duties | always | who plans the audits, who answers for those audited, who writes the report, who keeps the records, who starts a corrective action and who carries it out |
| Course | always | the steps of an audit from its announcement to its closing, with who takes each and by when; what has to hold for it to begin and for it to end; and what is done where it cannot go on, such as where a record is missing |
| Means | always | the people, the time, the places, the access and the tools an audit needs, and who provides them |
| Agreement | always | the answer of those audited to the scope, the questions, the course and the means, with who gave it and when; and, for a party outside such as a supplier, the point of the contract that gives the right to audit it |
| Findings | always | what counts as a finding, how findings are graded, what is recorded of each, and what is done at once with one that cannot wait |
| Report | always | what each audit leaves, who gets it and by when, and how those audited correct the facts and answer |
| Corrective actions | always | where they are recorded, who decides on them, and who checks, and when, that they have helped |
| Records | always | which records of the audits are kept, where, how long, and who may read them |
| Limits and risks | something can keep an audit from being held or from showing the truth | each, with what is done about it |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Prepare an audit
    InForce --> InForce: Conclude an audit
    InForce --> InForce: Revise
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and gives no one the right to audit |
| In force | is what the audits are held by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | has no audit left to hold, and is kept with the records of its audits |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | audits are asked for, or an agreement or a rule the records state calls for them | a draft holding the elements known, with the days still to be agreed marked as such |
| Put in force | the party that asked for the audits; the agent, who records the decision | the draft passes the checks below, and those audited have given their answer to it, and have agreed where the audit cannot be held without that | the decision recorded, and the auditors and those audited told their days |
| Prepare an audit | whoever leads the audit; the agent, where the user has it do so | the time the course names before an audit is reached | the day, the questions, the records, the people and the access confirmed with those audited, and each departure from the plan noted |
| Conclude an audit | the agent | the report of an audit is issued, or the audit was given up | the day and the reference to the report, or the reason, entered in the plan, and the audits to come looked at anew by what this one showed |
| Revise | the party that asked for the audits; the agent, who records the decision | an audit has to move, or its subject, its criteria or the order no longer fits, such as after a serious problem | the change recorded with its reason and the decision, the earlier text retrievable, and the auditors and those audited told |
| Drop | the agent, on the decision that drops it | the audits are no longer wanted | the reason recorded, and those already told informed |
| End | the agent | the last audit is concluded, or a decision ends the audits or puts another plan in its place | the end recorded with its date, and each open finding passed to whoever follows it |

## Work

Do the work on the plan by the tasks of `quality-assurance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Harm first | Put first what does the most harm where it fails, not what is easiest to look at |
| Questions that can be answered | Word each question so that a record, a person or a look at the work can answer it, and so that a no is possible |
| Not one's own work | Let no one audit what they made, decided or answer for |
| No one independent | Where nobody in reach is independent, propose someone from outside, or call the check an evaluation of one's own work and no audit |
| Sample | Have the auditor choose the sample, not those audited |
| Last time | Take the findings still open from an earlier audit into the questions of the next one |
| Look, do not copy | Where a record holds data of persons or secrets, say how the auditor sees it without a copy being made |
| Announced | You should announce an audit early enough for the people and the records to be there |
| The way of working | You should ask how the work is done, not how well a person does it |
| Number | You should plan no more audits than the auditors have time for and those audited can answer |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Answerable | Check for each question that the records named can answer it |
| Independent | Check for each audit that its auditors have no part in what they audit |
| Purpose reached | Check that the answers to the questions, taken together, tell what the purpose asks for |
| Obligations | Check that each audit an agreement or a rule the records state calls for stands in the plan |
| Can be held | Check that the people named are free on the days named, and that the access is given before them |
| A finding followed | Follow a finding from the day it is made to its closing, and check that at each step someone is named |

## Relations

| Work product | Relation to the plan |
|---|---|
| the quality plan | names the audits among all evaluations of a project; the plan says how they are held |
| the evaluation report | is the report of an audit, with its findings and the answer to them |
| the review minutes; the communication record | hold what was said and agreed in the meetings of an audit |
| the problem report | carries a finding to its resolution |
| the corrective action register | holds the actions that follow from the findings |
| the contract | gives the right to audit a supplier, or the duty to be audited |
| the process assessment plan | says how the capability of processes is rated on a scale; an audit asks whether what was set is kept to |
| the configuration management plan | sets the audits of the configuration |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
