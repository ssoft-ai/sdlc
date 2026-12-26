---
name: information-management-plan
description: Forms and keeps the plan of a project's documentation and other information - which documents, pages and records it keeps, where, in what form, for whom, who writes and approves them, when they are reviewed and how long they are kept -, such as a page on documentation in the rules for contributors, a documentation plan for a customer or a knowledge management plan, what it holds, its states, how it is checked, and an example. Use when how a project keeps its documentation is set, cleaned up or changed; when the documents a project or a release has to deliver are listed and dated; when it is asked where something belongs or who approves it. Not for writing a single document, for the configuration of the product, nor for how libraries, components and other parts made for reuse are taken in, versioned and retired.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information management plan - "the plan" below: which information the project keeps, and how.
It takes the form the project keeps its rules in, such as a page or a section for contributors, or a document for the acquirer.
A documentation plan, the documentation requirements, and a procedure for documents or for records are parts of it.
A knowledge management plan is a form of it, where a project keeps knowledge with its other information; the knowledge management strategy of an organization is another work product.
The project plan, the configuration management plan, the asset management plan, the information security plan and the user documentation are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone know where a piece of information belongs and which of several texts is the one that counts.
It serves every outcome of `information-management`.
It is read by everyone who writes, checks or looks for an item, and by the acquirer who receives the documents.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the documents of a release, hold the elements that part needs.
An element recorded elsewhere, such as in the configuration management plan, needs only a reference.
The plan may hold the elements in a table with a line for each kind of item.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | the project, the product and the kinds of information the plan covers, and those kept by others |
| Items | always | each kind of item kept, with what it tells and whom, and where it is not made anew, the source it is obtained or reused from |
| What a document has to meet | a document is to be made or ordered for a purpose of its own, such as for a delivery | its goal, its extent and its readers, the product with the version and the system it covers, and the requirements or the design it has to meet |
| Place | always | where each kind is kept, and by what an item of it is identified, such as a name or a number, so that a reader finds it |
| Which one counts | several items speak of the same subject | which one counts when they differ |
| Form | always | the medium, the structure and the style of each kind and how it is made, such as by a template, by a standard or as the items beside it, and how the kinds make up a whole |
| Duties | always | who writes, checks, approves and keeps true each kind, or that no approval is needed |
| Dates | items are due by a date or with an event, such as a release | each, with its drafts, its review and its approval where they take their own time, or the reference to the project plan |
| Changes | always | how an item is changed, how its versions are told apart, and how the readers learn that an item that matters to them is new, changed or archived |
| Access | some information is restricted | who may read and change what, and where the information security plan holds more |
| Protection | always | what can harm the items, such as a loss, a damage or a change nobody decided on, and what keeps them from it, the archived ones included |
| Receivers | someone gets an item without asking for it | who, what, when and by which way |
| Upkeep | always | when an item is looked through for whether it still holds, by whom, and what is done with one found wrong |
| Keeping and removing | always | how long each kind is kept, after the end of the project too, where it is archived, and who decides on its removal |
| Means | keeping the items needs a tool, a skill or money the project does not have at hand | each, with who provides it |
| Finding | the items are too many to look through | how they are ordered, such as by headings, labels or an index |
| Knowledge | knowledge is kept for others to use | how it is classified, by which means it is kept and found, by which criteria it is taken in and kept on, and how those who contribute to it and use it learn to do so |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the information of the project is kept by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known, and what is to be done with the items that do not fit it |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, with the acquirer's agreement where the plan is agreed with it, and those with a duty in the plan informed |
| Revise | the party that decides on the project's rules; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as a new kind of item | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and the items archived, passed on or removed as the plan says |

## Work

Do the work on the plan by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| What is there | Start from the items the project has and the questions people ask, and keep what works |
| Fewer | Propose to merge or to end items that tell the same or that nobody reads |
| Close to the subject | You should place an item where its subject is changed, such as beside the code it describes |
| Generated | You should have what a tool can derive, such as a list of commands, generated instead of written |
| Moved, not lost | Where the plan ends or moves an item, name what becomes of its content |
| Extent | You should give the plan the extent the project needs, such as a table for a small one |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Each item has a place | Check for each item the project has that the plan says where it belongs, or that it goes |
| Each reader served | Check that each group of readers named finds what it needs in an item |
| Obligations | Check that each document the agreement, the requirements or the rules of the organization ask for stands in the plan |
| Someone keeps it | Check that each kind of item has someone who keeps it true |
| Agrees with the others | Check the plan against the configuration management plan, the project plan and the information security plan where the project has them |

## Relations

| Work product | Relation to the plan |
|---|---|
| the configuration management plan | says how the items under configuration management are identified, changed and released |
| the asset management plan | says how what is made for reuse across projects is taken in, kept and retired, and holds the knowledge management strategy of the organization |
| the project plan | holds the dates of the items beside those of the other work |
| the document template | gives the form of a kind of item the plan names |
| the information security plan | says how restricted information is protected |
| the information item register | tells the state of each item the plan names, and who holds a copy |
| the user documentation | is written and kept as the plan says |
| the standard for code | sets the form of the code, comments included |
| the communication procedure | says how those concerned hear from each other, meetings and notices included |
| the communication record | shows who received an item |
| the contract | names the documents the acquirer is owed |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
