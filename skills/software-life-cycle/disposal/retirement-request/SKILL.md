---
name: retirement-request
description: Forms and keeps the retirement request - the request to take a product, a service, a version, a component, a device or a project out of use for good, with what it is, how long it has been there, why it should go, by when, who relies on it and who decides -, such as a proposal to switch off an old interface, to sunset a tool nobody maintains or to end a project, and the answer to it, what it holds, its states, how it is checked, and an example. Use when somebody wants something switched off, dropped or no longer supported and it is not decided yet; when it is asked whether something can go, or why it is still there; when such a request is judged, accepted, declined or put off, or an accepted one is taken back. Not for judging whether a project is still worth its cost, for how the retirement is carried out step by step, for telling the users of it, for the record of what was removed, for removing a function of a product that goes on, nor for taking back a faulty release.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Retirement request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the retirement request - "the request" below, with the decision on it.

## Purpose

It takes the form the project keeps such matters in, such as an issue, a page or a mail; what that place shows by itself is not written again.
Whoever decides sees by it what is lost and gained before anything is removed, those who rely on the thing whether they have to move.
It serves the outcomes constraints provided and elements disposed.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as what the work costs, or you review a request | `references/elements.md` |
| the work itself submits, answers, withdraws or completes a request, or changes one already submitted | `references/states.md` |
| a change in the request reaches another document, or a change elsewhere reaches the request | `references/relations.md` |
| you form a request and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; for a small tool of a single team some lines are enough.

| Part | Holds |
|---|---|
| Title, with a line below it | what is to go, by which day; who asks, when; who decides, if known; by when, where something waits for it |
| What goes, what stays, briefly | the thing, its version, place and purpose; since when it is in use, until when promised, if it was; what stays, such as data, by which rule |
| Why, briefly | what it costs or endangers, with figures where known, and will if it stays |
| Who relies on it, a table | each user, system or agreement; how one knows; what they get instead; by when they can move, where they said so; below it what is not known |
| What speaks against it, briefly | each ground; each way short of it that was weighed, and why not |
| Decision, once taken | the answer, by whom, when, why; on what conditions; who does what next |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the request by the tasks of `disposal`; the rules below add what it takes to write the request well.

- Find out the use from what is recorded, such as a log, and say over which time.
- Take out of the count what is no use, such as the monitoring, and find out who is behind the rest.
- Weigh a user by what stops for them, not by how often they call.
- Take silence for no proof that nobody uses it: look for a use that comes seldom, such as at the end of a year.
- Where users stay unknown, propose how they are found once the request is accepted, such as by an announced hour without it.
- Switch off and remove nothing on a request that is not accepted.
- Propose the day by what those who rely on the thing need; where something takes its place, count from when that can do what they use.
- Where the day comes before the end of what was promised, say so, and have that decided too.
- Count as saved only what ends with the thing, not a server others need too.
- State what speaks against it as fully as what speaks for it.
- Where data in it are needed afterwards, say by whom, how long, and how read without it.
- For a project to be ended, say what becomes of its results, its people, its obligations and open work.
- You should leave the steps to the retirement plan.
- Where it is only asked whether something can go, say who relies on it and how you know, what speaks against it, and who decides.

Where you change a request not yet submitted:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Add to a submitted request by the transition Add of `references/states.md`, and change a decision by Reopen.

Where you judge a request made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name the day.
2. Take out what whoever decides or relies on the thing cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that one can tell exactly what goes and what stays.
4. See that whoever decides may do so, and can answer without asking further.
5. See that everybody the logs, the records and the agreements name as relying on it stands in it.
6. Hold the day against what was promised, and against the plans of what takes its place.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the request; what the user has to know of that goes into the reply.
