---
name: user-documentation
description: Forms and keeps the documentation that tells its users how to use a product, such as a user manual, a help page, the usage part of a README, a tutorial, a reference of commands or an explanation in the product itself, what it holds, its states, how it is checked, and an example. Use when how a product is used is written down, changed or made easier to follow; when a change of the product alters what its users do or see; when it is asked whether the documentation is still right. Not for installing a product, for keeping it running, for the design of its code, or for the news of a release.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# User documentation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the user documentation - "the documentation" below: how those who use a product do their tasks with it.
It takes the form its readers meet it in, such as a page, a manual, the output of a help command or a text in the product.
The installation guide, the product operation guide, the interface description, the product release information and the training documentation are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the documentation itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The documentation lets someone do with the product what they came to do, without asking those who made it.
It serves the outcome information handled, and in the processes that make and use the product the outcomes element implemented and services delivered.
It is read by the users, by those who help them, and by those who decide whether the product suits them.

## Content

Hold in the documentation each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the page of a new function, hold the elements that part needs.
An element recorded elsewhere, such as in the installation guide, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the versions the documentation is for, and its own version, as the means the project keeps it in identifies it |
| Readers | the readers differ in what they do or know | for whom each part is, and what it takes them to know |
| What it is for | always | what one can do with the product, and what one might expect of it and it does not do |
| What is needed | using the product takes something first, such as an account, a device or other software | each, with where the user gets it |
| Getting in and out | one signs in to the product, starts it or ends the work with it | how, and what becomes of the work not finished |
| Tasks | always | for each task of the users: when one does it, the steps in their order, and what one sees when it is done |
| Reference | the product has something its users look up, such as commands, settings, fields, formats, advanced functions or the use of an input device | each, with its meaning and an example, of an uncommon use too where there is one; and, where it takes values, those and its default |
| Checklists | a task has points that are easily missed | the points, in the order they are checked |
| Ideas | a task cannot be understood without an idea of the product, such as a role or a state | the idea, in the words the product uses |
| Warnings | a step can lose data, cost money or harm someone | before that step, what can happen and how it is avoided |
| Messages and failures | always | what one sees when something does not work, what it means and what to do |
| Undoing | a step can be undone, or cannot although one would think so | how, for how long, or that it cannot |
| Data | the product keeps or passes on what the user enters | what is kept, who sees it, and how one gets or removes it |
| Ending the use | the user has something to do when they no longer use the product | what to do, such as taking their data with them |
| Help | always | where one asks, and what to say so that one can be helped |
| Finding | the documentation does not fit on a page | an order and headings by which a reader finds their task, such as a table of contents |
| Set | the documentation consists of several documents | each, whether it is for readers inside or outside, where it is found, and who receives its updates |

## States

The states below belong to a version of the documentation, or of a part of it that is changed on its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Release
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: Released
```

| State | The version of the documentation |
|---|---|
| Draft | is being formed or changed with the product it describes |
| Released | is what the users read |
| Dropped | was given up before its release |
| Superseded | is replaced by a later version for the same versions of the product |
| Ended | no longer applies, as its version of the product is no longer used |

## Transitions

Move a version of the documentation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | documentation is asked for, or the user agrees to form it where the users have none | a draft holding the elements known |
| Revise | the agent | a change of the product alters what its users do or see, a user did not get on with the documentation, or a change is asked for | a new version in Draft; the released version stays so until the new one takes its place |
| Release | the agent; where the project requires an approval, on the decision of the party that gives it | the draft passes the checks below, and the version of the product it describes is, or is being, released | the version where its readers find it, and the decision recorded where there was one |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version for the same versions of the product is released | the later version in its place, and the earlier one retrievable |
| End | the agent, on the decision that ends the support of the version of the product | that version is no longer used | the version marked as no longer applying, or removed from where users find it |

## Work

Do the work on the documentation by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the task | Build the documentation from what the users want to do, not from the parts of the product |
| Words of the product | Name each thing as the product shows it |
| Words of the reader | Write for the reader named, and leave out how the product is made |
| Where it is read | You should choose the medium by where the readers read and on what device, by the means there are to make and show it, and by what its delivery and upkeep cost |
| Done, not described | Write a step as what the reader does, and then what they see |
| Tried | Carry out each task by its text, in the version the documentation is for, where you can |
| Not tried | Name to the user each task you did not carry out |
| Example first | You should show an example before the rule it follows |
| Better in the product | Where a step needs a long explanation, you should propose to change the product instead |
| Questions asked | You should take up what users ask often, from the records of the support |
| Pictures | You should use a picture only where words do not show the place or the result, and say in words what it shows |
| Changed with the product | Change the documentation in the same change as what it describes |

## Checks

Check the documentation by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the documentation, complete as Content states |
| Works as written | Check that a reader who knows only what Readers names reaches the end of each task by the text alone |
| Agrees with the product | Check that names, messages, defaults and values are those of the version the documentation is for |
| Requirements | Where the project has requirements for user documentation, check that they are met |
| Every change there | Check for each change of the product that alters what the users do or see that the documentation tells of it |
| Links | Check that each reference leads to where it says |

## Relations

| Work product | Relation to the documentation |
|---|---|
| the installation guide | tells how the product is brought into working order |
| the product operation guide | tells those who run the system how it is kept in use |
| the interface description | tells those who build on an interface what it accepts and gives |
| the product release information | tells what changed in a release, and refers to the documentation for how it is used |
| the user notification | tells the users of an event, such as a change they have to act on |
| the training documentation | teaches the use to a group, and refers to the documentation for the steps |
| the customer support procedure | says how users get help, and passes on what they did not find in the documentation |
| the software requirements specification | states what the users can do and the requirements for the documentation |

## Example

Where you form the documentation or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
