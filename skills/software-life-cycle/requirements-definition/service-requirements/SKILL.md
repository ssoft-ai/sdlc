---
name: service-requirements
description: Forms and keeps the service requirements - what someone who needs a service asks of it, that is what it has to do, for whom, when and how well, what each side does for it, how one reaches each other, what is reported and how its quality is checked -, such as what a company demands of hosting, of support, of a mail or a night phone service, or of another team that is to run something for it, what they hold, their states, how they are checked, and an example. Use when a service is wanted, or has been used for years without anyone having written down what it has to do; when it is asked what to demand of a provider before offers are asked for, compared or agreed; when such demands are numbered, agreed, changed or dropped. Not for the levels a provider promises or has agreed to, for the letter that asks for offers, for what a program or a device has to do, for how the provider runs the service inside, nor for what users wish of a product.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Service requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the service requirements - "the requirements" below: they say what a service has to do and how well, before a provider is bound to it.
They take the form the project keeps its requirements in, such as a page, a table in a file or an annex of the request for proposal.
Where the project is the provider, form or complete them with the one who is going to use the service, and mark whose each requirement is.
The service level agreement, the request for proposal, the system requirements specification and the stakeholder requirements are other work products.
The terms and the tasks of `requirements-definition` apply to them; the rules below add what concerns the requirements themselves.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The requirements let the one who needs a service know what to ask for, compare offers by the same points, and see later whether the service is what was wanted.
They serve the outcomes requirements defined and requirements analysed.
They are read by those who need the service, by those who offer it, and by those who agree on it, run it and check it.

## Content

Hold in the requirements each element below whose condition holds, complete as its last column states.
For a service bought on published terms, a short list of what it must do is enough.
Where only a part is asked for, such as the times of support, hold the elements that part needs.
An element that stands elsewhere, such as in a security plan, needs only a reference.
Answer a question on what was asked of the service from the requirements, with the identifier.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the service, for whom it is, the version or the date, the state, and who agreed to it |
| Need | always | what the service is for, who relies on it and what they cannot do without it, and by what one sees that it serves |
| Extent | always | what belongs to the service, where it begins and ends, and what a reader could expect and does not get |
| Requirement | always | each requirement by itself, with an identifier no other carries, whether it must be met, its reason or its source, and the way it is shown met |
| Tasks | always | what the service does, each task with what sets it off and what it leaves |
| Use | people deal with the service directly | who, in which situations and by which way, and what they need for it, such as a language or ease of access |
| Load | always | how much is to be expected, usually and at the most, and what these figures rest on |
| Performance | always | how well it is done, such as how fast, how often without fault or how available, with a value, its period and the limit that is just bearable |
| Times | always | from when it is needed, at which hours, and by when a certain thing has to be done, with the time zone where it is not plain |
| Limits | something constrains the service, such as an agreement, a decision, a cost or a technique at hand | each, with its source |
| Standards and rules | the one who asks for the service names a standard or a rule it has to keep to | each |
| Safety | the service can harm people, things or the surroundings | what must not happen, and what is done to prevent it |
| Security | the service reaches data, rooms or systems that are not for everyone | who may see and do what, how it is protected, and what is left with the provider and for how long |
| Failure | always | what holds when the service or something it rests on fails, how it is told, and by when it is back |
| Duties | always | what the provider does, what the one who uses the service does, and what a third one does |
| Means | the service needs something that has to be there, such as equipment, an access or trained people | each, and who provides it |
| Contact | always | who speaks with whom, by which means, how soon an answer comes, and where complaints go |
| Reports | always | what is reported while the service is set up and while it runs, how often, in which form and to whom |
| Check of the quality | always | who checks how well the service is done, by what and how often, and what follows when it falls short |
| Beginning and end | the service is taken over from someone, set up, or handed back one day | how, with what is tried before it begins, what is handed over, and how soon one can leave |
| Added requirements | the provider or the way the service is to be operated adds a requirement | each, marked as such, with who accepted it |
| Open points | something is not decided or not known | each, with who settles it and by when |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Make an exception
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The version of the requirements |
|---|---|
| Draft | is being formed or revised, and no provider is asked by it |
| Agreed | is what offers, agreements and the service itself are held against |
| Dropped | was given up before anyone agreed to it, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | asks for nothing any more, as the service is over or no longer wanted |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the one who needs the service | a service is wanted, or one is in use and nobody has written down what it has to do | a draft holding the need, the tasks and the figures known, with what is not known marked |
| Revise | the agent, for the one who needs the service | the need changes, no provider can meet a requirement, the operation of the service adds one, or the service in use shows that one is missing or idle | a new version in Draft, with what changed and why; the version agreed holds until then |
| Agree | those who need and pay the service; the agent, who records it | the draft passes the checks below and has been gone through with those who use the service | the agreement recorded with its date, and the version given to those who ask for offers, form the agreement or run the service |
| Drop | those who need the service; the agent, who records it | the service is not wanted, the need is met otherwise, or a revision is given up | the reason recorded, and those who worked on it told |
| Make an exception | those who agreed to the requirements; the agent, who records it | a provider can meet a requirement in part only, and the others are worth it | the requirement marked with the provider, what holds in its place and who accepted it, and those who rely on it told |
| Supersede | the agent | a later version is agreed | the earlier one marked and retrievable, and whoever has offered or agreed by it told what is different |
| End | the agent, on the word of those who need the service | the service has ended or is no longer wanted | the end recorded with its date, and the provider and those who check the service told |

## Work

Do the work on the requirements by the tasks of `requirements-definition`; the steps below add what forming and keeping them need.

| Step | What the agent does |
|---|---|
| From a bad day | Ask those who rely on the service what happens when it is late, wrong or gone, and for how long they can bear it |
| What, not how | Say what has to come out, and leave to the provider how; where you settle the way, say why |
| From counts | Take load and times from what was counted, and mark each figure that is a guess |
| A figure with its period | Say over which time and how a figure is counted, so that both sides come to the same |
| Must and should | Ask of each requirement whether you would turn a provider down for it, and mark it as a must only then |
| Dear ones | Ask what a requirement would cost, such as help at night, and weigh it against the harm it prevents |
| One's own part | Name what the provider needs from the one who asks, as the service fails without it |
| Published terms | Where the provider agrees to its own terms only, hold them against the requirements, and put each gap to the one who decides |
| Same number everywhere | Keep the identifier of a requirement in the request, the offer, the agreement and the reports |

## Checks

Check the requirements by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the requirements, complete as Content states |
| Can be shown | Check that for each requirement two people would come to the same answer on whether it is met |
| Needed | Check that each requirement serves the need, and that each part of the need has a requirement |
| Can be offered | Check that someone could meet all that is a must, at a price those who pay can bear, or that this is marked as open |
| No contradiction | Check that no requirement contradicts another, or an agreement in force |
| Both sides | Check that each duty has someone who does it, on either side |
| The bad day | Go through a failure at the worst hour, and check that the requirements say what happens |

## Relations

| Work product | Relation to the requirements |
|---|---|
| the stakeholder requirements | say what people want of the whole, from which the need of a service can follow |
| the request for proposal | asks for offers by the requirements |
| the proposal | answers each of them |
| the service level agreement | holds the levels the provider has agreed to in answer to them |
| the contract | binds the provider to them, as a part of it |
| the system requirements specification; the software requirements specification | say what a system or a program has to do; the service requirements what is done for someone |
| the service management plan | says how the provider meets them, and adds what the operation needs |
| the infrastructure requirements | hold what is asked of an environment or a tool |
| the acceptance plan | says how it is checked that the service can begin |
| the service report | tells how well they were met |

## Example

Where you form the requirements and the project sets no form of its own, read `references/example.md` and follow its form.
