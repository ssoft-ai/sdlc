---
name: operational-concept
description: Forms and keeps the operational concept - how a system is used in its surroundings, told from the side of its users and operators -, such as a concept of operations, a description of the users and their scenarios, a user journey, the use cases of a product or another life cycle concept, such as that of its support or its disposal, what it holds, its states, how it is checked, and an example. Use when it is written down or changed who uses a system, for what and in which situations; when the way work goes today is compared with the way it is to go; when people picture a planned system differently. Not for how to operate a finished product, for its requirements, or for how it is built.
metadata:
  sdlc-refines: stakeholder-needs-and-requirements-definition
  sdlc-level: work-product
---

# Operational concept

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `stakeholder-needs-and-requirements-definition` for its work product, the operational concept - "the concept" below: a picture of the system at work, before it is built or changed.
It takes the form its readers follow best, such as a page, a set of scenarios or a document with drawings.
The other life cycle concepts, such as those of acquisition, installation, support, safety and disposal, are parts of it or are formed by this skill apart from it.
The product need assessment, the stakeholder requirements, the architecture description, the user documentation and the product operation guide are other work products.
The terms and the tasks of `stakeholder-needs-and-requirements-definition` apply to it; the rules below add what concerns the concept itself.

## Before the work

1. Where the rules of `stakeholder-needs-and-requirements-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The concept lets those who will use, run, pay for and build a system agree on what working with it will be like, while changing it costs little.
It serves the outcomes context defined and needs defined.
It is read by the stakeholders, by those who derive requirements and the architecture from it, and by those who try later whether the system serves its use.

## Content

Hold in the concept each element below whose condition holds, complete as its last column states.
For a change of a product in use, hold what changes, and refer to the product for the rest.
An element recorded elsewhere, such as in the product need assessment, needs only a reference.
Tell the use in the words of those who do it, and leave out how the system does its part inside.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the system, the version, the state, and who has agreed |
| Purpose | always | what the system is for, and which need or problem it answers |
| Today | the work is done in some way already | how it goes now and why so, who does it, with what, in which modes and by which rules, which other systems and procedures take part, how well it goes, who keeps it running, and what is wrong with it |
| People | always | each kind of user, operator and other person concerned, with what they want and what matters of their abilities, training and place |
| Surroundings | always | where and under which conditions the system is used, and which systems and procedures it works with, those only planned included |
| Boundary | always | what the system does, and what stays with people or other systems |
| Scenarios | always | the situations of its use step by step, as events and what people and the system do, so that together they show every capability needed |
| When something goes wrong | always | the scenarios of failure, mistake and misuse that matter, and how the work goes on |
| Those who act against it | someone could gain from harming or misusing the system or its information | who, what they aim at and by which means, and the scenario that shows it |
| Modes | the system works differently at different times or in different states | each mode, when it applies, and what is different in it |
| What changes | people or organizations will work in another way than now | for whom, what is new, what goes away, which change matters most, and what has to happen before |
| While it is made | the development or the introduction touches those who will use or run the system | what it asks of them, such as answers, trials or work in the old and the new way side by side |
| Constraints | something limits the use | each limit with its source, such as a rule of the organization, the staff at hand, the culture of the users or what the public asks of the system |
| Support | the system needs care while in use | who helps the users, who keeps it running, and how much of that is expected |
| Other life cycle concepts | something beside its use bears on the needs, such as how the system is acquired, installed, kept safe or disposed of | the concept of it: who does what, where, with what and under which conditions, and what this asks of the system; in outline where it stays a part of the operational concept |
| Cost, importance and feasibility | it is not decided yet whether the system is built | what it is expected to cost, how much depends on it, and whether it can be done, or the reference to where these are weighed |
| Weighed and left out | another way of working was considered | it, and why it was not taken |
| Assumptions | the concept rests on something not known for sure | each, with how it will be found out |
| Open questions | a question is open | each, with who answers it |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The concept |
|---|---|
| Draft | is being worked out with those it concerns |
| Agreed | is the picture the requirements and the design follow |
| Dropped | was given up before it was agreed, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | no longer applies, as the system is no longer used or not built |

## Transitions

Move a version of the concept between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a concept is asked for, or the user agrees to form one where the project has none | a draft holding the elements known |
| Revise | the agent | the use of the system, its surroundings or its users change, or a trial shows that the concept is wrong | a new version in Draft; the agreed version stays so until the new one is agreed |
| Agree | those who will use and operate the system, or who speak for them; the agent, who records it | the draft passes the checks below and is presented to them | the agreement recorded, with who gave it, and the version named to those who work to it |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is agreed | the earlier version marked and retrievable |
| End | the agent, on the decision that retires the system or gives it up | the system is no longer used or not built | the reason recorded |

## Work

Do the work on the concept by the tasks of `stakeholder-needs-and-requirements-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Go and see | You should see or be told how the work goes today by those who do it, before you write how it will go |
| A person, not a role | You should tell a scenario of a person in a situation, such as at night, in a hurry or for the first time |
| Whole way | Follow each scenario to where the person has what they came for, the steps outside the system included |
| Walk through | You should walk the scenarios through with those who will do them, and correct the concept by what they say |
| Drawing | You should show with a drawing what a reader would otherwise have to picture, such as who works with what |

## Checks

Check the concept by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the concept, complete as Content states |
| Every kind of user | Check that each kind of person named takes part in a scenario, or is said not to use the system |
| Every need | Check that each need the concept is to answer is met in a scenario |
| Neighbours | Check that each system and procedure named takes part where the scenarios need it |
| Way out | Check that no scenario of failure leaves a person without a way to go on |
| No design | Check that the concept leaves open how the system is built, unless a constraint asks for it |

## Relations

| Work product | Relation to the concept |
|---|---|
| the product need assessment | outlines the use of the solution it recommends; the concept works it out |
| the stakeholder requirements | say what the system has to provide for the scenarios |
| the system requirements specification; the architecture description | are derived with the concept at hand |
| the validation plan; the validation procedure | try the system in the scenarios of the concept |
| the user documentation; the product operation guide | tell how the finished system is used and kept running |

## Example

Where you form the concept and the project sets no form of its own, read `references/example.md` and follow its form.
