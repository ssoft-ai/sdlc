---
name: analysis-report
description: Forms and keeps the analysis report - the answer to a technical question with the data, the method and the assumptions it rests on -, such as a feasibility study, a load or performance study, a comparison of options by measurement, a spike or trial write-up, a market analysis report or the analysis of a data set for an AI model, what it holds, its states, how it is checked, and an example. Use when the results of a study, a benchmark, a simulation, a prototype or an investigation are written up, corrected or used for another decision; when it is asked what such a report must hold or whether its conclusions can be relied on. Not for the choice made on the results, the experiments and trials by which an AI model is built or chosen, a test that a requirement is met, the cause of a reported problem kept in its report, or a product idea to be justified.
metadata:
  sdlc-refines: system-analysis
  sdlc-level: work-product
---

# Analysis report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `system-analysis` for its work product, the analysis report - "the report" below: the answer to a technical question, with what it rests on; also called a study, or after what it analyses, such as a market or the data of an AI model.

## Purpose

It takes the form the project keeps such results in, such as a page or a comment on the issue that asked the question.
By it whoever decides can rely on an answer they did not work out, and others can repeat it or see whether it serves their own question.
It serves the outcomes assumptions agreed and results provided.

## Before the work

1. Where the rules of `system-analysis` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues, drops or replaces a report, uses one for another question, or corrects one already issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and line | the question; by whom, on which day, for whom |
| Answer, a few lines | the answer, with its figure and how sure it is; any recommendation |
| The question, a few lines | which decision hangs on it, and whose; the limits or criteria, and where named, how exact the answer has to be |
| How it was found | what was looked at, in which version and place, and what not; the method and the data, so that another can repeat it; where scripts and raw data lie |
| Results, a table | for each option or value tried: what came out, with its unit; around it the spread and what speaks against the answer |
| When it no longer holds, a table | for each assumption or condition that may change: what becomes of the answer |

- For a small question a few sentences are enough: the answer, what it rests on, when it no longer holds.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `system-analysis`; the rules below add what it takes to write the report well.

- Write down the question and the criteria before the results are known, and mark a criterion set later as such.
- Say of each figure whether it was measured, calculated, estimated, and by whom, or taken from somebody else, such as the maker of an option.
- Repeat a measurement that varies, give its spread, and call a difference no larger than the spread not shown.
- Give a figure no more exactly than it is known, and an estimate as a range.
- Compare options under the same conditions, and with what is there today.
- Name each result that speaks against the answer, and each run left out, with the reason.
- Name a cause only where it was tried; otherwise say what came together with what.
- Claim nothing beyond the range that was tried.
- Where a time is judged, say what the slowest wait, as a mean hides them.
- Give "it does not work" as an answer too, with the conditions tried.
- Where the data do not answer the question, say so, and what would answer it.
- Where an earlier analysis gave another answer, name it, with the reason, or that this is not known.
- Keep what was found apart from what you recommend.
- Say to which assumptions those who asked have agreed, and to which not yet.
- Keep scripts and raw data where the report can name them, without data of persons the analysis does not need.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a report already issued by the transition Correct of `references/states.md`, and replace one that no longer holds by Supersede.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the answer names the result it rests on.
2. Take out what whoever decides by it or repeats it cannot use: a person who has no part in it, a step of the work that changes no result, a story of the past beyond the few words a rule needs as its reason.
3. See that the answer is one to the question asked, as exact as was asked, and that whoever reads it alone decides as after reading it all.
4. Hold each figure against the raw data, and work each calculated one out again.
5. See that each conclusion follows from a result, that no part contradicts another, and that somebody else could repeat the analysis from the report and what it names.
6. See that what is recommended can be carried out.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
