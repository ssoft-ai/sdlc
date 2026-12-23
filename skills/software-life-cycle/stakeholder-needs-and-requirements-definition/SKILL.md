---
name: stakeholder-needs-and-requirements-definition
description: Turns what users and other stakeholders need into agreed stakeholder requirements, traced to whose need each is. Use when requirements are gathered from users or customers; when a need, a wish or a complaint arrives - "users want ..." - and what is meant, its stakeholders, its priority or their agreement are to be settled; when a user story or its acceptance criteria are worked out; when needs conflict or are rejected; when it is described who uses a system, for what and in which situations.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Stakeholder needs and requirements definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the stakeholder needs and requirements definition process: the stakeholders of a system and their needs are identified, and the needs are turned into requirements the stakeholders agree to.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| stakeholder | a person or an organization with an interest in the system, such as a user, a maintainer, the acquirer, the product owner or a regulator |
| need | what a stakeholder lacks or wants to reach, whatever the solution |
| stakeholder requirement | what the system is to provide for a need, in the words of its stakeholder, such as in a user story, a request or a section of a specification |
| constraint | what limits the solution from outside, such as an agreement, a decision taken, a system it has to work with or a sum |
| operational concept | how the system is used in its surroundings, as its users and operators see it |

Take a requirement the user states, such as "the system must ...", as a need with the user as its source.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the way the project gathers and agrees requirements is set or changed, or the requirements of a whole system are gathered and the project has not recorded that way, or a tool or a service this needs is lacking, costs money or binds the project | `references/preparation.md` | Access; Stakeholders |
| it is to be described who uses the system, for what and in which situations, or this changes, such as for a new system, a new group of users or a new way of working with it | `references/concepts.md` | Elicitation; Requirement |
| a need bears on safety, security, privacy, health or the environment, or the system has to go on working when something fails | `references/critical-qualities.md` | Requirement |
| requirements conflict with each other or with a constraint, or cannot be met, or someone's interest is against the system | `references/conflicts.md` | Stakeholders; Analysis; Agreement |
| the requirements of a whole system or a release are defined or reviewed, a decision at a gate of the life cycle rests on them, or others are bound to them by an agreement | `references/whole-set.md` | Stakeholders; Priority; Analysis; Agreement; Traceability |
| how well the system has to serve is to be shown by a figure, such as a response time or the share of tasks done without help | `references/measures.md` | Elicitation; Analysis |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Stakeholders; Elicitation; Requirement; Agreement |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Understanding the need

Outcomes served: stakeholders identified, constraints identified, needs defined, enabling systems available.

You may leave out a step of this skill whose result the project already holds, or that the size of the need does not call for.

| Step | What the agent does |
|---|---|
| Access | Obtain access to the sources and the tools the work needs, such as the tracker or the place that holds the requirements |
| Stakeholders | Identify those with an interest in what the need concerns, at any stage of the life cycle, and record the interest of each |
| Proxies | Where the stakeholders cannot be reached, you should name who speaks for them, such as the product owner or support |
| Elicitation | Find out from the stakeholders what they need, want and expect, and what they take as given |
| Behind the wish | Where a stakeholder names a solution, name the need it serves, and ask for it where another need would change the work |
| Aids | You may find needs with an aid, such as a prototype, a model or an analysis of the functions |
| Other sources | You should look for needs also in earlier requests, in the knowledge of the domain and in the way the system is used |
| Unspoken needs | You should look for needs nobody names, such as on speed, ease of use or upkeep, by the quality characteristics of a product |
| Protection | Find out which protection of data and access the surroundings of the system require at least |
| Wider view | You should take into account what society expects, what the acquirer sets, and what users and staff are able to do |
| Interpretations | Where a need can be read in ways that differ in cost, dates or acceptance, ask its stakeholder which is meant, and record the answer |
| Constraints | Identify the constraints on the solution, each with its source |
| Wanted solution | Hold a solution a stakeholder insists on as a constraint |
| Need | Record each need with its source, the reason for it, how much it matters to the stakeholder, and what is assumed |
| Justification | Justify each need by a goal of the system |
| Priority | Set the priority of the need among those the project has recorded |

## Turning needs into requirements

Outcomes served: requirements defined, agreement achieved, enabling inputs defined, traceability established.

| Step | What the agent does |
|---|---|
| Requirement | Define for each need the requirements that meet it, consistent with the use of the system and the constraints |
| What, not how | State what the system is to provide, and leave open how, except for a constraint |
| Acceptance criteria | Define with each requirement by what one will tell that it is met |
| Inferred requirement | Mark a requirement no stakeholder has asked for as inferred, with what it is inferred from |
| Analysis | Look for requirements that conflict, are missing or incomplete, can be read in different ways or cannot be checked, and record what you find with its priority |
| Characteristics | You should check also that each requirement is necessary, feasible and affordable, and asks for no more than can be accepted as a whole |
| Agreement | Present the requirements to the stakeholders concerned, for their agreement that these express their needs, and record the answer |
| Already agreed | Take a requirement that says no more than its stakeholder asked for as agreed by that stakeholder |
| Not on their behalf | Do not declare the agreement of a stakeholder who has not given it, above all to an inferred requirement |
| Record | Record the requirements with their agreement where the project keeps them, in a form in which they can be found, changed and traced throughout the life cycle and after it |
| Place | Where the project names no place for them, propose one with the output of the work |
| Traceability | Record for each requirement whose need it meets and where the need comes from, and, once they exist, the system requirements that follow from it |
| Basis | Take the agreed requirements as the basis of the work, and check them against the needs as the work goes on |
| Change | Record each change of an agreed requirement with its reason and who decided it |
| Currency | Update the needs, the constraints and the requirements when what they rest on changes |
| Other systems | Pass what the requirements ask of the means of the project, such as a test environment, to the infrastructure management process |
