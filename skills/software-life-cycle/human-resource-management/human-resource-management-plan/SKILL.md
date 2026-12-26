---
name: human-resource-management-plan
description: Forms and keeps the human resource management plan - which people and skills an organization or a project needs, by when, how they are found, kept and developed, and by which principles people work there -, the staffing or recruitment plan, the human resource needs analysis and the human resource policy included, what it holds, its states, how it is checked, and an example. Use when it is asked how many people or which roles are needed, whether to hire, to train or to engage someone from outside, or what is done when someone leaves; when a job opening is justified or described or headcount is planned; when principles on careers, rewards, performance reviews or team building are set. Not for asking someone to give a project people or time, for the tasks and dates of a project, for how a certain person learns a skill, for the data of a single person, nor for who holds which role today.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Human resource management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the human resource management plan - "the plan" below: how an organization or a project comes to have the people its work needs, and keeps them.
It takes the form the organization keeps such plans in, such as a page in its handbook, a section of the project plan or an issue on a role that is to be filled.
The human resource needs analysis, the recruitment plan and the human resource policy are parts of it, and may stand apart from it.
The project plan, the training plan, the personnel record and the organizational structure description are other work products.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets those who decide on people see what the work lacks before it fails, and lets everyone know what they can count on.
It serves the outcomes skills identified, people provided, skills developed and workforce sustained.
It is read by those who lead the organization and its projects, by those who look for people, by the people it covers, and by the project planning process.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For a small team, a page is enough.
Where only a part is asked for, such as the needs analysis for a role, hold the elements that part needs.
An element recorded elsewhere, such as in the training plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose people the plan covers, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | which goals of the organization or the project the plan serves, and by what one tells whether it does |
| Need | always | for each role the work asks for, the operators of a system included, its duties, the skills and the competence they take, how many people and how much of their time, from when to when, and what this rests on |
| People at hand | always | who is there with these skills, how much of their time is free for the work, to which projects they are assigned, and what is known to change |
| Shortfall | always | where the need is greater than what is at hand, or rests on a single person, and what the work meets without it; or that there is none |
| Limits | something limits how a need can be met, such as money or a date | each limit, and who set it |
| Ways | there is a shortfall | the ways weighed to close it, such as learning, moving someone, hiring, engaging someone from outside or doing less, what they were judged by, and the way taken with the reason |
| Requirements | someone is to be found for a role | what a person has to bring, apart from what would help, and the criteria candidates are compared by |
| Recruitment | someone is hired or engaged | where and how people are looked for, the steps with their dates, who chooses, what becomes of the applications, and what is done where nobody is found |
| Learning | always | which skills people of the organization are to gain, who gives the time and the money for it, and the reference to the training plan; or that nothing has to be learned |
| Retention | people are needed beyond the work at hand | what is done so that they stay, and how one hears in time that someone thinks of leaving |
| Pool | projects are staffed from people kept ready for it | who belongs to it, how someone comes into it, and who assigns from it |
| Absence and leaving | always | who stands in for each role whose absence stops something, and what is done when someone leaves |
| Conditions | people are employed or engaged by it | the working conditions and the benefits offered, or where they stand |
| Requirements from outside | the organization has named a requirement from outside on how people are employed, such as from a law or a contract | each, or where they stand, and who answers for them |
| Reporting | always | who leads whom, and who tells whom what; or the reference to the organizational structure description |
| Principles | the plan holds the policy | the principles by which people are obtained, led and treated, from when they hold, for whom, and who answers for their being kept |
| Careers | the plan holds the policy | which other roles people can grow into, and how they come to them |
| Teams | the plan holds the policy | how teams are put together, and what helps them to work well |
| Recognition | the plan holds the policy | how good work is recognized and rewarded, and who decides on it |
| Evaluation of work | the work of people is evaluated | how often and by whom, and the criteria or where they stand |
| Costs | the plan takes money | each item, and who grants it |
| Assumptions | the plan rests on something not yet certain | each, with what changes where it proves wrong |
| Next look | always | when and by whom the needs and the plan are looked at again |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Fill a role
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed; nobody is promised or refused anything by it |
| In force | is what people are looked for, assigned and developed by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the plan is asked for, or work cannot be done with the people at hand | a draft holding the elements known, the need first |
| Put in force | the party that leads the organization or the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision, with the money it takes | the decision recorded, those with a part in it told, and whoever it changes something for told in person before the others |
| Fill a role | the party that chooses the person; the agent, who records it | someone is found for a role | the role marked as filled with the date from which it is, the other candidates answered, the assignment recorded, and those who wait for the role told |
| Revise | the party that decided on the plan; the agent, who records the decision | the need or the people at hand change, such as when someone leaves or a project begins, or a next look finds that the plan does not hold | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns told |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded, and candidates already spoken to answered |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and each role still open passed to the other plan or given up, with its candidates answered |

## Work

Do the work on the plan by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the work | Derive the need from the work, and not from the people who are there or from someone at hand |
| Lack of what | Before you name a shortfall, find out whether the work lacks a skill, time or something else, such as a tool or a decision |
| Doing less | Set doing less or doing it later beside the ways of obtaining people |
| Until they can | Count the time until someone new can do the work, and the time others give them for it |
| Few demands | Demand of candidates only what the work cannot do without |
| Kept in practice | Write into the policy only what the organization is going to keep to |
| Role, not person | Write of roles, and name a person only where the plan cannot be followed without the name |
| What stays out | Leave out of the plan what a certain person earns, why someone is away, how someone's work is judged and who has applied |
| Two readers | Where a part is not for every reader, such as the costs that show a salary, keep it apart and say who may read it |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Each need met | Check that each shortfall has a way with a date, or a word on what is not done because of it |
| In time | Check that whoever is found or trained can do the work on the day it is needed, the time to find and to introduce them included |
| Nobody twice | Check that nobody is counted for more than their time over all projects |
| Adds up | Check that the need, the people at hand and the shortfall agree, and that the costs add up |
| Same answer | Check that two people who compare a candidate by the criteria would come to the same answer |
| Nobody laid open | Check that the plan tells of no person what its readers do not need |
| Agrees with the others | Check the plan against the project plans, the training plan and the organizational structure description where there are such |

## Relations

| Work product | Relation to the plan |
|---|---|
| the project plan; the resource request | say which people a project needs and when; the plan says where they come from |
| the organizational structure description | says who holds which role now |
| the training record | tells what the people at hand can do |
| the training plan | says how a skill the plan names is gained |
| the personnel record | holds the assignment and the terms of a single person |
| the personnel evaluation record | applies the criteria the plan sets or refers to |
| the commitment record | holds what a person or their team has promised to a project |
| the acquisition plan | holds how a service or a person from outside is bought |
| the risk record | holds the risk that a person or a skill is missing |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
