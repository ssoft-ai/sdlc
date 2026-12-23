---
name: user-notification
description: Forms and sends the user notification - what users are told of a change, an interruption, a move or an end of what they use, when, by which way, and what they have to do -, such as a maintenance notice, a deprecation notice, a mail on a migration or on the end of a version, what it holds, its states, how it is checked, and an example. Use when users, customers or other teams are to be told that something will be or was changed, or will be interrupted, moved, withdrawn or shut down; when such a message is written, corrected or called off; when it was missed or misunderstood. Not for the list of what a release changes, a message on an outage, nor for advertising.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# User notification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the user notification - "the notification" below: a message that lets those who use a product prepare for a change that reaches them.

## Purpose

It takes the form its readers will notice, such as a mail, a banner in the product or a line in a channel; the notices of a migration and of a retirement are notifications too.
Users, operators and others the change reaches know by it in time whether it concerns them and what they have to do.
It serves the outcome needs reported.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a notification | `references/elements.md` |
| the work itself sends, corrects, withdraws or drops a notification, or changes one already sent | `references/states.md` |
| a change in the notification reaches another document, or a change elsewhere reaches the notification | `references/relations.md` |
| you form a notification and the project sets no form of its own | `references/example.md` |

## Form

Use these parts in this order, without headings where the message is short, unless the project sets another form.

| Part | Holds |
|---|---|
| Subject or first words | what changes, is interrupted or ends, by the name the reader knows, and when; that the reader has to act, where they have to |
| Next, a few lines | what the reader will notice and what stays; where hours matter, the hours with the time zone; where it reaches others too, how readers tell whether it concerns them |
| What to do | each act, by when and how, and what happens without it; where readers would wonder, that they have nothing to do |
| What becomes of the rest | where something goes away: what comes instead, or that nothing does, how long the old one is supported; where data is touched: what becomes of it, how they get a copy |
| Last line | where to ask; when word comes again, where it does |

- For a short interruption, two or three sentences hold all this.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the notification by the tasks of `maintenance`; the rules below add what it takes to write the notification well.

- Tell only of what is decided, or say plainly that it is not, and when it will be known, where that is settled.
- Where some readers have to act and others do not, you should send each group its own message.
- Where something is taken away or stops, say so in the first words, before any news, thanks or regret.
- Write what the reader sees and does, not what is done inside.
- Write a last day so that it is plain whether it counts, such as "works through 30 June, not from 1 July on".
- Where the day leaves the slowest reader too little time to act, or less than the agreement promises, tell the user before anything is sent.
- For an interruption, give the whole time in which it may happen, not the one hoped for.
- Where data is deleted, give the last day to fetch it apart from the day the service ends.
- Give a reason where readers would ask for it and the sender has given it for them; leave out one you know from elsewhere, such as an internal plan, and tell the user.
- Ask for no password or key, and send the reader to a place they already know.
- You should use a way that reaches those who do not follow the project; where programs use the product, you should have its answers show the end too.
- You should remind those who have not acted, and only them, shortly before the day; where many have not, ask one of them why before you send the same again.
- You should keep to one matter, put small changes together, and tell when it is done where readers wait for it.

Where you change a notification not yet sent:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where one already sent is wrong or its day moves, go by the transition Correct of `references/states.md`, and by Withdraw where nothing will come of it: tell everyone the first one reached, by the same way, and begin with what is different now.

Where you judge a notification made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the first words may name the day by which to act.
2. Take out what its readers cannot use: a person who has no part in it, an amount that is not theirs to pay or keep to, a story of the past beyond the few words a rule needs as its reason.
3. Read the first words alone: they tell whether to read on.
4. Go through each act with the message alone: it can be done by its day.
5. Hold the days and the versions against the plan and the product release information.
6. See that everyone the change reaches is among those it goes to, and that it holds nothing meant for the project alone.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the notification; what the user has to know of that goes into the reply.
