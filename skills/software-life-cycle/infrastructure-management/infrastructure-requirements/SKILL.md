---
name: infrastructure-requirements
description: Forms and keeps the infrastructure requirements - what the environments, build servers, tools, devices and workplaces a project works with have to be able to do, for which work, within which limits, and how it is shown -, the assignment to set up or change such a thing and the requirements a repair has to meet included, what they hold, their states, how they are checked, and an example. Use when it is asked what a test environment, a pipeline, a workstation or a tool has to provide before it is built, chosen or bought; when someone is to set up, extend or move one and has to know when it is done; when a server or a device goes to be repaired and it has to be said what the repair must keep to; when what the work is done with no longer meets what is asked of it. Not for what the product has to do, for asking someone for money or people, for what is asked of a service another runs, for when and in which steps something is set up, nor for how the environment is built today.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure requirements - "the requirements" below: what the work asks of what it is done with.
They take the form the project defines, such as a page beside the plan, an issue, a chapter of the project plan or a mail to the one who repairs.
The assignment for creating or changing the infrastructure, the requirements of a repair and what another process passes on for its enabling systems are requirements of this kind too.
The infrastructure plan, the infrastructure description, the service requirements and the requirements of the product itself are other work products.
The terms and the tasks of `infrastructure-management` apply to them; the rules below add what concerns the requirements themselves.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The requirements let those who build, choose, buy or repair a part of the infrastructure do it once, and let everyone tell whether it is good enough.
They serve the outcomes requirements defined, elements specified, elements obtained and infrastructure maintained.
They are read by those who are to provide the element, by those who are to work with it, and by whoever decides on its cost.

## Content

Hold in the requirements each element below whose condition holds, complete as its last column states.
For a small tool, a few lines are enough.
Where only a part is asked for, such as for a repair, hold the elements that part needs.
An element that stands elsewhere, such as in the information security plan, needs only a reference.
Answer a question on what was asked of an element from the requirements, with the identifier.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which infrastructure they are for, the version or the date, the state, who asks for them, and who agreed to them |
| Work served | always | which processes, products and people are to work with it, what they do with it, and from when they need it |
| What is there | something is in use for it already | what of it stays, and what it lacks, with what shows that |
| Assignment | the element is created, changed or extended as a piece of work of its own | what is to be made or changed and what is not, what is handed over at the end, the documentation included, by when, who carries it out, and who accepts it |
| Requirement | always | each requirement by itself, with an identifier no other carries where there are several, whether it must be met, and its reason or its source, such as a requirement of the product |
| Means of the work | the work has to go by certain procedures, standards, environments, tools or techniques | each, with its version where that matters |
| Throughput | the amount of work, of data or of users can slow the work down | how much has to pass, how fast, how many at the same time, and which data are exchanged, with what these figures rest on |
| Availability | work stands still while the element is gone | when it has to be there, how long it may be gone at most, and what has to go on without it |
| Security | the element reaches code, data, keys or rooms that are not for everyone | who may see and do what, what guards it, and what is left with anyone outside |
| Backup and recovery | the element holds something that cannot be made again, or takes long to set up anew | how much may be lost at most, and how soon it has to be back |
| Remote access | someone works with the element from another place | who, from where and by which way |
| Workplace | people work at the element, or it needs a place | what the place, its equipment and its surroundings have to be like, health and safety included |
| Support | others than those who run the element work with it | who helps them, when, and how soon |
| Servicing | the element needs looking after, or others wait when it is out of order | who keeps it in order, by when a fault has to be taken up, and when work on it may interrupt others |
| Exchange with the product | the element gives something to the product or takes something from it | what passes, and what the element asks of the product, with the reference to where that was passed on |
| Limits | something narrows the choice, such as money, a date, a room, a contract or an element that has to stay | each, with its source |
| What is to come | a change of the need is known | what will be asked later, and from when |
| Repair | the requirements are for a repair | which element it is, by its number; the fault as it shows itself and what was tried; what has to work afterwards, with the values; which parts may be used; what may not be opened, changed or taken away, data included; what it may cost before someone is asked; and by when it is back |
| Proof | always | for each requirement, how it is shown that it is met, and by whom |
| Open points | something is not decided or not known | each, with who settles it and by when |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Draft: Ask again
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Accept a gap
    Agreed --> Agreed: Remind
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The version of the requirements |
|---|---|
| Draft | is being formed or revised, and nothing is built, chosen or repaired by it |
| Agreed | is what the element is provided by, and is held against for as long as it is in use |
| Dropped | was given up before anyone agreed to it, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | asks for nothing any more, as the element is withdrawn or no longer wanted, or the repair is accepted or given up |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for those who are to work with the element | work needs something it does not have, another process passes on what it needs, an element in use has nothing written down, or an element is to be repaired | a draft holding the work served and the requirements known, with what nobody could say marked |
| Revise | the agent, for those who work with the element | the work or the product changes, the element falls short in use, a requirement cannot be had within the limits, or one turns out to serve nobody | a new version in Draft, with what changed and why; the version agreed holds until then |
| Ask again | the agent | an answer from those who are to agree is missing when the work on the element has to begin | what waits for it said to them, or the question put to whoever answers for the infrastructure |
| Agree | those who are to work with the element, and whoever pays for it; the agent, who records it | the draft passes the checks below, and those who are to provide and to run the element have read it | the agreement recorded with its date, and the version with whoever plans, builds, obtains or repairs the element |
| Drop | whoever asked for the element; the agent, who records it | the need is gone or is met by something at hand, or a revision is given up | the reason recorded, and those who worked on it told |
| Accept a gap | those who agreed; the agent, who records it | the element meets a requirement in part only, or not yet, and the work can go on with it | the requirement marked with what holds in its place, until when and who accepted it, and those who rely on it told |
| Remind | the agent | the day has come and the element is not there or not back, or whoever is to provide it does not answer | a new day named by the one who provides it, or another way settled with those who agreed, and those who wait told |
| Supersede | the agent | a later version is agreed | the earlier one marked and retrievable, and what the element in use lacks by the new one named |
| End | the agent, on the word of whoever answers for the element | the element is withdrawn or is not going to be provided, or the repair was shown to meet what was asked or is not worth its cost | the end recorded with its date and, for a repair, with what was done and what it cost, and those who worked by the requirements told |

## Work

Do the work on the requirements by the tasks of `infrastructure-management`; the steps below add what forming and keeping them need.

| Step | What the agent does |
|---|---|
| From the work | Ask those who are to work with the element what they do with it, and what stands still when it is missing |
| What, not which | Say what the element has to be able to do, and name a product or a model only where nothing else would do, with the reason |
| Only what is used | Ask for nothing that no work named in the requirements needs |
| From counts | Take amounts and times from what was counted, and mark each figure that is a guess |
| Like the real one | Where the element is to show how the product will behave, name in which points it has to be like the environment of the product, and in which it need not |
| Whoever runs it | Ask those who are to keep the element in order what they need for that |
| Run by others | You should ask for the security of what others run for the project too |
| Dear ones | Say what a requirement would cost where it makes the element much dearer, so that whoever pays can weigh it |
| Before it leaves | Settle what becomes of the data and the keys on a device before it is given away for repair |
| A repair that cannot wait | Where a repair is ordered by word, write down the same day what was asked |

## Checks

Check the requirements by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the requirements, complete as Content states |
| Serves the work | Check that each requirement names the work it serves, and that each piece of work named has what it needs |
| Decidable | Check that someone else could tell of each requirement whether it is met |
| Agree with each other | Check that no requirement contradicts another, the limits or a rule of the project |
| Can be had | Check that something exists or can be made that meets all that must be met |
| Asked | Check that those who are to work with the element and those who are to run it were asked |
| Against the element | Where the element is in use, check it against each requirement, and name each one it does not meet |

## Relations

| Work product | Relation to the requirements |
|---|---|
| the system requirements specification; the software requirements specification | say what the product has to do; what follows from them for the infrastructure stands in the requirements |
| the analysis report | holds the analysis of the requirements of the product that bear on the infrastructure |
| the infrastructure plan | says how, when and by whom what is asked for is set up |
| the infrastructure description | shows what is there and how it is used |
| the infrastructure servicing record | holds how far the element meets the requirements in use, and the repair carried out by them |
| the service requirements | hold what is asked of a service that someone else runs for the project |
| the capacity plan | says how much a service of the product has to carry, from which requirements follow |
| the resource request | asks someone for the money, the people or the equipment |
| the acquisition plan; the request for proposal | take the requirements over where the element is obtained from outside |
| the acceptance record | records that the element, or the repair, was accepted |
| the change request | carries what the infrastructure asks of the product |

## Example

Where you form the requirements and the project sets no form of its own, read `references/example.md` and follow its form.
