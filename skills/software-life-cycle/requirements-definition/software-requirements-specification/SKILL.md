---
name: software-requirements-specification
description: Forms and keeps the software requirements specification, the record of the requirements the software meets - what it holds, its states from draft through baseline to retirement, how it is checked and changed, and a typical form of it. Use when an SRS, the product requirements or the interface requirements of software, or a software requirements document is written, structured, reviewed, baselined, revised or retired; when what it must contain or its state is in question. Not for working out a requirement itself, nor for the requirements of a larger system.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Software requirements specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the software requirements specification - "the specification" below: the record of the requirements the software meets, of the software product where it is the system, or of a software element or a configuration item of a larger system.
The product requirements of software that is the system are this work product.
The interface requirements of the software may stand in the specification or apart from it.
Kept apart, they are this work product for their scope, and hold the elements that scope needs.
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

The specification states what the software is to do and how well, so that the software is designed, built, verified and accepted to the same requirements.
It serves the outcomes system described, requirements defined, requirements analysed and traceability established.
It is read by the receivers `requirements-definition` names for it, by the validation process where the software is the system, which validates the system against it, and by the stakeholders who agree it.

## Content

Hold in the specification each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software it covers, as the step Scope decides, and the version of the specification |
| Requirement | always | each requirement, with an identifier no other requirement of the specification carries; its priority of implementation and its criticality; the rationale and the trace the steps Requirement and Traceability of `requirements-definition` give it |
| Traceability methods | always | the methods and the tools by which traceability is established from the system requirements to the system architecture, the software requirements, the software architecture, the software items and the software units |
| Functions | always | the functions and capabilities of the product and its functional requirements, with the performance - its critical maximum and minimum limits included -, the physical characteristics and the environmental conditions under which the software is used |
| Business, organizational and user requirements | the software is the system, or the stakeholder requirements set such requirements for the software element | the business, organizational and user requirements the software meets |
| Critical performance measures | the software is the system, and the stakeholder requirements set measures of effectiveness | for each such measure, the requirements and the technical and quality values it depends on, each with the value to be reached |
| Interfaces | always | the internal and external interfaces, with the system, the hardware, communications, the users, other software and the processes the software takes part in, each with its requirements |
| What the sides share | an interface is required | how the sides are related, the criteria and the format of what they share, and each time or order that is critical |
| Software elements | the requirements call for software elements or constrain the structure of the software | the software elements required, the relations among them and the constraints on the structure of the software |
| Quality | always | the quality characteristics the software is to have, reliability among them |
| Criticality | the software bears on the criticality of the system | the requirements that follow from the criticality of the system and of its functions |
| Safety | the software can cause harm or is to prevent it | the safety requirements, those on the methods of operation and support, the environmental influences and the harm to personnel included |
| Security | the software holds or passes sensitive information, or is exposed to a threat | the security characteristics required, and the threats to sensitive information they answer |
| Ergonomics | people operate or use the software | the human-factors requirements: manual operations, human-equipment interaction, the constraints on personnel, the areas that need concentrated attention and are sensitive to human error and training, the intended interaction of people with the software, and the level of usability desired |
| Data | the software keeps, reads or passes data | the description of the data and the requirements for the database, the constraints on its design included |
| Error handling and recovery | the software is to handle errors or recover from failures | the errors and failures the software is to handle, its response to each, and the recovery required |
| Design constraints | the step Constraints of `requirements-definition` defines constraints for the software | each constraint and each requirement on the design of the software, with its source, such as an agreement or another process, and with what it asks of the design, such as access for maintenance, an accuracy that can be verified or parts that can be taken apart at disposal |
| Assumptions and dependencies | the requirements rest on an assumption, or the product depends on another product, a service or a party | each assumption and each dependency |
| Standards and procedures | the work on the software is to follow a standard or a procedure, those of design and test included | the references to those standards and procedures |
| Statutory and regulatory requirements | the request, the requirements or the records state a law or a regulation that applies to the software | the statutory and regulatory requirements the software meets, each with the law or the regulation it comes from |
| Requirements from reviews | a review of the agreement or of the requirements raises a requirement or an issue | each requirement and issue raised, with the review it comes from |
| Qualification | always | the requirements for testing and qualifying the software: by which method and under which conditions each requirement is shown met |
| Acceptance | the product is delivered or accepted | the acceptance requirements, the installation and the acceptance of the delivered product at its operation and maintenance sites included |
| Site adaptation | the software is adapted to a site where it is installed or run | what is adapted at each site, and the requirements for that adaptation |
| User documentation and training | the software has users | the requirements for user documentation and for training |
| User operations | users operate the software | the user operations and the requirements for their execution |
| Delivery and upkeep | always | the requirements for the packaging, storage, installation, operation, support, update and maintenance of the product, the user maintenance requirements included |

You should specify the quality characteristics of the software under a quality model.

Where the software is the system, you may hold in the specification the requirements for the infrastructure and the enabling systems its life cycle needs, resources and tools included.

## States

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

| State | The version of the specification |
|---|---|
| Draft | is being formed or revised; its new and changed requirements are not yet evaluated |
| Evaluated | has its requirements analysed and evaluated, the results recorded, no problem left open |
| Agreed | is agreed by the stakeholders concerned and has passed the reviews it requires |
| Baselined | is accepted, baselined and communicated; the work using the requirements works to this version |
| Retired | is no longer in force, and is kept with its baselines as a record |

## Transitions

Move the specification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening the definition of the requirements of software the project keeps no specification for, an explicit request naming a requirement included; for a software element of a larger system, the architecture description identifying the element and the system requirements allocated to it | the specification in the place the project keeps the requirements, with its identification and the requirements known |
| Evaluate | the agent | each element whose condition holds is recorded | the results of the steps Analysis and Evaluation of `requirements-definition` recorded, no problem left open, and the checks below passed |
| Agree | the stakeholders concerned, the user or the acquirer among them; the reviewers `requirements-definition` names for the technical and the management review, where it requires these reviews; the agent, who presents the specification for agreement and records the answer | the specification is evaluated and fed back to the stakeholders concerned | the record of the agreement and the review minutes of the reviews passed |
| Rework | the agent | a problem is found in a version not yet baselined, or a work product it takes its requirements from or traces to changes | the problem recorded, and the requirements it concerns open to change |
| Baseline | the agent, through the configuration management process | the specification is agreed | the baseline identified with its version, and the record of its communication to the parties who work to it |
| Revise | the agent | a change of a requirement or a new requirement is approved, whatever raised it | the change recorded in the configuration record, and a new version in Draft holding the change; the baselined version stays in force until the next baseline |
| Retire | the agent, on the decision that retires the specification | the software it covers is retired, the work it serves is stopped at a decision gate, or another specification takes over its requirements | the specification marked no longer in force, kept with its baselines where the project keeps its records |

## Work

Do the work on the specification by the tasks of `requirements-definition`; the steps below add what forming and keeping the specification need.

| Step | What the agent does |
|---|---|
| Scope | Decide which software the specification covers, and record it: the software product where it is the system, otherwise a software element or a configuration item of the system |
| State | Where the means the project keeps the specification in do not show its state, record the state with it |

## Checks

Check the specification by the criteria below, in addition to the steps Analysis, Characteristics and Evaluation of `requirements-definition`.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the specification, complete as Content states |
| Uniqueness | Check that no requirement repeats another |

## Relations

| Work product | Relation to the specification |
|---|---|
| the stakeholder requirements | its requirements trace to them; where the software is the system, it answers them |
| the system requirements specification | where the software is an element of a larger system, it refines those allocated to the element and traces to them; where the software is the system, it holds them |
| the architecture description, of the larger system | identifies the software elements and allocates to each the requirements its specification takes |
| the interface requirements | it holds the requirements of the interfaces of the software, or refers to them where they are recorded apart |
| the acceptance criteria for testing the software product | are defined from it |
| the architecture description, of the software; the software design description; the database design | are built to it, and their elements trace to its requirements |
| the traceability record | records the traces of its requirements |
| the analysis report | records the results of analysing and evaluating it |
| the customer request; the change request | raise the changes the transition Revise takes into it |
| the configuration record | records each change of it with its decision |
| the communication record | records the communication of each baselined version and the feedback on it |
| the configuration item: the baseline of the requirements | holds each baselined version of it |

## Example

Where you form the specification or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
