---
name: infrastructure-description
description: Forms and keeps the infrastructure description - which environments, servers, pipelines, tools, services and devices a project works with, what each is for and where it ends, how they work together and with the product, how each is configured, set up and used -, the design of a planned one, the instructions for using a tool or an environment and the data sheet of a device included, what it holds, its states, how it is checked, and an example. Use when it is asked how our build, test or development environment is put together, which tool does what or what stops when it fails; when someone new has to get going with it; when a page on the pipeline or the tools is written, drawn or out of date; when an element is added, changed or withdrawn; when a new tool is to fit in; when a device needs a data sheet. Not for what a product consists of, for running the customers' service, for building a product from its source, for what the infrastructure has to be able to do, nor for a list of what is owned.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure description - "the description" below: what the project works with, as it is or as it has been decided to be.
It takes the form the project defines, such as a page with a picture, the README of the repository that holds the settings or a set of pages, a page for each element.
The design of the infrastructure, the infrastructure record, the working documentation of an element with its instructions, and the data sheet of the whole or of an element are parts of it.
The architecture description and the product configuration, which show the product, the product operation guide, the infrastructure requirements and the asset register are other work products.
The terms and the tasks of `infrastructure-management` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets someone work with the infrastructure, change it or find its fault without asking the one who built it.
It serves the outcomes elements specified, elements implemented and infrastructure maintained.
It is read by those who work with the infrastructure, those who keep it in order, those who change it, and those who shape the product that meets it.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
For a small project, a page with the elements and the first steps of a newcomer is enough.
Where only a part is asked for, such as the instructions for a tool, hold the elements that part needs.
What the settings, a script or the documentation of a tool say by themselves needs only a reference.
Answer a question on how something hangs together from the description, once you have seen that it is so.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which infrastructure or which element it covers, its version or the day it was last held against what is there, its state, and who keeps it true |
| Work and product | always | which work the infrastructure serves, and which product or system it belongs to |
| Overview | always | the parts and how they are connected, in a picture where words do not show it |
| Element | always | for each element its name, whether it is a program, a device or a service, what it does and for which work it is used, where it ends, and who looks after it |
| Working together | elements work with each other or with the product | what passes between them, which side begins, and by which way |
| Interface with the product | an element exchanges something with the product, or the product relies on it | what each side may count on, or the reference to the interface description |
| Configuration | the version or a setting of an element matters to its use | for each such element the version and the settings that matter to its use, or where they are kept, which place is the one that counts, and how one tells that the element is as it says |
| Place and network | it matters where an element stands or how it is reached | where it stands, its address, and what can reach it |
| Access | not everyone who is to work with an element gets into it by themselves | who gets into the element and how one obtains that, and never the password or the key itself |
| Setting up | someone has to install, start or adjust an element | what has to be there, the steps in their order, what is adjusted to which value, and how one tells that it works |
| Using | the use does not show from the element itself or its own documentation | how one does with the element what it is there for, the first steps of someone new included |
| Special instructions | an act on the element can hurt someone or destroy something, or is seldom done | what must not be done or needs a second person, and the steps |
| When it fails | work stops when an element is gone | what stops, how the work goes on meanwhile, and whom to tell |
| Limits | the element cannot do something a reader would expect of it | what, and what to use instead |
| Data sheet | the whole or an element has to be shown, handed over, inspected or serviced by its data | its maker, model and number, its characteristics, its configuration, its state with the day, its certificates, and what was done to it or where that stands |
| Planned | something is decided and not in place yet | what it will be like, with its functions, its boundaries and its interfaces, marked as planned, and from when it holds |
| Reasons | someone could undo a choice because its reason cannot be seen | the reason, or the reference to the decision |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> Planned: Decide
    Draft --> Valid: Put in place
    Planned --> Valid: Put in place
    Planned --> Draft: Rework
    Valid --> Valid: Update
    Valid --> InDoubt: Question
    InDoubt --> Valid: Settle
    Valid --> Withdrawn: Withdraw
    InDoubt --> Withdrawn: Withdraw
    Draft --> Dropped: Drop
    Planned --> Dropped: Drop
    Withdrawn --> [*]
    Dropped --> [*]
    InDoubt: In doubt
```

| State | The description, or its part on an element |
|---|---|
| Draft | is being formed, and shows neither what is there nor what is decided |
| Planned | shows what has been decided and is not in place yet, and is what the element is built by |
| Valid | shows what is there, and is what one works by |
| In doubt | may no longer show what is there, and says so to whoever opens it |
| Withdrawn | describes something that is no longer there, and is kept as long as someone may ask how it was |
| Dropped | describes something that was never put in place, and is kept with the reason |

## Transitions

Move the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an element is designed, or is in use and nobody can tell how it is put together | a draft from what is there or what is asked for, with what could not be found out marked |
| Decide | the party that decides on the infrastructure; the agent, who records it | the draft of a design passes the checks below and is presented for the decision | the decision recorded, the part marked as planned, and what the element exchanges with the product passed to those who shape the product |
| Ask again | the agent | no decision on the draft of a design has come by the day the work on the element is to begin | the one who decides told what waits for it, or the day moved with those who count on it |
| Rework | the agent | building or trying the element shows that it cannot be as decided, or the plan changes | what does not hold noted, and those who build by it told |
| Put in place | the agent, or whoever set the element up | the element goes into use, or the draft of one in use was held against it | what is there entered in place of what was planned, each difference on purpose with its reason, and those who are to work with it told where it stands |
| Update | whoever changes the element | an element is changed, added or gets another keeper, or a reader finds something missing | the part changed together with the element, and those who work with it told where they have to do something otherwise |
| Question | whoever finds it | something is not as the description says | the place marked with what was seen instead, and the one who keeps it true told |
| Settle | whoever keeps it true, or whoever answers for the infrastructure where nobody does any more | the part in doubt was held against what is there | the description or the element corrected, whichever was wrong, and the mark taken away |
| Withdraw | the agent | the element was taken out of service | the part marked with the day and with what serves instead, and no other part leading to it |
| Drop | the agent, on the decision that drops it | what was designed is not going to be built | the reason recorded, and those who counted on it told |

## Work

Do the work on the description by the tasks of `infrastructure-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Look at the thing | Describe what you have seen on the element or in its settings, and mark what you were only told |
| One place that counts | Let the settings themselves be the source, and point to them, rather than copy values that change |
| Generated | You should have a part that follows from the settings, such as a list of the jobs, made by a tool |
| Entry by work | Order the instructions by what somebody wants to do, and not by the parts of the element |
| Tried by a stranger | Have someone who did not set the element up follow the instructions for it, and correct where they stop |
| Planned apart | Keep what is planned apart from what is there, so that nobody works by what does not exist |
| No secrets | Name where a password, a key or an inner weakness is kept or told, and leave it out itself |
| With the change | Change the description in the same change as the element, and not later |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element of Content whose condition holds stands in the description, complete |
| As it is | Check each part that is valid against the element: its version, its settings, its address and its keeper |
| Nothing missing | Look for an element in use that the description does not name, such as in the bills, the accesses and the settings of the pipeline |
| Followed to the end | Follow the instructions step by step on a trial, or name those you could not try |
| Failure thought through | Check for each element whose loss stops work that a reader learns what stops and how the work goes on |
| No dead end | Check that no part leads to an element, a page or a person that is gone |
| Agrees with the product | Check the interfaces against the architecture description and the interface descriptions |

## Relations

| Work product | Relation to the description |
|---|---|
| the infrastructure requirements | say what the elements have to be able to do |
| the infrastructure plan | says how what is planned comes about, and when |
| the architecture description | shows how the product is built; an interface between the product and the infrastructure stands in both alike |
| the product configuration | shows what a product is put together from and how it is set |
| the interface description | describes an interface in detail |
| the implementation procedure | holds the steps by which the product is built with the infrastructure |
| the product operation guide | says how the service of the product is run, and what is done at an alarm |
| the asset register | lists each device, program and licence with its number, its cost and its holder; the description says how they work together |
| the configuration record | holds the versions of the elements under configuration management |
| the infrastructure servicing record | holds what was done to the elements, and when more is due |
| the training documentation | teaches the use of a tool where instructions are not enough |

## Example

Where you form the description and the project sets no form of its own, read `references/example.md` and follow its form.
