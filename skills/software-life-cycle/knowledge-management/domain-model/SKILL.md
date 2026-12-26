---
name: domain-model
description: Forms and keeps the domain model - what the systems of a field or a family of products have in common and where they may differ, by the words, the concepts, the functions and the rules of the field, its borders with other fields, and the common architecture (domain or reference architecture) they are built to -, such as a glossary several teams share, a feature model or the description of a product line or a common platform, what it holds, its states, how it is checked, and an example. Use when several products are to mean the same by the same words, share parts or follow a common structure; when the variants of a product family are worked out; when a term, a rule or a border between fields is disputed or changed. Not for the classes or the database of a single program, for the architecture of a single system, for the requirements of a product, nor for the expert knowledge an AI model is built from.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Domain model

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the domain model - "the model" below: what holds for all systems of a field, and in what they may differ.
It takes the form in which those of the field can read and dispute it, such as a page with a table of words and a diagram, or a set of models.
The domain architecture, the domain interface specification, the domain representation standard and the vocabulary of the domain are parts of it, and may stand apart from it.
The architecture description of a system, the requirements specification, the design of a program and of its database, and the asset specification are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the model itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The model lets teams build systems of the same field that mean the same thing, fit together and share parts.
It serves the outcomes strategy defined, taxonomy defined and knowledge developed.
It is read by those who specify, design and build the products of the field, by those who make and sort its assets, and by the experts and the users whose field it describes.

## Content

Hold in the model each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as a common glossary, hold the elements that part needs.
Where a part stands apart, such as the domain architecture, it holds Identification and Boundaries of its own, and refers to the model for the words.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the domain, the version of the model or its date, its state, who formed it and who agreed to it, and what changed since the version before |
| Use | always | for which products and which reuse the model is made, how it is used when one of them is specified, designed or changed, and what it is not meant for |
| Boundaries | always | what belongs to the domain and what does not, with the cases in doubt, and the parts the domain is divided into where it is |
| Needs | always | what the stakeholders of the products need from them now and are expected to need, and what those who build the products need from the model |
| Grounds | always | the systems, the documents and the experts the model was drawn from, and what in it is only supposed |
| Vocabulary | always | each term with its meaning, the other words in use for it, and which one counts |
| Concepts | always | the things the domain deals with, their properties, how they relate to each other, and the states they pass through where these matter |
| Functions | always | what the systems of the domain do and are able to do, and which of it all of them have |
| Rules | something holds in every system of the domain | each rule, with its reason |
| Variations | always | where the systems may differ, the choices, what a choice depends on, which exclude or call for each other, and when each is settled; or that none is admitted |
| Architecture | the systems are to share a structure or assets | the parts a system of the domain is made of and what each answers for, how they work together, what every system has to keep, what it may do its own way, and by what one tells that it conforms |
| Neighbours | always | each domain this one touches, what passes between them, which of them depends on the other, and what is asked of the interface; or that there is none |
| Assets | there are assets for the domain, or they are planned | each, with the concept, the function or the part of the architecture it serves, and the reference to its specification |
| Representation | always | the kinds of models used and what each is for, the form each is written in, why this form suits those who read and use it, and how far it binds; or the reference to the standard that says so |
| Structure | the model has several parts, or several people keep it | how the parts hang together, and who keeps which |
| Upkeep | always | who keeps the model, how a change is asked for, and who decides on it |
| Departures | a system of the domain departs from the model | each, with its reason and until when it stands |
| Open questions | something is not known, or the experts disagree | each, with who settles it |

## States

The states below belong to a version of the model.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    InForce --> InForce: Depart
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Retired: Retire
    Dropped --> [*]
    Superseded --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the model |
|---|---|
| Draft | is being formed or revised, and no product is built to it |
| In force | is what the products of the domain and its assets are made to |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as long as a product is built to it |
| Retired | no longer guides anything, and is kept as a record |

## Transitions

Move a version of the model between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever engineers the domain | several systems of a field are to share words, parts or a structure, or the user asks for a model | a draft holding the boundaries, the words and the concepts known, each with where it comes from |
| Revise | the agent, or whoever keeps the model | a change of it is asked for and accepted, such as for a new product, a need nobody had foreseen, or a term that keeps being misunderstood | a new version in Draft that names what it changes for the products and the assets; the version in force stays so until the new one takes its place |
| Put in force | the one who decides on the model; the agent, who records the decision | the draft passes the checks below, and was reviewed with those who build the products, the asset manager, experts of the field and users | the decision recorded, the version baselined and handed to the asset manager, and those who build the products or keep the assets told |
| Depart | the one who decides on the model; the agent, who records the decision | a product needs what the model does not admit | the departure entered with its reason and its end, or the product brought in line, or a change of the model asked for |
| Drop | the agent, on the decision that drops it | the systems turn out to have too little in common, or nobody is going to build to it | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked, and settled for each product and each asset whether and when it moves to the new one |
| Retire | the agent, on the decision that retires it | the domain is given up, or no system or asset follows the model any more | the decision recorded, and those who engineer the neighbouring domains told |

## Work

Do the work on the model by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From several | Draw the model from several systems of the field; where there is a single one, mark the variations as supposed |
| Words of the field | Take the words from the people of the field, not from the names in the code |
| Same word, other meaning | Where the same word means different things to different teams, settle on a meaning or give each its own word |
| Same or different on purpose | Ask of each difference between the systems whether it is meant or has only come about, and keep as a variation only what is meant |
| Nothing for a single system | Leave out what concerns only a single system and is not going to concern another |
| What it means, not how it is stored | Describe the things of the field, and not tables or classes |
| Try it on a product | You should try the model on a product that was not used to form it |
| Kept small | You should begin with what the shared parts need, and add to the model when a product needs more |

## Checks

Check the model by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the model, complete as Content states |
| Recognized | Have an expert of the field tell a usual case by the model, and check that nothing has to be bent |
| Every system | Check for each system of the domain that it fits the model with its variations, or stands under Departures |
| Words kept | Check that a term is used with the same meaning in every part of the model |
| Both sides | Check that what the model says of an interface with a neighbour agrees with what the neighbour says |
| By its own form | Check each part of the model against the rules of the form it is written in |
| Conformance can be told | Check that people who judge apart come to the same answer whether a system conforms |

## Relations

| Work product | Relation to the model |
|---|---|
| the asset specification | describes an asset of the domain, and refers to the place it fills in the model |
| the asset management plan | takes the parts of the domain as classes of the assets |
| the reuse plan | plans the work on the model, and says which domains are taken up |
| the stakeholder requirements; the requirements specification | are written in the words of the model, and settle its variations for a product |
| the architecture description | describes a single system; where the model has an architecture, it says what the system takes from it and does otherwise |
| the interface description | describes the interface of a system that the borders of the domain call for |
| the design description; the database design | turn the concepts into the classes and the tables of a program |
| the coding standard | can have the names in the code taken from the vocabulary |
| the acquired knowledge | holds the rules and the facts an AI model is built from |
| the change request | asks for a change of the model |

## Example

Where you form the model or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
