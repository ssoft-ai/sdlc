---
name: risk-record
description: Forms and keeps a risk record, an entry of a risk register - what can go wrong or well, how likely it is and what follows, the options, who decided what, the actions and what is watched -, such as an issue, a row of a table or a section on risks in a plan, what it holds, its states, how it is checked, and an example. Use when a risk is written down, assessed, put to someone for a decision, accepted, followed or closed; when a risk register, a risk list or a risk analysis is made, cleaned up or reported. Not for a problem that has already occurred, nor for the project's rules on risks.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Risk record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the risk record - "the record" below: what is recorded of a risk from its finding to its closing.

## Purpose

It takes the form the project keeps its risks in, such as an issue with a label, a row of a table or a page.
The records together are the risk register; a risk analysis, a request for a decision, the plan of a treatment and a risk status report are extracts of them.
Whoever decides sees what may happen and what it takes to prevent it, the owner what to watch and what to do then.
It serves the outcomes risks identified, risks analysed, responses selected, responses implemented and risk state measured.

## Before the work

1. Where the rules of `risk-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself raises a risk, asks for or enters a decision on one, or changes its state | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title | the product, the day, who keeps it; what the steps mean and which risk needs a decision, or where that stands |
| Register, a table, the gravest first | for each: number; cause, what may happen and what that does to a goal, in a sentence; likelihood and harm, or gain; state; owner; next look |
| Basis | what the estimate rests on; also each earlier one, with its day |
| Options, a table, until it is decided | for each, doing nothing included: what it changes, and by what one sees that; its cost, where somebody estimated it |
| Decision | who is asked for what, by when, with your recommendation; then who decided what, when, why |
| Actions, a table | what, who, by when, how far |
| Watched | the sign, the value that calls for action; what is done, by whom, if it happens |

- For a slight risk its row is enough; from Basis on, tell only what the row does not.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `risk-management`; the rules below add what it takes to write the record well.

- Name what may or may not come: a problem already there, a mere cause or "the project may be late" is no risk; ask what would make it late.
- Leave out what could be said of any project, such as that somebody falls ill, unless something here makes it worse.
- Look for the risk in the register before you enter it; you should enter what has the same cause and the same response once.
- Say what a step such as "high" means here, by what a user would notice, and mark a guess as one.
- Estimate the risk as it stands today, with what already works against it, and not as it will be after the actions.
- Unless the project asks for it, do not multiply steps into a figure: a rare ruin and a frequent trifle come out alike.
- Put up no option only to have it refused, and name what new risk an option brings.
- Take watching and "being careful" for no response: they change neither likelihood nor harm.
- Name a single owner who can do something about it, marked as proposed until they agree.
- Watch a sign that shows before the event, not the event, and set the look early enough to act.
- Write a request for a decision so that it can be answered without opening anything else.
- Accept no risk yourself and take no silence for an acceptance; enter who decided.
- In a register others can read, leave out what helps to do harm, such as the way into a vulnerability, and name where it stands.

Where you change the record:

- Put what is new where the old stood, but keep each earlier estimate with its day, each decision, and the record of a risk that is closed.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change its state only by the transitions of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a row may name the state its record explains.
2. Take out what whoever decides or the owner cannot use: a person who has no part in it, an amount they do not decide on, how the risk was found.
3. See that the estimate follows from what it is said to rest on.
4. See that each risk not closed has an owner and a next look, and that no day has passed without a word.
5. See that each risk above what the project accepts waits for a decision, is treated or was accepted by one.
6. See that each action changes the cause, the likelihood or the harm of its risk.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
