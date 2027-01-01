---
name: architecture-definition
description: Defines the architecture of the software - its parts, their interfaces, the requirements each carries - and checks work against it. Use when a component, module or service is added, split or merged; when a style, a deployment, a platform or a library shaping the parts and interfaces is chosen; when an architecture document or decision record is written; when a change must fit the architecture.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Architecture definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the architecture of software: it tells how the architecture is defined, and how a change is held against the architecture there is.

## Purpose

Divide the software so that each requirement has its place, a later change stays within few parts, and whoever builds a part has to know little of the others.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| the architecture of a whole system is defined or recorded, hardware and the people who work in it included | `references/whole-system.md` |
| the project has to lay down how its architecture is defined and kept, or lacks a tool for it | `references/preparation.md` |
| the way the architecture is described is chosen or changed, such as its viewpoints, a framework or a notation | `references/viewpoints.md` |
| who may change the architecture is laid down or changed, or it is to be certified | `references/managing.md` |
| an agreement, a standard or the user asks for the tasks or the outcomes of the process, it is assessed, or a rule names a step of it | `references/process.md` |
| the source of an input or the receiver of an output is asked for | `references/work-products.md` |

## Whether the architecture changes

Hold each change against the architecture first.
It leaves the architecture as it is where no part gets another duty, no part comes or goes, and what the parts offer and which way they depend stays; leave such a change to the design, and name what departs from the architecture already.
Any other change takes the steps below for the parts it touches; where it is costly to take back, have it analysed and decided on first.

## Workflow

1. **What shapes it.**
   Pick from the requirements the few that would make the software look different were they left out: what must never happen, what has to go on while something fails, what is slow, far or not yours, what has to be kept for long.
   List the changes to be expected, from the need, the open questions and the assumptions.
2. **The parts.**
   Give each part a duty that can be said in a sentence, and put together what changes for the same reason.
   Give each rule, and each thing that is kept, a part that alone decides on it, so that no way into the software goes round it.
   Keep the rules apart from what they are reached by and kept in, such as pages, messages, files and a database, so that they can be tried without these.
   Go on when each requirement has a part that carries it.
3. **What lies between them.**
   Say what each part offers the others: what is asked, what is answered, what happens when it cannot, and what holds when several ask at once.
   Let the part that changes more often depend on the one that changes less, and let none depend on each other both ways.
4. **What fails.**
   For each part, neighbour and connection ask what the users notice when it is gone, what is lost, and how it comes back, and what somebody not entitled could do through it.
   Say which steps have to happen together or not at all, and which part sees to that.
5. **The trial on paper.**
   Take the use that touches most parts, and each rule that must never be broken, through the parts step by step.
   Take the changes you listed, and count the parts each would touch.
   Change the division where a use needs a detour, a rule is decided in several places, or a likely change runs through everything.
6. **Another division.**
   Where the first division is costly to change later, sketch another real one, and compare both by the uses and the changes above.
7. **The record.**
   Write it down so far as others rely on it, and leave the rest to whoever builds the part.
   Where a requirement turns out impossible or too dear, take it back to those who decide on it, and do not bend it in the architecture.

Give the architecture the size of the software: a small program takes a few modules in the same process, and a part of its own for something needs a requirement that asks for it.

## Checks

1. Every requirement has a part that carries it, and every part a requirement that needs it.
2. For each rule there is a part that alone decides, and no other part can change what it guards.
3. What may be changed without a new version, such as a price, a place or a person with a right, is kept as data and stands in no part as a constant.
4. Each part can be built and tested with the others replaced.
5. A part can be exchanged as long as it keeps what it offers.
6. A failure of each neighbour has an answer that the requirements allow.
