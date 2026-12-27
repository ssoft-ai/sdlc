---
name: requirements-definition
description: Produces measurable requirements for the software, its parts and the services obtained or provided, with rationale and acceptance criteria. Use when a stated need - a feature request, "the system must ..." - becomes a spec, a technical or interface requirement, or acceptance criteria; when a spec is checked, changed or traced; when a requirement names an implementation.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Requirements definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the requirements of software: it tells how requirements are found, written and changed.

## Purpose

Turn what people need into statements by which others can build the software and tell whether it does what was wanted.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| the borders of the system change, or it exchanges something with other systems | `references/boundary.md` |
| a requirement bears on safety, on a security threat or on another risk that can do serious harm | `references/critical-qualities.md` |
| a requirement names an implementation | `references/constraints.md` |
| requirements are defined for parts of a larger system | `references/software-elements.md` |
| whether a solution is possible or affordable is in question | `references/solutions.md` |
| the requirements of a whole system are specified under an agreement | `references/whole-set.md` |
| the system uses or contains a machine learning model | `references/ai-system.md` |
| the achievement of the system is measured against figures agreed beforehand | `references/measures.md` |
| the user, an agreement or the project asks for a strategy or a plan of this work | `references/preparation.md` |
| requirements contradict each other, or meeting one takes a change in what others have accepted | `references/problems.md` |
| an agreement, a standard or the user asks for the tasks or the outcomes of the process, it is assessed, or a rule names a step of it | `references/process.md` |
| the source of an input or the receiver of an output is asked for | `references/work-products.md` |

## Workflow

For a change, take these steps for what it touches, and begin with what is required already.

1. **Uses.**
   Follow each person from the need through what they do with the software, first step to last, and write what the software has to do at each step.
   Go on when nobody has to leave the software for something the need asks of it.
2. **Rules.**
   Write each rule that allows, forbids or demands something, with the moment at which it is judged and the state it is judged by.
3. **Ways round.**
   Ask of each rule which other act leads to what it forbids, and say for each such act whether the rule holds there too.
   Look at what is changed after it was allowed, split into parts, entered later or with an earlier date, taken over from outside, done by another person or for another purpose than the one allowed, and done from a view that is out of date.
   Where an approval above an amount is asked for, for example, ask what holds for several orders below it, and for an order that grows after it was approved.
   Go on when no rule can be passed by an ordinary act without the requirements saying so.
4. **What goes wrong.**
   Ask of each use what happens when the input is wrong, several people do it at once, a neighbour does not answer, it breaks off halfway, or it was a mistake and has to be undone.
   Write a requirement for each answer that matters.
5. **What is there.**
   For software in use, say what a new rule means for the records and the work in progress that were there before it, those lacking what it asks for included.
6. **Limits.**
   Write how fast, how safe, how available and on what platform, only where somebody would accept or refuse the software by it.
7. **What nobody answered.**
   Where an answer is missing, take the option that can be changed most easily, mark it as assumed, and say what another answer would change.
   Put first to the user the assumptions that let through what a rule is there to stop.
8. **Agreement.**
   Hold the requirements against the checks below, and hand them to those who decide on them.
   Take an explicit request that names a requirement or a change as the decision to enter it.
   Do not declare agreement on another's behalf.
   For a change others have to decide on, say what it costs, what it delays and what it puts at risk.

## Checks

1. Taking the requirement out would leave somebody without something they need; otherwise delete it.
2. Different readers agree on whether it is met, at the limit and just beyond it too.
3. It says what can be observed, and another way of building the software could meet it.
4. What is assumed can be told from what was asked for.
5. It contradicts no other requirement and repeats none; an exception stands with its rule.
6. Follow a thing the software keeps from its first day to its last through every requirement that touches it: at no point is it in states that exclude each other, and its past cannot come to say what did not happen.
