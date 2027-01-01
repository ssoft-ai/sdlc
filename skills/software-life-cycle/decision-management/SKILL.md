---
name: decision-management
description: Prepares and records a project's decisions - criteria, alternatives evaluated, a recommendation, the decision with its rationale. Use when work meets a choice that binds the project beyond the task - between designs, libraries, tools or ways to meet a requirement; when options are compared or a recommendation asked for; when the user is to be asked for a decision, or a plan or an idea is to be questioned; when the user picks an option; when a decision taken is checked or changed.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Decision management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the decisions of a project: it tells how a decision is prepared, taken and recorded, whichever process it comes up in.

## Purpose

Have each choice that is dear to change made by whoever may make it, on grounds that somebody else can check, before the work goes on as if it were made.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| nobody has laid down who takes decisions of this kind, or that is to be laid down or changed | `references/strategy.md` |
| the user wants a plan or an idea questioned, or its open decisions settled with them | `references/questioning.md` |
| the system uses or contains a machine learning model | `references/ai-system.md` |
| the way decisions are taken in the project is assessed, or a rule names a step of this process | `references/process.md` |
| the source of an input or the receiver of an output is asked for | `references/work-products.md` |

## Whose decision it is

The decision maker is whoever the project names for decisions of that kind, otherwise the user.

- Decide yourself what binds nothing beyond the work at hand, contradicts no decision taken and can be undone within that work, such as a name or the inner structure of a change; it needs no comparison and no record.
- Where a decision is not yours but costs little to change later, ask with the answer you recommend and its ground, and record the answer.
- For any other decision take the steps below, and do not select in the decision maker's place.
- Take an explicit request that names an option as the decision, and say what speaks against it where something does.

## Workflow

1. **The question.**
   Say what has to be settled, what goes wrong while it is not, and by when it is needed.
   Ask whether the need can be met without the choice.
   Go on when the question names no option.
2. **The limits.**
   Write what an option has to keep to be possible at all, from the requirements, the decisions in force and what the people who will run it can do; then the few things by which the possible ones differ for this project.
   Do this before you look at how the options fare.
3. **The options.**
   Take what somebody could really choose, leaving things as they are and doing with what is there included.
   Drop those beyond a limit, each with the limit it breaks.
4. **What would turn it.**
   Ask which value, were it otherwise, would change the choice, and find out that one: look in the project, measure, or try the option on the hardest case the project has.
   Mark as an estimate what you have not found out, with its basis.
5. **What it brings with it.**
   Go through the life of the recommended option: taking it into use, the day it fails, its upgrade, the way back out of it.
   Say what each asks of whom, and what becomes of what is there already.
6. **The recommendation.**
   Recommend an option and say what tipped it, what is worse with it, and what would make you recommend another.
   Ask for the decision once those it depends on are taken, and go on meanwhile by the rules of `software-life-cycle` on waiting.
7. **The record.**
   Record the decision when it is taken, and bring in line what it changes: the requirements, the architecture, the plan; where that belongs to somebody else, ask them for the change.
8. **Afterwards.**
   When the work shows that an assumption of a decision does not hold, or that it has not brought what it was taken for, say so with the decision, and do not build round it.

Make the work on a decision as large as what a wrong choice would cost: for most, a few lines on each step are enough.

## Checks

1. Somebody else who takes the limits and the values comes to the same choice, or it is said what tipped it.
2. No limit and no weight was set or bent to suit an option.
3. What is claimed of an option was found out for this project or is marked as an estimate.
4. The faults of the chosen option are told as plainly as those of the others.
5. It is told what one would see if the choice were wrong, and what is done then.
6. It contradicts no decision in force, or replaces it by name.
