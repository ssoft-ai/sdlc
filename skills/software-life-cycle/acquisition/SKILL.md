---
name: acquisition
description: Obtains what the project needs - an off-the-shelf library, tool, service or data set, or work under contract - with its licence, terms and acceptance. Use when a dependency, a tool, a service or a data set is added, upgraded or removed; when a licence or terms are accepted; when work is ordered or an agreement is drafted, changed or monitored; when a delivery arrives for acceptance or payment.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Acquisition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the acquisition process: the project, the acquirer,
obtains a product or a service - software, a system element, an infrastructure element, a knowledge
asset, personnel or training - from a supplier, an organization or an individual that enters into an
agreement with it. Follow the organization's policy and procedures for acquisition,
where set.

An agreement ranges from a written contract to an oral understanding. Treat consent
to a supplier's terms in correspondence or a recorded request, and the acceptance of a licence or of
terms of service, as an agreement that binds the project.

An off-the-shelf product is one its supplier offers to anyone, paid or free: a software component, a
tool, a service used under terms of service, a data set. Acquire it by this skill,
with the terms mapped as follows.

| Term | For an off-the-shelf product |
|---|---|
| supplier | whoever releases it |
| request for supply | the recorded requirements and acceptance criteria, sent to no one |
| support | maintenance by its supplier or its community, or maintenance the project takes on |
| acquisition strategy | what the project has recorded - the acquisition plan, the organization's policy |
| supplier selection criteria | the requirements and the acceptance criteria the project records |
| agreement | its licence and terms of service |
| acceptance strategy, acceptance checks | the steps "Off-the-shelf check" and "Off-the-shelf rights" below |
| acceptance record | the record of the change that takes the product in, in the place the project keeps it |

Treat a user's request to add an off-the-shelf product - "add library X" - as the
explicit request for choosing that option, accepting its licence and terms of service, and accepting
it into the project.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file, or, for that situation, in place of the steps the table names after "instead of".

| Situation | File | Enters at |
|---|---|---|
| the option is not yet chosen, candidates compete, or a supplier is selected for a negotiated agreement | `references/choosing.md` | "Named option" |
| the project procures under an agreement it negotiates - a contract, an order, a subcontract, personnel or training -, or such an agreement changes | `references/procurement.md` | after "Named option"; a change, at any step |
| a delivery under such an agreement arrives for acceptance | `references/acceptance.md` | instead of "Off-the-shelf check" and "Off-the-shelf rights" |
| the system the project develops is an AI system, as `software-life-cycle` defines one, and data for it may come from outside the project | `references/ai-system.md` | "Need" |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| an accepted product gets a new version or new terms, or leaves the project | `references/versions.md` | "Requirements" where nothing is recorded for the accepted product, otherwise "Integrity"; a removal, after "Meeting them" |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Taking a product into the project

Outcomes served: every outcome of `references/process.md`.

The common situation is an off-the-shelf product added to the project - "add library X".

| Step | What the agent does |
|---|---|
| Need | Name what is needed and why: the need to acquire, develop or enhance a system, a software product or a service; an explicit request states its own |
| Requirements | Before candidates are sought or compared, obtain and record the requirements on the product or the service: business, organizational and user requirements, those on safety, security and other critical properties where they exist, and the related design, testing, standards and conformity assessment procedures; an explicit request states its own |
| Requirements not stated | Where the request states no requirements, record what the project's use of the product needs, such as the function, the platform and the licence the project can accept, as requirements you derived, which hold once the user accepts them |
| Acceptance criteria | Record the acceptance criteria with the requirements |
| Check | Check the requirements against the need |
| What is missing | You should propose the acquisition strategy, with the items of the strategy table of `references/procurement.md` that apply, or what the recorded one lacks, and present it with the output of the work for a decision |
| Named option | Name the risks, the cost and the benefit of the option a request names, instead of comparing options |
| Integrity | Keep a delivery apart from the product until its integrity and its source are confirmed, to the extent the project decides |
| Licence obligations | Name, with the act that accepts the licence or the terms of service, their conditions that oblige the project - payment, keeping notices, attribution, disclosure of source code |
| Off-the-shelf check | Before an off-the-shelf product is taken in, ensure that it meets the requirements and the acceptance criteria, that its documentation is available, and that its support is provided for |
| Off-the-shelf rights | Before an off-the-shelf product is taken in, ensure that its proprietary, usage, ownership, warranty and licensing rights, and those of each component it brings into the project, as its licence and its terms state them, admit the project's use |
| Unshown condition | Count a condition you cannot show met at the acceptance checks as unmet |
| Unmet criterion | Do not accept a delivery with an unmet criterion without a decision naming that criterion: under a negotiated agreement, an exception under its procedure or a change to it; for an off-the-shelf product, the user's decision naming it |
| Presenting it | Do not present a delivery with an unmet criterion as acceptable without a decision naming that criterion, as "Unmet criterion" defines it |
| Acceptance record | Record what was accepted - the product and its version -, its source, when, and by what decision |
| Configuration | Place what was accepted under configuration management, for which the project is responsible from acceptance |
| Meeting them | Meet the conditions of the licence or the terms of service that oblige the project while the product is used or distributed, and record how they are met |
