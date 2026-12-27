---
name: stakeholder-requirements
description: Forms and keeps stakeholder requirements - what the users and others with an interest in a system ask of it, agreed with them -, such as a user story, a feature described with its acceptance criteria, a list of business or user requirements or the requirements part of a contract, what they hold, their states, how they are checked, and an example. Use when what users want is written down, split, agreed, changed or declined; when a story is unclear or cannot be tested. Not for what the software does to meet them in detail, for a report of a fault or a request to change software in use, or for whether something should be built at all.
metadata:
  sdlc-refines: stakeholder-needs-and-requirements-definition
  sdlc-level: work-product
---

# Stakeholder requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `stakeholder-needs-and-requirements-definition` for its work product, the stakeholder requirements - "the requirements" below: what the system is to provide for the needs of its stakeholders, in their words.

## Purpose

They take the form the project keeps them in, such as an issue for each, a table or a document.
Those who ask see in them whether they were understood, whoever builds what it is for and where it ends, whoever plans what comes first, and whoever accepts the result by what to tell.
They serve the outcomes constraints identified, needs defined, requirements defined, agreement achieved and traceability established.

## Before the work

1. Where the rules of `stakeholder-needs-and-requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the traces to what follows from them, or you review requirements | `references/elements.md` |
| the work itself has requirements agreed, declined, reopened or retired, or changes some already agreed | `references/states.md` |
| a change in the requirements reaches another document, or a change elsewhere reaches the requirements | `references/relations.md` |
| you form requirements and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.
A story has the same parts without a table.

| Part | Holds |
|---|---|
| Title, with a line | the system or the change; for a set its version; who agreed, when, once they have, and which are still open |
| What for, a few lines | who they are for, what goes wrong for them today; for a set, by which of the requirements one sees whether it serves, where they said |
| Requirements, a table or a heading each, the most needed first | for each: its identifier; what somebody can do or count on; what for and who asks, where the lines above do not say it; by what they will tell that it is met |
| Fixed from outside | each limit on the solution, with its source |
| Not included | what somebody could expect all the same: where it goes, or why it was declined and by whom |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the requirements by the tasks of `stakeholder-needs-and-requirements-definition`; the rules below add what it takes to write the requirements well.

- You should use the words of the stakeholders, and explain one that others would not understand.
- Where they name a solution, write the need behind it, and ask what goes wrong today where that is open; a solution stands only under what is fixed from outside.
- Say what for by what somebody gains or no longer loses, not by the wish in other words.
- Name the people who have the need, such as the receptionist at night, not "the user".
- Look for those nobody has asked, such as whoever runs, fills or supports the system or is reached by it without using it, and name them to the user.
- Hold in each requirement what is accepted as a whole, and split what could be accepted in parts.
- You should split so that each part is of use to somebody by itself, not by the parts of the program.
- Give as a criterion what the stakeholder sees when they try it, with real values where words leave room; add the case at the edge and the refusal that matter.
- Where a criterion says "easy" or "fast", ask for a trial in its place: who, how many, within what.
- Leave out as a criterion what holds for all work of the project, such as tests that pass.
- Have the stakeholders put the requirements in order by what is lost without each; do not let all be the highest.
- Where two of them want what does not go together, show both what each would lose, and write the decision with who took it at the requirement it changes.
- Record what is unclear as a question to the stakeholder, not as a requirement, and mark what you have inferred until they confirm it.

Where you change requirements not yet agreed:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change agreed ones by the transition Change of `references/states.md`; keep the identifier, and never give that of one taken out to another.

Where you judge requirements made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the lines above the requirements may name one by its identifier.
2. Take out what those who ask or build cannot use: a person who has no part in it, a detail of the solution nobody outside has fixed, a story of the past beyond the few words a rule needs as its reason.
3. See that the need is met when every criterion is.
4. See that somebody who has not written a criterion can try it, and that two would come to the same verdict.
5. See that another solution could meet each requirement, unless a limit from outside names it.
6. Play the scenarios of the operational concept through, or a usual day where there is none: each use has its requirement.
7. See that no requirement asks for the same as another, or for the opposite.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the requirements; what the user has to know of that goes into the reply.
