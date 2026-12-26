---
name: system-element-description
description: Forms and keeps the system element description, the record of what a part of a larger system is and has to do, detailed enough to design, buy, build and check that part on its own - for a part that is not software of the project, such as a device, a computer, a cable, a bought service or work done by people -, what it holds, its states, how it is checked and changed, and an example. Use when such a part is specified for a purchase or a supplier, designed, reviewed, changed, replaced by another or retired; when it is in question what the rest of the system may rely on. Not for the design of software or a database, for how the whole system is divided, nor for ordering the part.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# System element description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the system element description - "the description" below: the record of an element of the system in the detail its design, its making or purchase and its check need.
Where the element is software the project designs, form its software design description instead.
Where it is a database, form its database design.
Describe a library with the software item that uses it.
The description takes the form the project keeps its design in, such as a page, a drawing with notes or a data sheet of the maker with what the project adds to it.
The architecture description, the interface requirements and the implemented element itself are other work products.
The terms and the tasks of `design-definition` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who make, buy and check an element work on it without knowing the whole system, and those who build the rest rely on what it says.
It serves the outcomes characteristics defined, requirements allocated and interfaces defined.
It is read by those who design, make, obtain, integrate and verify the element.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
What a document of the maker or another work product already states, name by a reference to its version and place.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the element with its identifier, the system it belongs to, and the version of the description |
| Role | always | what the element does for the system, and what it does not do though one might expect it |
| Requirements | always | the requirements the element has to meet, each with the system requirement or the decision it comes from |
| Way of obtaining | always | how it is obtained, such as made, bought, reused or done by people, and what it is made with or which product it is |
| Characteristics | always | what is measured or seen on the element, such as size, capacity, speed or material, each with its value, and with its limits where the step Limits of values of `design-definition` requires them |
| Interfaces | always | each connection to another element, to people or to the surroundings, with what passes and in which form, so that both sides can be built apart, or the reference to its interface description |
| Behaviour | the element changes its state or answers to something | its states, what it answers to what, and in which time |
| Failure | the rest of the system has to notice or bear its failure | how it is seen that the element has failed, what it then does, and what the rest of the system has to do |
| Work of people | people do a part of the work or are the element | what they do, when, with what, and what they have to know |
| Conditions | the element depends on the place or the time it is used in | the conditions it stands, such as heat, wet, power or load |
| Protection | the element can cause harm or be misused | what protects people, data and the element itself |
| Parts | the element is made of parts that are obtained, replaced or checked apart | the parts, with the reference to the description of each that has its own |
| Upkeep | the element wears, runs out or has to be renewed | what is done, how often, and with which spare parts |
| Way of checking | always | how each requirement and characteristic is shown met, before the element is put into the system where possible |
| Decisions | another choice was possible | the choice with its reason and what would lead to another |
| Assumptions and open points | something is not yet settled | each, with who settles it and by when |

## States

The states below belong to a version of the description.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Evaluated: Evaluate
    Evaluated --> Reviewed: Review
    Evaluated --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the description |
|---|---|
| Draft | is being formed or revised; its new and changed content is not yet evaluated |
| Evaluated | has its design evaluated, with no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is accepted; the element is made, bought and checked to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the system architecture singles out an element that is neither software the project designs nor a database, and the project keeps no description of it | the first version in the place the project keeps its design in, with its identification and what is known |
| Evaluate | the agent | each element Content requires is recorded | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks below passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the baselined version is decided, such as for a new requirement, a part no longer sold or a failure in use | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the element is no longer part of the system, or another description takes over | the version marked no longer in force and kept with its baselines |

## Work

Do the work on the description by the tasks of `design-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Need before product | You should state what the element has to do before which product does it, so that another product can take its place |
| Taken from the maker | Take a value of a bought element from the document of its maker or from a measurement, and name which |
| Both sides | Where the other side of an interface is still being designed, settle the interface with those who design it |
| Recorded once | Record an interface in a single place both sides refer to |
| Extent | You should give the description the extent the element needs, such as a few lines with the data sheet for a part one can buy anywhere |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element Content requires stands in the description, complete as Content states |
| On its own | Check that someone who does not know the system can make or buy the element and check it from the description |
| Fits its neighbours | Check that each interface agrees with the description of the other side |
| Fits the whole | Check that the element meets each requirement allocated to it, and contradicts neither the architecture description nor the elements described so far |

## Relations

| Work product | Relation to the description |
|---|---|
| the system requirements specification | holds the requirements that are allocated to the elements |
| the architecture description | divides the system into elements and says how they work together; the description refines it |
| the interface requirements | hold the requirements of an interface where they are recorded apart |
| the interface description | describes an interface of the element where it is recorded apart |
| the software design description; the database design | take its place for software and for a database |
| the integration plan | says when the element is put together with the others |
| the change request | asks for a change of a baselined version |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
