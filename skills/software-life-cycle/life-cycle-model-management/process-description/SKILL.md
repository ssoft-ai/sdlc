---
name: process-description
description: Forms and keeps the description of a process - what a recurring kind of work is for, what it needs and gives, what is done in it and by whom -, such as the description of code review, of onboarding or of handling requests, a workflow page or a process of a quality system, what it holds, its states, how it is checked, and an example. Use when it is written down, changed or compared with practice how such work is done; when it is unclear where a process begins or ends, who takes part, or what it hands on. Not for the rules of a whole project, for the exact steps of an operation, or for the tasks of a certain piece of work.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Process description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the process description - "the description" below.

## Purpose

It takes the form the project keeps its rules in, such as a page, a diagram with a table or an entry in a process tool.
By it whoever takes part sees what is theirs to do now and what others wait for, whoever joins learns how it goes, and whoever is not content with it can tell what to change.
It serves the outcomes authority defined, processes maintained and improvements implemented.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself puts a description in force, drops, replaces or ends it, or changes one already in force | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; for a process of few people a page is enough.

| Part | Holds |
|---|---|
| Title, with a line below it | the process, as a noun; since when it is in force and by whose word, or that it is proposed; what it is for |
| What it reaches, a few lines | each result as something one can see is so |
| Where it begins and ends | what sets it off; what has to be there by then; how one tells that it is over |
| Steps, a table | for each step in its order: the role that does it; what is done; what is handed on, to whom; by when, where others wait |
| When it goes otherwise | what may be done another way in which case, and what never, where settled; what to do where somebody does not answer or two disagree |

- Say above the steps who has which role, where it is not plain.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `life-cycle-model-management`; the rules below add what it takes to write the description well.

- Find out how the work goes in fact, from its last cases and from those who do it, before you ask how it should go.
- Where it is to go another way than now, say which of the two you describe; mark as proposed a rule that neither the work shows nor anybody has decided.
- You should settle the results before the steps.
- Word a result as what is so, such as "somebody else has understood the change", not as "review done".
- List no steps in the purpose.
- You should set the bounds where a result is handed to somebody who needs it.
- Tell the ordinary case through to its end first, and the others after it.
- Give each step a single role that answers for it, also where several do it.
- Say in which state a thing is handed on, and how the next one learns that it is there.
- Say for each check what happens where the answer is no, and to which step it goes back.
- Where nobody has settled a time, take it from the last cases, not from a wish.
- Leave exact steps, such as the handling of a tool, to a procedure, and name it.
- Prescribe a way only where another would miss the result, and an order only where it matters, with the reason.
- You should draw a process that branches or passes between many hands.
- Where only a part is asked for, such as who takes part, give what that part needs.

Where you change a description not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a description in force by the transition Revise of `references/states.md`: the new version stays a proposal, and the old one holds, until whoever sets the rules has decided.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what those who take part in the process cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Follow a recent case through it, and one that went wrong, with those who took part: each step, hand-over and time is as it says.
4. See that the results together are enough for the purpose, that the steps reach each of them, and that each step serves one.
5. See that whatever a step needs comes in at the beginning or from a step before it, and that whatever comes out has somebody who needs it.
6. Hold it against the descriptions of the processes beside it: what is passed on has the same name and state in both.
7. Name to the user each other page that still tells the former way.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
