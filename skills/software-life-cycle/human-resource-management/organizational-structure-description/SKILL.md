---
name: organizational-structure-description
description: Forms and keeps the organizational structure description - which units, teams and roles an organization or a project has, who leads whom, what each role answers for and may decide, and how they work together -, such as an organization chart, a who does what page, a responsibility matrix, a team charter, a governance page or a list of maintainers with their areas, what it holds, its states, how it is checked, and an example. Use when a team or a role is set up, split, merged or given up, or a role gets another holder; when it is asked who decides, who answers for a part, whom to turn to or who stands in; when duties overlap or nobody has one. Not for the steps of a process, for which people are still missing, for the data of a single person, for access rights, nor for the structure of the software.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Organizational structure description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the organizational structure description - "the description" below: how the people of an organization or a project are put together, and which role answers for what.

## Purpose

It takes the form the project keeps such things in, such as a handbook page or a section of the rules for contributors.
By it anybody finds the one who decides or helps without asking around, and everybody knows what is theirs.
It serves the outcomes people provided and workforce sustained.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself puts a description in force, changes a holder, a role, a unit or who may decide what, or ends or drops a description | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | whose structure; its state, and since when; who decides on it; who keeps it |
| Teams, a table | for each: what it is there for; who leads it, and whom they report to; who is in it |
| Roles, a table | for each: who holds it, or acts until somebody does; what it answers for; what it may decide without asking; who stands in for what, where settled |
| Between roles, a table | for a question settled among several: who decides, who is asked before, who is told; below it, what they do where they disagree |
| Working together | what the teams get from each other; where they talk; who speaks with whom outside |

- For a small project the roles are enough, with who decides where they disagree.
- Where only a part is asked for, such as the charter of a team, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `human-resource-management`; the rules below add what it takes to write the description well.

- Write down who decides today, by the last decisions and not by the titles; tell the user where this differs from what is meant.
- Describe the role first and enter its holder after.
- Enter each of several roles of a person by itself.
- Let a single role answer for each duty; where several do the work, name the one who answers.
- Where two claim a duty or nobody has it, put it before whoever leads, with a proposal; do not settle it by writing.
- Word what a role may do as an act with its limit, such as "spend up to 500 EUR", not as "responsible for quality" or "supports".
- Have only those asked before whose answer can change the decision.
- Name as stand-in only somebody who can do it today, and nobody who would then check themselves.
- Where the same person is not to do two things, such as to make and to approve, say so below the roles.
- You should cut teams so that each can finish its work without waiting for another.
- Where teams or roles are split, joined or given up, give each of their duties a new home.
- Where people take part in their own time, say how soon an area answers and what happens when its holder no longer does.
- Enter of a person the name, the role and how to reach them at work, and nothing of pay, grade, evaluation, home or absence.
- Where the public can read it, name a person only with their agreement.
- Refer to a roster or page that already says who does something.

Where you change a description not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one in force by the transitions Change a holder and Restructure of `references/states.md`.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a team may name whoever leads it.
2. Take out what those who look for somebody cannot use: a person who has no part in it, a reason nobody asks for, a story of the past beyond the few words a rule needs as its reason.
3. See that each product, service and duty leads to a single role, and each role to a holder or a mark that there is none.
4. See that each role may decide what it needs for what it answers for.
5. Take questions people really ask, such as who may approve a release or whom to call at night, one with the holder away: the description answers each.
6. Hold it against the last decisions, the plans that name duties and what repeats it, such as the approval rules of the repository.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
