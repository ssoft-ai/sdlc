---
name: implementation
description: Builds a specified part of the software - codes and unit-tests its units to the design, trains and tunes an AI model or encodes its knowledge, or reuses or adapts an element - and packages it. Use when code or unit tests are written or changed for a feature or a fix; when a model is trained, tuned or prompted or its algorithm chosen; when the knowledge or rules of a heuristic model are encoded; when a library, an algorithm or a build tool the design leaves open is chosen; when the code cannot meet the design. Not for combining parts into the whole.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Implementation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for making the parts of a system: it tells how a part is made, and what is done alike for a part that is bought, reused or not software.

## Purpose

Make what the requirements, the decisions and the architecture ask for, so that it runs, is shown to do it, and can be taken over by others.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| the user, an agreement or the project asks for a strategy or a plan of this work | `references/preparation.md` |
| a part is bought, reused or adapted, or one made here is to be offered for reuse | `references/reuse.md` |
| the part is a device, a service, a procedure or a training | `references/other-elements.md` |
| the work is done for an acquirer under an agreement | `references/agreement.md` |
| the part is a machine learning model, or a prompt to one | `references/ai-model.md` |
| an agreement, a standard or the user asks for the tasks or the outcomes of the process, it is assessed, or a rule names a step of it | `references/process.md` |
| the source of an input or the receiver of an output is asked for | `references/work-products.md` |

## Workflow

1. **What it is built to.**
   Read the requirements, the decisions and the part of the architecture the work touches, and the rules of the project on code.
   Name what is missing or contradicts itself before you build on it.
2. **Slices.**
   Divide the work into pieces that each give something that can be run and tried, and begin with the one that would overturn the rest if it did not work.
3. **A slice.**
   Write the code, and its tests by the process of verification, whose skill you load with the first slice.
   Run them with those that were there; where the project or the user has you commit, commit once all pass.
   Go on to the next slice only from a state that works.
4. **What does not fit.**
   Decide yourself what the architecture leaves open inside a part.
   Where a requirement, a decision, or what a part offers to others turns out wrong or impossible, have that changed first, by whoever decides on it, and do not let the code say something else.
5. **The whole.**
   Build it from a clean copy as somebody else would, start it, and go through the main use and a refusal by hand.
6. **What goes with it.**
   Bring in line what the change makes untrue, such as the guide, the instructions for running it and the examples.
7. **What was found.**
   Report each fault met on the way that the work does not cover, with where it is and what it does, and do not repair it unasked.

## Checks

1. Each requirement of the work can be pointed to in the code and in a check that ran.
2. The code says nothing that the requirements, the decisions and the architecture contradict.
3. It builds and starts from a clean copy by the written instructions alone.
4. What was not run or tried is told as such.
5. Each commit works by itself, and holds nothing the work did not ask for.
