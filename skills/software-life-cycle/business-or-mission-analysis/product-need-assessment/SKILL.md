---
name: product-need-assessment
description: Forms and keeps the product need assessment - the record of a problem or an opportunity, the kinds of solution weighed for it and the one recommended -, such as a product brief, a business case, a feature proposal or an issue that asks whether something should be built, what it holds, its states, how it is checked, and an example. Use when a case for or against building, buying or changing a product is written, presented, decided on or reopened; when it is asked what a proposal has to say. Not for how a decided change is built, for its requirements, or for the choice between designs.
metadata:
  sdlc-refines: business-or-mission-analysis
  sdlc-level: work-product
---

# Product need assessment

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `business-or-mission-analysis` for its work product, the product need assessment - "the assessment" below: what is wrong or could be gained, what could be done about it, and what is recommended.

## Purpose

It takes the form the project brings such questions to those who decide in, such as an issue, a page or a report.
Those who decide say yes or no by it before work goes into a solution; whoever asks later learns why the product has a function, or why it has not.
It serves every outcome of `business-or-mission-analysis`.

## Before the work

1. Where the rules of `business-or-mission-analysis` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review an assessment | `references/elements.md` |
| the work itself presents, returns, decides, drops or reopens an assessment, or changes one already decided | `references/states.md` |
| a change in the assessment reaches another document, or a change elsewhere reaches the assessment | `references/relations.md` |
| you form an assessment and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the problem, not a solution; day, state; who decides, where named; once decided, what and why |
| Opening | what is recommended, and what tipped it; what is asked of whoever decides |
| The problem | who has it, what they do today; where known, how often and what it costs them, with the source; the goal it bears on, and by what one sees it resolved |
| What could be done, a table | a row for each kind of solution, with leaving things as they are; a column for what tells them apart, such as what it resolves, its cost, a limit |
| What comes with it | for the one recommended: how people would work with it, who has to act for it, what is given up, what can go wrong and what is done then |

- Where a solution is decided already, give the problem, the solution and the decision, and weigh no others.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the assessment by the tasks of `business-or-mission-analysis`; the rules below add what it takes to write the assessment well.

- Where a solution is asked for, find out what those who ask could not do the last time, and write that as the problem.
- Rest the need on what people did, such as whom they called or what they paid for, not on their saying that they would use it.
- Say how many have the problem out of how many asked or counted: a few loud requests show no share.
- You should show the problem by a case of somebody who has it.
- Put the solution asked for into the table, and each solution in its best form, as those who want it would describe it.
- Count as the gain of a solution only the part of the loss it takes away, not the whole loss.
- Count the cost of each over the same time, with its introduction, the conversion of data, its upkeep and the work of the project itself; leave out what is spent already, since no choice brings it back.
- Give a guess as a range, and say whose it is; where nobody has estimated a cost, ask, and set none yourself.
- Name the assumption that would turn the recommendation if it were wrong, and, where it can be reckoned, from which value on.
- Where that can be found out cheaply, you should propose to try it first, with the result by which one goes on or stops.
- Tie the sign that the problem is resolved to what people do or lose, with the value of today where it is known, not to the solution being there.
- You should keep the assessment as short as the decision allows, and leave out how the solution is built.

Where you change an assessment not yet decided:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where whoever decides asks for another solution, weigh it by the columns the others have.
Where what a decided assessment rests on has changed, go by the transition Reopen of `references/states.md`.

Where you judge an assessment made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the figure that tipped it.
2. Take out what whoever decides cannot use: a person who has no part in it, an amount they do not decide on, a story of the past that does not show the problem.
3. See that the problem could be resolved in another way than the one recommended.
4. Cover the recommendation and read the table: somebody else comes to the same one, and it keeps every limit.
5. Hold each figure against its source, and reckon each sum anew.
6. See that whoever decides finds what they are asked, what it costs as far as somebody has estimated it, and what follows if they say no.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the assessment; what the user has to know of that goes into the reply.
