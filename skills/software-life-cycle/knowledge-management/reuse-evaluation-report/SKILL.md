---
name: reuse-evaluation-report
description: Forms and keeps the reuse evaluation report - what the reuse of shared libraries, components, templates and other parts across products has brought and cost, how far its goals are reached and what comes next - and the asset use data it rests on, that is which product uses which shared part in which version and since when, what it holds, its states, how it is checked, and an example. Use when a reuse or inner source program or a shared library is reviewed; when it is asked whether sharing pays off, which parts nobody uses, what is lacking or where more could be shared; when the use of a shared part is recorded or counted. Not for judging a part for a single product, for whether an improvement of the way of working has helped, nor for the audience figures of a product.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Reuse evaluation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the reuse evaluation report - "the report" below: where the reuse of assets stands, what it has brought and what should follow.

## Purpose

It takes the form the organization keeps its reports in, such as a page beside the reuse plan or an answer in an issue.
The asset use data, a record of each use, are its part that is kept all the time, such as by a tool that reads the products.
Those who pay for the reuse decide by it whether to go on, to change it or to end it; those who keep the assets see which of them serve.
It serves the outcomes knowledge developed, knowledge available and use analysed.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself records a use, issues or answers a report, drops one not yet issued, or changes one already issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the organization sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is judged, over which time; by whom, for whom, on which day |
| Opening, a few lines | whether the reuse does what it is for; what is to be decided, by when |
| Goals, a table | each goal, what was found, whether it is reached |
| Use, a table | each asset, with what it is: the products that use it, since when, in which version; how it goes, as users say |
| Cost and gain, a table | each asset: what was spent and what was saved, by whose estimate, against what; the sums |
| Proposed, a table | what goes on, changes, is added or ends; why; where estimated, what it will cost and save, and by whom |
| What this rests on, a few lines | where the figures come from, and what is not known |

- In the answer to a question, such as who uses a library, give only that and where it comes from.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `knowledge-management`; the rules below add what it takes to write the report well.

- Take the use from what the products name, such as their lock files, before you ask people; a download, a copy or a visit is no use.
- Look for copies of an asset changed in a product: they show what it lacks.
- Name the assets nobody uses and the products that stay with an old version, and ask why: a correction does not reach these.
- Estimate what was saved with those who would have done the work, against what they would have done otherwise: often they would have taken a ready part, not written one.
- Count as cost also the making fit for others, the moving of products and the answers to questions.
- Keep what was spent once apart from what comes again each year, and rest the advice on what is still to be spent and gained.
- Name a gain that cannot be counted, such as a fault that no longer comes, beside the sums, and make up no figure for it.
- Propose to share only what changes for the same reason in each product, not what merely looks alike.
- Where an asset or the whole reuse may end, name the products that rest on it, and what they have to do then.
- Judge the assets and the way of sharing them, not the teams.
- Where no goal was set, say so in the opening, and judge by what the assets were made for; where one no longer suits the organization, propose another.
- You should use the measures of the report before.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a report already issued by the transition Correct of `references/states.md`, and enter what was decided by Answer.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the sums.
2. Take out what those who steer the reuse or keep an asset cannot use: a person who has no part in it, a figure that neither changes the decision nor belongs to a sum, a story of the past beyond the few words a rule needs as its reason.
3. See that each goal of the reuse plan has a result, a missed one included.
4. Compare the use given with what some of the products really contain.
5. Add up the cost and the gain again.
6. See that each proposal follows from something the report has found.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
