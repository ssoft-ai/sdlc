---
name: decision-record
description: Forms and keeps the decision record, the record of a decision with the alternatives weighed, its rationale and assumptions - what it holds, its states from proposed to withdrawn, or through accepted to superseded or retired, how it is checked and changed, and a typical form of it. Use when a decision record, an ADR or a decision noted on a change request is written, proposed, accepted, withdrawn, updated, superseded or retired; when what it must hold or its state is in question. Not for weighing the alternatives or taking the decision itself.
metadata:
  sdlc-refines: decision-management
  sdlc-level: work-product
---

# Decision record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `decision-management` for its work product, the decision record - "the record" below.

## Purpose

By it the decision maker sees what there is to choose, whoever does the work what holds, and whoever takes the subject up later why it was so and whether that is still true.
It takes the form the project keeps its decisions in, such as a file beside the work, a comment on the change request or an entry of the tracker.

## Before the work

1. Where the rules of `decision-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| you form a record and the project sets no form of its own | `references/form.md` |
| an agreement, a standard or the user asks for particular elements | `references/elements.md` |
| the work has a record accepted, withdrawn, superseded or retired, or changes one already accepted | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |

## Work

Prepare the decision by the workflow of `decision-management`; the rules below tell how it is written down.

Rules for the record:

- Record a single decision; make two records of what can be changed one without the other.
- Record it as accepted only when whoever may decide has said so, and as proposed until then.
- State in the title and the first lines what holds from now on and for what, so that whoever works by it can stop reading there.
- Name as a ground only what whoever decided has said or the evaluation shows; where a decision is recorded long after, ask, and where no ground is left, say so.
- Compare in a table, a row for each option that could really have been chosen, and only by what tells them apart; where nothing else was real, say why in a line instead.
- Give a measured value with what it was measured on, and mark an estimate as such, with its basis.
- Tie each assumption to something somebody will notice and to what is done then; only where nothing would show it, to a day and who looks.
- Leave out how the thing is built or used, as far as the decision does not settle it; that stands in the design or the guide.
- Where something in use is given up, say what has to be tried before it ends, and what becomes of what it holds.

For a small decision a few lines are enough: what holds, why, and what would reopen it.

Leave the decision, its grounds and its options in an accepted record as they were.
Record a changed decision in a new one, and mark the earlier one by the transition Update or Supersede of `references/states.md`; where the project changes its records in place, go by what that file says of it.
Mark an action done, and enter how the problem was resolved, by Update.

## Checks

1. Ask as somebody who joins in two years: they can tell what holds, whether the grounds still do, and whom a change concerns.
2. See that no ground, figure or word of a person stands there that nobody has given.
3. See that no other record in force says the opposite, and that this one is found by its number.
