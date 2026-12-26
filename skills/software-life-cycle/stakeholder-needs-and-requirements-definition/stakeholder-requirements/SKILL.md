---
name: stakeholder-requirements
description: Forms and keeps stakeholder requirements - what the users and others with an interest in a system ask of it, agreed with them -, such as a user story, a feature described with its acceptance criteria, a list of business or user requirements or the requirements part of a contract, what they hold, their states, how they are checked, and an example. Use when what users want is written down, split, agreed, changed or declined; when a story is unclear or cannot be tested. Not for what the software does to meet them in detail, for a report of a fault or a request to change software in use, or for whether something should be built at all.
metadata:
  sdlc-refines: stakeholder-needs-and-requirements-definition
  sdlc-level: work-product
---

# Stakeholder requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `stakeholder-needs-and-requirements-definition` for its work product, the stakeholder requirements - "the requirements" below: what the system is to provide for the needs of its stakeholders, in their words.
They take the form the project keeps them in, such as an issue for each, a table or a document.
The operational concept, the system requirements specification, the software requirements specification, the modification request, the change request and the problem report are other work products.
The terms and the tasks of `stakeholder-needs-and-requirements-definition` apply to it; the rules below add what concerns the requirement itself.

## Before the work

1. Where the rules of `stakeholder-needs-and-requirements-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The requirements let those who ask and those who build agree on what will be there and how both will tell, before it is built.
They serve the outcomes constraints identified, needs defined, requirements defined, agreement achieved and traceability established.
They are read by the stakeholders, by those who derive the system and software requirements, plan the work and accept the result, and later by whoever asks why something is as it is.

## Content

Hold in the requirement each element below whose condition holds, complete as its last column states.
For a requirement recorded by itself, such as a user story, leave out Scope and Stakeholders.
An element recorded elsewhere, such as in the operational concept, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always, for each requirement | an identifier no other carries, and a title that names what is asked |
| Requirement | always, for each requirement | what the system is to provide, for whom, in words its stakeholder would use |
| Need | always, for each requirement | what it is wanted for |
| Source | always, for each requirement | who asks for it, or what it is inferred from |
| Acceptance criteria | always, for each requirement | by what the stakeholder will tell that it is met, each so that it can be tried, the cases at the edge and the refusals that matter included |
| Priority | there is more than one requirement | its place among the others, or what is lost without it |
| Not included | someone could expect more than is meant | what is left out, and where it goes |
| Agreement | it is given | who agreed, when, and to which version |
| Scope | a set of requirements is recorded | the system, the version of the set, and whose requirements it holds |
| Stakeholders | a set of requirements is recorded | the groups, with the interest of each |
| Constraints | something limits the solution from outside | each with its source, such as a date, a system to work with, a place or a rule of the organization |
| Qualities | it matters to a stakeholder how well something is done | what is expected, such as on speed, ease of use, safety, security, reliability or the environment |
| Measures of effectiveness | a need decides whether the system is a success | for each such need, the figure by which one will see how well the system meets it, and the value it has to reach |
| Life in use | the stakeholders expect something of installation, operation, support or upkeep | it |
| From the contract | the contract or a review of it raises a requirement or a question | each, with its place in the contract |
| Conflicts | requirements conflict | which, and how it was resolved or who decides |
| Traces | the requirement is worked on | the system or software requirements, the work and the checks that follow from it |

## States

The states below belong to a requirement; the requirements of a set can stand in different states.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Agreed: Agree
    Draft --> Declined: Decline
    Draft --> Retired: Retire
    Agreed --> Agreed: Change
    Agreed --> Declined: Decline
    Agreed --> Retired: Retire
    Declined --> Draft: Reopen
    Retired --> [*]
    Declined --> [*]
```

| State | The requirement |
|---|---|
| Draft | is recorded, and not agreed yet |
| Agreed | is what the work is done to and accepted by |
| Declined | will not be met, and is kept with the reason |
| Retired | no longer applies, and is kept with the reason |

## Transitions

Move a requirement between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a stakeholder asks for something, or a need is found by `stakeholder-needs-and-requirements-definition` | a draft holding the elements known, with its source |
| Agree | the stakeholders it concerns; the agent, who records it | the draft passes the checks below and is presented to them, or says no more than its stakeholder asked for | the agreement recorded |
| Change | the stakeholders it concerns or, where they do not agree, the party that decides on the requirements of the project; the agent, who records it | what is needed has changed, or turns out to be other than written | the change recorded with its reason and the agreement, the earlier text retrievable, and those who work to it told |
| Decline | the party that decides on the requirements of the project; the agent, who records it | it is not worth its cost, conflicts with others or cannot be met | the reason recorded, and the stakeholder told |
| Reopen | the agent | the reason for declining it no longer holds, or the stakeholder brings something new | what has changed recorded |
| Retire | the agent, on the word of the stakeholders it concerns | its need or the system no longer exists, its stakeholder withdraws it, or another requirement holds it | the reason recorded |

## Work

Do the work on the requirement by the tasks of `stakeholder-needs-and-requirements-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| In their words | You should use the words of the stakeholders, and explain one that others would not understand |
| A single thing | Hold in each requirement what is accepted as a whole, and split what could be accepted in parts |
| Slices of use | You should split so that each part is of use to someone by itself, not by the parts of the program |
| Example in a criterion | You should give in a criterion a case with real values where words leave room |
| Question, not guess | Record what is unclear as a question to the stakeholder, not as a requirement |

## Checks

Check the requirement by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands with the requirement or the set, complete as Content states |
| Agrees with the need | Check that the need is met when every criterion is |
| Can be tried | Check that each criterion can be tried by someone who has not written it |
| No solution in it | Check that another solution could meet the requirement, except where a constraint names one |
| Each use covered | Check that the requirements together cover the scenarios of the operational concept, where there is one |
| No two alike | Check that no other requirement asks for the same or for the opposite |

## Relations

| Work product | Relation to the requirement |
|---|---|
| the product need assessment | says whether something is done at all |
| the operational concept | shows the situations the requirements come from |
| the system requirements specification; the software requirements specification | say what the system or the software does to meet them |
| the traceability record | holds the traces of the requirement where they are kept apart |
| the acceptance criteria | go to those who accept and validate the product |
| the modification request | asks for a change of software in use, from which requirements can follow |
| the change request | changes a requirement that stands in a baseline |
| the problem report | tells of a product that does not do what was agreed |

## Example

Where you form a requirement or a set and the project sets no form of its own, read `references/example.md` and follow its form.
