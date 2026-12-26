---
name: system-requirements-specification
description: Forms and keeps the system requirements specification, the record of the requirements of a system of which software is only a part, such as a device, a terminal or software from several suppliers with the equipment and the people that make it work - what it holds, its states, how it is checked and changed, and an example. Use when the requirements of such a system are written down, structured, reviewed, baselined, revised or retired, as a SyRS, a system specification, product requirements, interface requirements or a technical specification; when it is in question what belongs to the whole system and what to its software. Not for the requirements of software that is the whole product or of a software part, nor for how the system is divided into parts.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# System requirements specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the system requirements specification - "the specification" below: the record of the requirements of a system of which the software product is only an element.
It takes the form the project keeps its requirements in, such as a document or recorded requests of a tracker.
Where the software product is the system, form its software requirements specification instead.
The product requirements of a system of which software is only an element are this work product.
The interface requirements of the system may stand in the specification or apart from it.
Kept apart, they are this work product for their scope.
The stakeholder requirements, the software requirements specification and the architecture description are other work products.
The terms and the tasks of `requirements-definition` apply to it; the rules below add what concerns the specification itself.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The specification lets those who design, build, buy and check the parts of a system work to the same picture of the whole.
It serves the outcomes system described, requirements defined, requirements analysed and traceability established.
It is read by the receivers `requirements-definition` names for it, by the validation process, which validates the system against it, and by the stakeholders who agree it.

## Content

Hold in the specification each element below whose condition holds, complete as its last column states.
Where only a part is asked for, hold the elements that part needs.
You may hold in it the requirements for the infrastructure and the enabling systems, resources and tools included.
An element recorded elsewhere, such as in the interface requirements, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the system it covers and the version of the specification |
| Overview | always | what the system is for, what belongs to it and what does not, and what it works with |
| Requirement | always | each requirement, with an identifier no other requirement of the specification carries, its priority, its rationale and what it comes from, such as a stakeholder requirement, another requirement or a decision |
| Functions | always | what the system does as a whole, its capabilities included |
| Performance | it matters how well a function is performed | how well, in usual use and at the peak, with the critical upper and lower limits and the conditions |
| Business, organizational and user requirements | the stakeholder requirements set such requirements for the system | those the system meets |
| Critical performance measures | the stakeholder requirements set measures of effectiveness | for each such measure, the requirements and the technical and quality values it depends on, each with the value to be reached |
| People | people take part in the work of the system or work with it | what they do and what the system does, the steps left to be done by hand, and what eases the work and prevents errors |
| Interfaces | always | what passes between the system and its surroundings, its users, other systems and the processes it takes part in included, each interface with its requirements |
| What the sides share | an interface is required | how the sides are related, the criteria and the format of what they share, and each time or order that is critical |
| Elements | the requirements call for an element or constrain it, its relation to another or to the software | each such element, relation and constraint, such as on its memory and capacity, hardware, interfaces, command structure, performance, security and data protection, settings, manual operations or reuse |
| Physical and environmental | the system has equipment, or depends on the place it stands in | the size, the weight, the power, the climate and other conditions that matter |
| Quality | always | the quality characteristics the system is to have, such as reliability and maintainability, each so that it can be checked |
| Safety | the system can cause harm or is to prevent it | what must not happen and under which conditions, and what the system does instead, where that matters |
| Security | the system holds something to be protected, or can be misused | what is protected against whom, and how well |
| Failure | always | what still works when an element or a system it works with fails, and how the system returns to work |
| Constraints | something limits how the system is built, or another process asks something of it | each constraint, with what it asks of the system and its source, such as an agreement, a decision or the process that passes it: the access an integration or a maintenance needs, the accuracy a verification can reach, or what the disposal has to take apart |
| Assumptions and dependencies | a requirement rests on something that may turn out otherwise | each, with what depends on it |
| Standards | the design or the test of the system is to follow a standard or a procedure | the reference to each |
| Statutory and regulatory requirements | the request, the requirements or the records state a law or a regulation that applies | each requirement, with the law or the regulation it comes from |
| Requirements from reviews | a review of the agreement or of the requirements raises a requirement or an issue | each, with the review it comes from |
| Qualification | always | by which method and under which conditions each requirement is shown met |
| Operation and upkeep | always | what putting the system into use, running it and keeping it working require, such as storage, installation, service, support, documents and training |

## States

The state is that of the latest version; a baselined version stays in force until the next baseline or its retirement.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Evaluated: Evaluate
    Evaluated --> Agreed: Agree
    Evaluated --> Draft: Rework
    Agreed --> Draft: Rework
    Agreed --> Baselined: Baseline
    Baselined --> Draft: Revise
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Agreed --> Retired: Retire
    Baselined --> Retired: Retire
    Retired --> [*]
```

| State | The latest version of the specification |
|---|---|
| Draft | is being formed or revised; its new and changed requirements are not yet evaluated |
| Evaluated | has its requirements analysed and evaluated, with no problem left open |
| Agreed | is agreed by the stakeholders concerned and has passed the reviews it requires |
| Baselined | is what the parts of the system are designed, built and checked to |
| Retired | is no longer in force, and is kept with its baselines as a record |

## Transitions

Move the specification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the requirements of a system are to be defined and the project keeps no specification for it | the specification in the place the project keeps the requirements, with its identification and the requirements known |
| Evaluate | the agent | each element Content requires is recorded | the results of the steps Analysis and Evaluation of `requirements-definition` recorded, no problem left open, and the checks below passed |
| Agree | the stakeholders concerned; the agent, who presents the specification and records the answer | the specification is evaluated | the agreement recorded, with the minutes of the reviews the project requires |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem recorded, and the requirements it concerns open to change |
| Baseline | the agent, through the configuration management process | the specification is agreed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of a requirement or a new requirement is approved | the change recorded in the configuration record, and a new version in Draft |
| Retire | the agent, on the decision that retires the specification | the system is retired, its work is stopped, or another specification takes over the requirements | the specification marked no longer in force and kept with its baselines |

## Work

Do the work on the specification by the tasks of `requirements-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Whole before parts | You should state what the system does before what a part of it does |
| Level | Record what the system has to do or be, whatever part does it |
| Passed down | Where a requirement follows only from the division into parts, leave it to the architecture or the description of the part |
| State | Where the means the project keeps the specification in do not show its state, record the state with it |

## Checks

Check the specification by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element Content requires stands in the specification, complete as Content states |
| Uniqueness | Check that no requirement repeats another |
| Nothing between the parts | Check that each step of the operational scenarios is done by the system, by a person or by a system named under Interfaces |

## Relations

| Work product | Relation to the specification |
|---|---|
| the stakeholder requirements | are what its requirements answer and trace to |
| the architecture description | divides the system into elements and allocates its requirements to them |
| the software requirements specification | refines the requirements allocated to a software element and traces to them |
| the system element description | takes the requirements allocated to an element that is not software of the project |
| the interface requirements | hold the requirements of an interface where they are recorded apart |
| the infrastructure requirements | hold what follows from it for what the work on the system is done with |
| the verification plan | plans the evidence that the system meets it, by the methods it names |
| the validation plan | plans the evidence that the system serves its use |
| the analysis report | holds the results of the steps Analysis and Evaluation on it |
| the communication record | holds the feedback and the agreement of the stakeholders |
| the configuration item | holds each baselined version of it |
| the change request | asks for a change of a baselined version |
| the configuration record; the traceability record | record each change of it with its decision, and the traces of its requirements |

## Example

Where you form the specification or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
