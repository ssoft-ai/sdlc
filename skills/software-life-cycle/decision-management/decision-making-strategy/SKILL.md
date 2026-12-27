---
name: decision-making-strategy
description: Forms and keeps the decision making strategy, or decision management strategy - which questions of a project need a decision, which kinds there are, who takes each and who is heard before, what comes first, how thoroughly the options are weighed, and how a decision is recorded and reopened -, such as a page on how a team decides, a rule on when an ADR is written, or the lines that tell a developer or an agent what to decide alone and what to ask, what it holds, its states, how it is checked, and an example. Use when it is settled or changed how a project decides; when it is asked who may decide on a library, a design, a date or money, or whether something has to be asked at all; when decisions lie around, are taken twice or by the wrong person, or nobody knows why. Not for preparing, taking or recording a certain decision, for what a role answers for as a whole, for the stages work passes, for the approval of a change or a release, nor for how risks are graded and accepted.
metadata:
  sdlc-refines: decision-management
  sdlc-level: work-product
---

# Decision making strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `decision-management` for its work product, the decision making strategy - "the strategy" below: which questions of a project need a decision, whose, and how it comes about.

## Purpose

It takes the form the project keeps its rules in, such as a page or lines in the instructions to an agent.
Whoever meets a question sees whether to settle it alone, whom to ask, what to bring and what to do meanwhile; whoever decides, how thoroughly to weigh it.
It serves the outcome decisions identified.

## Before the work

1. Where the rules of `decision-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a strategy | `references/elements.md` |
| the work itself puts a strategy in force, drops, replaces or ends one, or changes one in force, such as by filling a gap | `references/states.md` |
| a change in the strategy reaches another document, or a change elsewhere reaches the strategy | `references/relations.md` |
| you form a strategy and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | for which work; since when it is in force and by whose decision, or that it is proposed and who decides on it; in a sentence, what one settles alone |
| Kinds, a table | for each, heaviest first: how one knows it, with an example; who decides; how it is weighed; where settled, who stands in, who is heard before, who told after, by when an answer, where it is written |
| Until the answer, a few lines | how a question is brought; which comes first; what goes on meanwhile; what happens where no answer comes or two disagree |
| Afterwards, a few lines | when a decision is opened again; where settled, when one looks whether it works |
| Settled elsewhere, a line | where releases, risks and money are decided, where a rule says so |

- For a small project or an agent, a few lines on what one decides alone and what one asks suffice; asked who decides something, a sentence with its kind is enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the strategy by the workflow of `decision-management`; the rules below add what it takes to write the strategy well.

- Begin with the decisions of the last months, where there are some: who took each, how long it took, which were taken twice; run the draft on them.
- Tell the kinds apart by the harm of a mistake and the effort of undoing it, not by subject or size, and keep them few.
- Give each kind to whoever knows the matter and bears what follows, no higher: a person, or a body with a rule for its answer, not "the team".
- Say of those heard whether they advise or can stop it; where they can, say who ends the matter.
- Take who may decide from those who can give that right, and ask them what nobody has settled, your own rights as an agent included.
- For an agent, name what always needs a person, such as deleting data, spending money or publishing, and have it ask with its advice, so that a yes is enough.
- Say what follows a time limit missed: whoever stands in decides, or, where it is easily undone, whoever asked goes ahead; elsewhere silence is no yes.
- Ask for options and a record only where somebody will need them later.
- Where options are weighed by points, have the weights set before the values are known.
- Say what becomes of a decision taken by the wrong person: whoever should have taken it confirms it or has it undone.
- Have a decision opened again by something new, not by another taste.

Where you change a strategy not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Fill a gap in a strategy in force by the transition Fill a gap of `references/states.md`, and make any other change by Revise.

Where you judge a strategy made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a kind may name its limit.
2. Take out what those who ask or decide by it cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Take questions somebody new will have: each fits a single kind, or the text says which counts, and leads to somebody.
4. Follow a question nobody answers and one two disagree on: both come to an end.
5. Hold it against the other rules on who decides, and, once in force, against the last records; name each difference to the user.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the strategy; what the user has to know of that goes into the reply.
