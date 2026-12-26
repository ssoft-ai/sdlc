---
name: supply
description: Provides what the project makes to whoever obtains it - contract work, a subcontracted part, a package or library it publishes. Use when a release is prepared, checked, delivered or published; when a customer's request, a tender or a feature request is answered; when the project promises a price or a date, or changes its contract, licence or support terms; when payment, handover or closure is due.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Supply

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the supply process: the project, the supplier, provides
a product or a service to an acquirer - an organization or an individual that enters into an
agreement with the project to obtain it. Carry out its tasks under the
organization's policy and procedures for supply, where set.

An agreement ranges from a written contract to an oral understanding. Treat a
promise the project makes in correspondence or in a recorded request as an agreement that binds the
project.

A published product is one the project publishes for anyone: a software component, an open release.
Supply it by this skill as well, with the terms mapped as follows.

| Term of the process | For a published product |
|---|---|
| acquirer | whoever in the project speaks for the users of the product, such as a maintainer |
| request | their request, as the project records it: a feature request, a problem report |
| response | the decision on the request, told to the one who raised it |
| communication with the acquirer on a request - its channel, the confirmation of an unclear requirement | with the one who raised the request, in the place the project records requests; the decision stays with whoever speaks for the users |
| supply strategy | what the project has recorded - the organization's policy, the business goals, the project's plans |
| agreement | its licence and its published terms of support |
| delivery by the agreed delivery terms | its publication through its channel: a public distribution place, a release page |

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
| a request, such as a tender, is to be answered, a price or a date promised, or the supply strategy set or changed | `references/responding.md` | before "Content" |
| an agreement is established or changed, a request goes beyond a negotiated agreement, or a published product's licence or support terms change | `references/agreement.md` | before "Content"; a change, at any step |
| work under a negotiated agreement is under way, or a release goes to such an acquirer for installation and acceptance | `references/carrying-out.md` | before "Content"; installation and acceptance, after "Delivery" |
| the delivered product is supported, payment or transfer is due, the agreement closes, or a published product's distribution or support ends | `references/support-and-closure.md` | after "Resolution" |
| the product supplied is an AI system, as `software-life-cycle` defines one, and a request for an agreement the parties negotiate is answered, or such an agreement established | `references/ai-system.md` | before "Content" |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Delivering a release

Outcomes served: product provided (`references/process.md`).

The common situation is a new release of the product delivered to its acquirer or published -
"publish release 2.4".

| Step | What the agent does |
|---|---|
| Content | Define the release content by the agreement or by the product release strategy |
| Composition | Compose the release of what the agreement covers, such as the software and hardware products of a system, a software product alone, or a service |
| Programming tools | Where the agreement states programming tools, include them in the release |
| Baseline | Build the release from the baselines of the product, its user documentation and its designs |
| Documentation | Include in the release the user documentation, the product release information, such as release notes, and the configuration status report: the items and versions it is built from |
| Support terms | Define the type, the level and the duration of support for the release, taking those the agreement or an earlier release set, and communicate them |
| Channel | Define the delivery mechanism and channel - a public distribution place, a medium, a server - by the needs of the receiver and of the end user |
| Packaging | Prepare the packaging of the release for its delivery channel and write the delivery instructions for the receiver |
| Parts | Assemble each part complete, where the product is delivered in parts |
| No acceptance | Count a condition of a published product that only acceptance checks could confirm as unmet, since it has none |
| Check | Check the release, its documentation and packaging included, against the acceptance and release criteria before delivery, and check that the licence of each third-party component it includes permits its distribution under the release's terms, against the record of meeting the licence conditions where the project keeps one |
| Unshown criterion | Count a criterion whose fulfilment you cannot show at "Check" as unmet |
| Approval record | Record the result, with the criteria checked, in the product release approval record, in the place the project keeps it, as the input of the release the configuration management process approves |
| Integrity | Keep the product unchanged on its way to the acquirer, protected against unauthorized change, such as by a checksum or a signature |
| Malicious code | Check the product for malicious code before it is delivered |
| Delivery | Deliver by the agreed delivery terms |
| Delivery record | Record the delivery, with the confirmation of receipt, in the delivery record, such as the release page |
| Publication | Confirm a publication by the version visible in its channel, in place of a confirmation of receipt |
| Problems | Record each problem found during delivery, publication or acceptance and communicate it to those responsible for resolving it |
| Resolution | Resolve each problem found during delivery, publication or acceptance by the procedure the agreement sets |
