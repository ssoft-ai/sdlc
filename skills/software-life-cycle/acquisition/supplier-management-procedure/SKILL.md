---
name: supplier-management-procedure
description: Forms and keeps the supplier management procedure - how a project or a company chooses those it buys from, works with them, watches what they deliver, settles disputes and parts from them -, such as a vendor management policy, rules for choosing suppliers or a page on what is done when a hosting provider fails, what it holds, its states, how it is checked, and an example. Use when it is laid down in general how suppliers are chosen, rated, contacted or replaced; when a dependence on a provider is to be kept in hand. Not for a single purchase, for entering, approving or looking up a certain supplier, for the contract with a supplier, or for the choice of a library.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Supplier management procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the supplier management procedure - "the procedure" below: how suppliers are chosen, watched, dealt with when they fail, and left.

## Purpose

It takes the form the organization keeps its rules in, such as a page or a document.
How suppliers are chosen may stand in it or in a document of its own.
Somebody who has never dealt with a supplier can work by it, and it costs no more effort than the supplier is worth.
It serves the outcomes request prepared, supplier selected and obligations satisfied.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as how a dispute is settled, or you review a procedure | `references/elements.md` |
| the work itself puts a procedure in force, replaces or ends it, or changes one in force | `references/states.md` |
| a change in the procedure reaches another document, or a change elsewhere reaches the procedure | `references/relations.md` |
| you form a procedure and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the organization sets another form; leave out one nobody has a question for.
Where only a part is asked for, such as how suppliers are chosen, form that part alone.

| Part | Holds |
|---|---|
| Title, with a line below it | for whom and for which suppliers it holds, since when, and by whose decision; where the suppliers and whom to call are listed |
| Groups, a single table | for each group what stops when such a supplier fails, who belongs to it, and how closely it is watched |
| When one fails | the steps in their order. Where something stops, for whoever is there at that moment: what to do first, whom to call with what at hand, when the next step follows. Where a supplier misses what was agreed: who tells it, by when it has to answer, who is called in next |
| Taking one on | who decides, what is compared, what the contract must give |
| Regular work, a single table | a row for each check and a row for what a supplier announces: the day or the interval, who, what |
| Leaving one | the steps in the order in which they are safe |

- A duty that comes back stands in the table of regular work alone, and a step of a failure in the steps alone.
- Where a part needs a limit another part holds, name the part, not the limit.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the tasks of `acquisition`; the rules below add what it takes to write the procedure well.

- You should write down how the organization deals with its suppliers now, and change only what has failed or is missing.
- Where something went wrong, settle whether a rule was wrong, was missing or was not kept, and tell the user which; change no rule because it was not kept.
- Group by what stops, not by what is paid: a cheap supplier may stop everything.
- Trace what a stand-in relies on: one that itself hangs on the supplier it stands in for is none.
- Have whoever is there when it fails take the first steps, without waiting for the one responsible, with what they need for it at hand.
- You should name for each supplier much hangs on a second person who knows how to reach it and can get into what is used with it, such as an account.
- Hold each rule against the contract in force: write none that asks more of the supplier than it gives, and none by which a day the contract sets is missed, such as for giving notice.
- Where a decision and the contract differ, tell the user, with what the next contract has to add.
- Where the supplier has not agreed to a duty yet, give the step by which it does.
- Put next to nothing on a supplier nothing hangs on, and set no check nobody has the time for.
- Give as existing only what exists, such as a second person or an agreed time; what is still missing is a task with a person and a day.

Where you change a procedure not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a procedure in force by the transition Revise of `references/states.md`.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what whoever works by it cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each supplier at hand falls into a group, and that each person named exists and knows of it.
4. See for each supplier much hangs on that the steps for leaving it could be carried out today.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
