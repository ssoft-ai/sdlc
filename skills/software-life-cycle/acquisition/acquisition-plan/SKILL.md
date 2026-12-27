---
name: acquisition-plan
description: Forms and keeps the acquisition plan - what a project obtains from others, why that way, from whom, by when, for how much and how it is accepted -, such as a make-or-buy paper for a need already decided on, a procurement or sourcing plan or a few lines on a tool to be bought, what it holds, its states, how it is checked, and an example. Use when it is planned to buy, order or have something built; when it is laid down how a supplier will be chosen, watched and paid; when it is worked out what an order costs and how it is paid. Not for the request sent to suppliers, for the agreement with one, for the comparison of libraries for a small need, or for the plan of the project as a whole.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acquisition plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acquisition plan - "the plan" below: how the project obtains something from others, from the need to the end of the agreement.

## Purpose

It takes the form the project keeps such plans in, such as a page, an issue or a part of the project plan; the acquisition strategy and the supplier selection criteria are parts of it.
Whoever gives the money decides by it, whoever carries it out sees what comes when, and whoever will run the thing what they take over.
It serves the outcome request prepared.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops, completes or stops it, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and opening | what is to be obtained; state and day of the plan, who decides; while the way is still to be decided on, the one proposed, what it costs at first and each year after, and which of that money nobody has granted; who needs it for what, what happens without it; its requirements, or where they stand |
| Ways, a table | where open: each way, such as buying or making, its cost over the same time, what speaks for and against; below, what tipped it |
| Choice of the supplier | who is asked, or where one looks; what an offer must meet; what else counts, with its weight and how it is tried; how it is paid |
| Steps, a table | when, what, who, to the end of the agreement; how the result is judged |
| Money, a table | each sum of the way chosen, with its source; once granted, by whom |
| Afterwards, and what can go wrong | who runs it; how the project gets out; each danger with its answer |

- For something small, a few lines are enough; asked for a part, give that part.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `acquisition`; the rules below add what it takes to write the plan well.

- Settle the requirements before you look at products, and word them so that more than one can meet them.
- You should fit the plan to the cost, the time it binds, and how hard it is to leave the supplier.
- Reckon a cost over the whole use, with introduction, conversion of data, training, the price after the first term and the way out.
- Count the work of the project itself, such as answering questions and accepting, and say who has that time.
- Say of each price where and when it was found, or whose estimate it is, and whether tax is in it.
- Set what an offer must meet, the weights and how each point is tried before the first offer is opened.
- You should have each supplier left in the choice show the hardest requirement with data like yours, not with their own; where something is built for you, have that part built first.
- Where a single supplier comes into question, say why, and what keeps the price in bounds.
- You should pay for what was accepted, not for days gone by, and keep a part until the end; take a fixed price only where the requirements are clear, else pay by effort up to a limit, in small steps.
- Settle before the signature how the project gets its data, its code and its accounts, and in which form: afterwards the supplier need not agree.
- Enter as steps what is easily forgotten, such as the approvals inside, the correction after a first look, and the last day to give notice where the agreement renews itself.
- Say what is done where no offer keeps to the limit.
- Ask the user whether the suppliers are told the limit: offers tend to settle just below one they know, and to miss one they do not.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the way chosen, its sums and what of them is not granted.
2. Take out what whoever decides or carries it out cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Cover the way chosen and read the table: somebody else comes to the same one.
4. Reckon the sums anew.
5. See that each step has the time it takes, that of the supplier included, and that each requirement can be judged as named.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
