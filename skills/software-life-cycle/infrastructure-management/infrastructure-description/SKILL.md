---
name: infrastructure-description
description: Forms and keeps the infrastructure description - which environments, servers, pipelines, tools, services and devices a project works with, what each is for and where it ends, how they work together and with the product, how each is configured, set up and used -, the design of a planned one, the instructions for using a tool or an environment and the data sheet of a device included, what it holds, its states, how it is checked, and an example. Use when it is asked how our build, test or development environment is put together, which tool does what or what stops when it fails; when someone new has to get going with it; when a page on the pipeline or the tools is written, drawn or out of date; when an element is added, changed or withdrawn; when a new tool is to fit in; when a device needs a data sheet. Not for what a product consists of, for running the customers' service, for building a product from its source, for what the infrastructure has to be able to do, nor for a list of what is owned.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure description - "the description" below: what the project works with, as it is or as it has been decided to be.

## Purpose

It takes the form the project defines, such as a page or a page for each element; a design, instructions and a data sheet are parts of it.
By it somebody works with the infrastructure, changes it or finds its fault without asking whoever built it.
It serves the outcomes elements specified, elements implemented and infrastructure maintained.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself decides on, puts in place, changes, withdraws or drops an element described, or a part no longer agrees with what is there | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what it covers; in place or only decided; who keeps it true; when last held against the things, or that nobody has |
| How it hangs together | the work it serves, where it ends; what passes between parts and product, which side begins |
| The parts, a table | what each does, where; what stops without it, and what to do meanwhile; who keeps it |
| What you want to do | for each task of a reader: access, steps, what one sees at the end |
| What does not show | where the settings are kept; what somebody would get wrong, with the reason |
| Planned | what is decided and not in place; from when, where settled |

- For a small project, the parts and the first steps of a newcomer are enough; where only a part is asked for, give that.
- Give the data sheet of a device as a table, by its row in `references/elements.md`.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `infrastructure-management`; the rules below add what it takes to write the description well.

- Describe what you have seen on the element or in its settings, and mark what you were only told.
- Point to the settings and to the documentation of a tool; copy from them only what readers work by.
- You should have a tool make what follows from the settings, such as a list of the jobs.
- Look for elements nobody named in the bills, the accesses and the settings of the pipeline, and for what the parts rest on unseen, such as a certificate, a licence or the account that pays.
- Order instructions by what somebody wants to do, from the point they start at, such as a new notebook.
- Put a danger before the step it concerns, and say of a command that reaches what others work with that it does.
- Follow the instructions, or have somebody who did not set the element up do so, and correct where they stop; name to the user those nobody has tried.
- Where a page is needed when an element has failed, see that it can be read without that element.
- Name where a password or a key is kept, but leave it out, as well as a known security hole.
- Name a team or a role beside a person who may be away.
- Change the description together with the element, not later.
- To a question on how something hangs together, answer from the description once you have seen that it is so.

Where you change the description:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Go by the transitions of `references/states.md` where an element is decided on, put in place, changed or withdrawn, or a part is in doubt.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name whom to ask.
2. Take out what whoever works with the infrastructure cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Hold each part in place against the element: version, address and keeper.
4. Take away each element in thought: a reader learns what stops, and what to do.
5. See that nothing leads to an element, a page or a person that is gone.
6. Hold what passes to the product against its architecture description.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
