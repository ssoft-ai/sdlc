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

It takes the form the project keeps its decisions in, such as a file beside the work, a comment on the change request or an entry of the tracker; the decision making criteria are a part of it or stand apart.
By it the decision maker sees while the decision is prepared what there is to choose, whoever does the work what holds, and whoever takes the subject up later why it was so and whether that is still true.
It serves the outcomes alternatives evaluated, course selected and rationale recorded.

## Before the work

1. Where the rules of `decision-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself has a record accepted, withdrawn, superseded or retired, or changes one already accepted | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the number; the decision itself, not its subject; its state, who decided and when; the record it replaces |
| Decision, a few lines | what holds from now on, and for what; the ground that tipped it; before it is taken, what is recommended and who decides |
| Why now, a few lines | the problem or the opportunity, with the figure that shows it, where there is one |
| Alternatives, a table | where there was a choice: a row for each, the one chosen included, and a column for each criterion that tells them apart, with its limit where whoever decided had set one |
| What we accept, what it rests on | what is worse with the one chosen; each assumption, with what one would see if it no longer held, and what is done then |
| To do | each action left, with who, where that is settled |

- For a small decision, a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `decision-management`; the rules below add what it takes to write the record well.

- Record a single decision; make two records of what can be changed one without the other.
- Record it as accepted only when whoever may decide has said so, and as proposed until then; you may present the decision in the record.
- Name as a ground only what whoever decided has said or the evaluation shows; where a decision is recorded long after, ask, and where no ground is left, say so.
- Put into the table only what somebody could really have chosen, leaving things as they are included; where nothing else was real, say why in a line instead.
- Write what is worse with the one chosen as plainly as the faults of the others; where you find nothing, look again.
- Give measured values with the conditions they were measured under, and mark an estimate as such, with its basis.
- Where you add values up to a score, set the weights before the values, say how it is reckoned, and leave out of it what is beyond a limit.
- Tie each assumption to something somebody will notice, such as a number of invoices a day; only where nothing would show it, to a day and who looks.
- Leave out how the thing is built or used, as far as the decision does not settle it; that stands in the design or the guide.
- Where something in use is given up, enter under To do each trial of the new still due before the old ends, and what becomes of what the old one holds, such as its data.
- Give a number no other record has, and keep the record where the project keeps its decisions.

Where you change a record not yet accepted:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Leave the decision, its grounds and its alternatives in an accepted record as they were; record a changed decision in a new one and mark the earlier one by the transition Update or Supersede of `references/states.md`; where the project changes its records in place, go by what that file says of it.
Mark an action done, and enter how the problem was resolved, by Update.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name the decision.
2. Take out what whoever works by the decision or takes it up again cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Cover the decision and read the table: by the limits and the values somebody else comes to the same choice, or the text says what tipped it.
4. Ask as somebody who joins in two years: they can tell what holds, whether the grounds still do, and whom the change concerns.
5. See that no other record in force says the opposite, and that the record is found by its number.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
