---
name: process-control-plan
description: Forms and keeps the process control plan - which processes are steered by their figures, what is charted, within which limits a value moves by chance only, what is done at a signal, and how a value is forecast from others -, such as control limits or a control chart for review time, build time, defect rate or delivery time, a baseline of how a process usually performs or a model that predicts defects or duration from past data, what it holds, its states, how it is checked, and an example. Use when a process is to be kept steady or under control by its figures; when it is asked whether a value is an outlier or ordinary, whether a way of working is stable or has changed, or what to expect from past data; when control limits are set, reset or passed; when processes are chosen for statistical control. Not for listing what a project measures, for the alarms of a running service, for reporting values, or for improving a process that is stable.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Process control plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the process control plan - "the plan" below.

## Purpose

It takes the form the project keeps such rules in, for a single process a page beside its chart.
By it those who carry the process out look for a cause only where there is one, and whoever plans sees what to expect.
It serves the outcomes measures defined, data collected and data analysed.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the processes weighed, or you review a plan | `references/elements.md` |
| the work itself sets, confirms or resets limits, enters a signal, or drops or ends a plan | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others for each process, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the process; draft, or limits on trial or in force since when, by whose decision, if any |
| Opening, briefly | what is ordinary; the goal the process moves, how one knows, if one does; a value wanted, if any, whose, and whether it is reached |
| What is charted, briefly | what a value stands for and leaves out; where the values lie; the kind of chart |
| Limits, a table | centre, lower, upper, the former ones too; from which values, and how; each value left out, with its cause |
| At a signal, briefly | the signs; who looks at each new value and when; who then finds the cause, by when; what is done; when the limits are worked out anew |
| Signals so far, a table | value, cause, what was done, values since |
| Forecast, where asked for | the model, its values; how far off on others |

- To a question give the value, the limits, from how many values, what follows.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `measurement`; the rules below add what it takes to write the plan well.

- You should begin with a process that comes often and moves a goal.
- Look at the values in order of time before you work out a limit.
- Chart apart what goes different ways, such as planned and urgent work: mixed, the limits grow too wide.
- Work the limits out from the change from each value to the next, for single values the centre and 2.66 times the mean change on both sides, not from the spread of all, which a shift widens.
- Never take a limit from the value wanted; where a steady process misses that value, have the process changed.
- Chart a rare event by the time from one to the next, not by a count that is mostly none.
- Call limits from few values on trial; you should have about twenty to rely on them.
- Leave a value and the changes to and from it out only where its cause is known, and is removed or lies outside the process, such as a holiday.
- Reset limits only where the process has changed, not because they raise signals, nor with each new value: a slow drift would carry them along.
- You should keep to few signs, such as a value outside and eight running on a side of the centre: each more raises false alarms.
- Explain, praise or blame no single value within the limits; look into a good signal too.
- Chart the work, not persons.
- Try a model on values it was not made from before anybody relies on it, say for what it does not hold, and forecast a range.

Where you change anything but the limits:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change limits only by the transitions of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name them.
2. Take out what those who work by it cannot use: a person who has no part in it, a formula nobody works by, a story of the past beyond the few words a rule needs as its reason.
3. Work the limits and the model out again from the values named, and apply the signs to all of them: each signal has its cause or is marked unexplained.
4. See by a case known from the past that the chart would have shown it.
5. See that whoever looks at a signal knows of it and has the time.
6. See that no text takes a limit for what is wanted, and that the measure is that of the measurement plan, where it has one.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
