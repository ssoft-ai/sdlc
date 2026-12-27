---
name: risk-management-plan
description: Forms and keeps the risk management plan - how a project finds, grades, decides on and follows its risks, which risks it may live with and who decides -, such as a page on risks in the rules of a project or a plan for a customer, what it holds, its states, how it is checked, and an example. Use when a project is to say how it handles risks; when the scale, the acceptable level, the categories or the duties for risks are set or changed; when it is asked who may accept a risk. Not for a single risk or the register itself.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Risk management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the risk management plan - "the plan" below: the rules by which a project handles its risks.

## Purpose

It takes the form the project keeps its rules in, such as a page or a section of the project plan.
By it whoever finds a risk knows where to put it and whether the work may go on, and those who decide are asked only about the risks nobody else may take.
It serves every outcome of `risk-management`.

## Before the work

1. Where the rules of `risk-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops, replaces or ends one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the work it covers, and whose risks others handle; its state, or since when it holds and by whose decision |
| Grades, a table | for each grade of likelihood and of harm, by what one recognizes it |
| What follows, a table | for each combination what is done, such as live with it, watch it or act; below it what each of these asks for |
| Who decides | on what is done; on living with a risk that asks for more, on what conditions; who stands in; who may use a reserve, where there is one |
| Finding and following, a table | for each occasion, such as a planning day, a late action or a risk come true: what is done, by whom; where risks are recorded |

- For a small project half a page is enough; where only a part is asked for, such as the acceptable level, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `risk-management`; the rules below add what it takes to write the plan well.

- You should take the grades and the limits from what has gone wrong before and what it cost; mark those nobody has decided on as proposed.
- Tell the grades of harm by what would be lost, such as data or a promised day, and those of likelihood within a time, such as a year, not by words such as "serious".
- You should use as few grades as there are things to do.
- Work out no number from the grades, such as likelihood times harm, unless bound to: it makes a rare ruin look like a frequent nuisance.
- For a harm that could not be made good, ask for something at every likelihood, such as a tried plan for that day.
- Have a risk graded as it stands today, not after what is planned, and the higher grade hold where two people differ.
- Where somebody could be hurt, grade that apart from money and days.
- Where the project pursues opportunities too, say which are worth it, and who decides.
- Try the grades on risks the project has; where nearly all fall into the same field or a result surprises, correct them.
- Leave living with a risk above the limit to somebody who answers for the harm, not to whoever would have to prevent it, and have it end on a day or an event.
- Tie each look to what takes place anyway, such as the weekly planning, and write down nothing that nobody will do.
- Where not everybody may read a risk, such as a vulnerability, say where it goes instead.
- Where a supplier or another team bears a part of the risks, settle what it tells whom, and when.
- Where the plan goes to the acquirer, settle which risks it hears of and by when, and tell the user what the plan promises beyond the agreement.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.
Where a limit or a grade moves, name to the user the risks of the register it concerns.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the table of what follows names the grades.
2. Take out what whoever finds a risk or decides on one cannot use: a person who has no part in it, a method of rating nobody uses, a story of the past beyond the few words a rule needs as its reason.
3. Grade some risks of the register, or made-up ones, by the text alone: two people come to the same field, and know what to do next.
4. See that no field is empty, that a higher grade never asks for less, and that somebody can decide on each risk above the limit when it cannot wait.
5. Hold the plan against the rules of the organization, the agreement, the plans it touches, and how the risks in the register are graded and decided.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
