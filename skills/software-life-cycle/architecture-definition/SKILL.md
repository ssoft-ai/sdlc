---
name: architecture-definition
description: Defines the architecture of the software - its parts, their interfaces, the requirements each carries - and checks work against it. Use when a component, module or service is added, split or merged; when a style, a deployment, a platform or a library shaping the parts and interfaces is chosen; when an architecture document or decision record is written; when a change must fit the architecture.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Architecture definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the architecture definition process: the project
generates architecture alternatives for a system, selects those that frame the stakeholder concerns
and meet the system requirements, and expresses them in a set of consistent views. Carry out its tasks under the organization's policy and procedures, where set.

The system is the system of interest, in a software project usually the software product. Its
architecture is the fundamental concepts or properties of the system in its environment, embodied in
its elements, their relationships and the principles of its design and evolution.

| Term | For a change checked against the accepted architecture |
|---|---|
| architectural entity | an element of an architecture model: a function, a flow, an interaction, a component, a node, a link |
| accepted architecture | the architecture baseline: the architecture document and the decision records the project keeps under configuration management |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| an architecture decision is taken or changed - an architecture defined whole, a departure from the accepted one, a request naming a style, a component, a technology, a placement of elements on the platform -, or candidates are compared | `references/decision.md` | Check |
| architecture definition is prepared for a system, a release or a stage, an architecture decision is taken where the project has recorded no strategy, or a tool for it is obtained | `references/preparation.md` | Concerns of `references/decision.md`; an enabling system, at any step |
| the architecture is defined whole - a new product, a new major version, one never recorded -, or its top level changes: the items of hardware, software or manual operations, or how human users take part | `references/whole-system.md` | Check, where no architecture is recorded; Concerns and Elements of `references/decision.md` |
| models or views are developed, changed or made consistent, or viewpoints, a framework or modelling tools are chosen | `references/views-and-models.md` | Context and Evolution of `references/decision.md` |
| a software item is given its architecture - components, interfaces, database - or has it changed, evaluated or reviewed | `references/software-item.md` | Elements of `references/decision.md` |
| the architecture as a whole is to be formally agreed by its stakeholders or certified, or the roles and authority in managing it are set | `references/managing.md` | Agreement of `references/decision.md` |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply a file entered at a step of `references/decision.md` at that step, in addition to that file.

## A change checked against the accepted architecture

Outcomes served: aligned with the requirements.

The common situation is a change to the software checked against the accepted architecture - "add a
retry to the export".

| Step | What the agent does |
|---|---|
| Check | Maintain the conformance and completeness of the architectural entities and their characteristics: check the work against the accepted architecture and name each discrepancy |
| Entities checked | You should check the legal, economic, organizational and operational entities, not only the technical ones |
| Within the architecture | Leave to the design definition process, with no new architecture definition, work that changes no architectural entity, relationship between them, allocation of requirements or principle of design and evolution; for a request naming a technology that changes none of them, this step governs over the route to `references/decision.md` |
