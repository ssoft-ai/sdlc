---
name: measurement-report
description: Forms and keeps the measurement report - the values measured for a product, a service, a process or a project, how they were obtained, what they are compared with and what they say -, such as the figures of a month or a quarter, a page or a dashboard on test coverage, defects, build time, lead time or costs, a report on the performance of a process, a comparison with the figures of others, a data file of measurements or the answer to how much, how fast or how often, what it holds, its states, how it is checked, and an example. Use when measured values are recorded, evaluated, shown, reported, compared or corrected; when it is asked what the figures say or whether a value got better. Not for choosing what is measured, for how many bugs are open and which ones matter, for judging whether a change of the way of working has helped, for a study made to answer a technical question, for telling a customer how a service did, for the checks of an AI model in use, or for the state of a project against its plan.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Measurement report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the measurement report - "the report" below: values obtained by measuring, with what is needed to read them.

## Purpose

It takes the form its readers use, such as a page, a dashboard, a comment or the file a job writes to.
Whoever decides sees in it whether a value is good, whether it changed and how far it holds; whoever compares later finds how it was obtained.
It serves the outcomes data collected, data analysed and information provided.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues, withdraws, ends or drops a report, or changes one issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line | what was measured, over which period; the version or environment; by whom, on which day; draft, if it is one |
| Answer | first, to each question, a target missed included; who does or decides what by it, where settled |
| Values, a table for each question | each with its unit and how many cases it rests on; the target and earlier values, where there are; below it what moved it, and whether that is shown or supposed |
| How far they hold | what is missing or not counted, and what that does to the values; how and with what they were obtained, or where that stands; where the data lie |

- The answer to a question takes a few lines: the answer, the values, how they were obtained, what they do not show.
- A file or a store takes a head with each measure, its unit, its tool and what is left out, then the values.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `measurement`; the rules below add what it takes to write the report well.

- Settle the period, the object and what is left out before you see the values, and say so where one was changed later.
- Give a share with the number it is a share of, and with few cases the counts alone.
- Where a mean would hide the spread, give what half of the cases and the worst reach.
- Do not average shares, medians or percentiles of parts; work them out anew from the cases.
- Set a value beside several earlier ones, so that the usual up and down shows, not beside the last alone.
- Where a total moves, look at its parts: a change in the mix moves it while no part has changed.
- Look for what the tool cannot count, such as requests that never arrived, or cases still open in a time to close.
- Mark a period not yet over, and where a value is missing, say so; put neither zero nor the last one there.
- Where the measure has changed, begin a new row, or work the earlier values out anew.
- Where people are judged by a value, look for what was given up for it; leave out who did what, unless the question needs it.
- Where a value nobody asked about has passed a limit, name it in the answer too.
- Take a value of others only with its source, and say where it is not known how they obtained it.
- You should show a long time as a line, with the target and what happened in between.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct one issued by the transition Correct of `references/states.md`; a page that takes in new values by itself needs none for them.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the answer may name the value it rests on.
2. Take out what whoever asked cannot use: a person who has no part in it, a figure that answers no question, a story of the past beyond the few words a rule needs as its reason.
3. Work out a value of each measure again from the data, as the measurement plan or the report defines it.
4. See that the parts give the whole, that no periods overlap, and that each unit is right.
5. See that each question has its answer, or a word on why the values give none, and that each statement follows from them.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
