---
name: supply
description: Provides what a project makes to those who obtain it - a customer, a principal of contract work, the users of a package or library it publishes -, from their request to the delivery, the support and the end of the agreement. Use when a release is put together, checked, delivered or published; when a customer's request, a tender or a feature request is answered; when a price, a date or a level of service is promised; when the project's contract, licence or terms of support are made or changed; when it is paid, hands over or closes an agreement. Not for obtaining something from others, for planning or approving a release, or for installing it.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Supply

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the supply process: those who obtain a product or a service from the project get what was agreed, in time and in the quality agreed.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| supplier | the project, or the organization it belongs to |
| acquirer | whoever obtains the product or the service; for a published product, whoever in the project speaks for its users, such as a maintainer |
| agreement | what both sides have agreed, from a written contract to an oral understanding; a promise the project makes, such as in a message or an issue, is one, and binds the project |
| published product | what the project offers to anyone on the same terms, such as a library or an open release; its agreement is its licence and its published terms of support |
| negotiated agreement | any other agreement, such as a contract, an order or a subcontract |
| request | what someone asks the project for, such as a tender, a feature request or a problem report |

Leave these to another process:

| Act | Process |
|---|---|
| the project obtains something from others, a part of its own supply included | acquisition |
| a release is planned, and approved for delivery | configuration management |
| the product is installed at the acquirer, and its users are trained | transition |
| users are helped with the running product | operation |
| a problem in the product is corrected | maintenance |
| a product or a version is taken out of use | disposal |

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
| a request is to be answered, a price or a date is promised, or it is settled how the project supplies | `references/responding.md` | none: a task of its own |
| an agreement is made or changed, or something is asked for beyond it | `references/agreement.md` | none: a task of its own |
| work under a negotiated agreement is under way, or a release goes to such an acquirer | `references/carrying-out.md` | none: a task of its own; its section The release at the acquirer, after Delivery |
| a delivered product is supported, a payment or a transfer is due, or an agreement or the support of a product ends | `references/support-and-closure.md` | none: a task of its own |
| the product is an AI system, as `software-life-cycle` defines one, and a request for it is answered or an agreement on it is negotiated | `references/ai-system.md` | the response; the making of the agreement |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Delivering a release

Outcomes served: product provided.

Carry out these steps where a release is delivered to its acquirer or published, such as "publish release 2.4".
You may leave out a step whose subject the release does not have, such as programming tools.

| Step | What the agent does |
|---|---|
| Content | Define what the release contains, by the agreement or by the release strategy of the product |
| All of it | Put together all the agreement covers, such as the software, the hardware or a service |
| Programming tools | Include the programming tools, where the agreement names them |
| Baseline | Build the release from the baselines of the product, its user documentation and its design |
| Documents | Include the user documentation, the product release information, such as release notes, and the configuration status report |
| Support | Define the kind, the level and the duration of the support of the release by the agreement or an earlier release, and tell the acquirer |
| Channel | Choose how and on what the release is delivered, such as a package registry, a release page or a medium, by the needs of those who receive and use it |
| Packaging | Package the release for this channel, and write the delivery instructions, which say how it is delivered and taken into use |
| Parts | Where the product is delivered in parts, make each part complete in itself |
| Check | Check the release, with its documentation and its packaging, against the criteria for its acceptance and its release before it is delivered |
| Licences of others | Check that the licence of each component of others in the release permits its distribution under the terms of the release, by the record of how the conditions are met, where the project keeps one |
| Unshown criterion | Count a criterion you cannot show met as unmet |
| No acceptance tests | Count in the same way a criterion only the acceptance tests of an acquirer could show, where the product is published and has none |
| Unmet | Do not deliver or publish a release with an unmet criterion without a decision that names it |
| Result | Record the result, with the criteria checked, in the product release approval record, by which the configuration management process approves the release |
| Malicious code | Check the release for malicious code before it is delivered |
| Integrity | Protect the release from being changed on its way, such as by a checksum or a signature |
| Delivery | Deliver the release as agreed, once it is approved |
| Receipt | Record the delivery in the delivery record, with the confirmation of its receipt; for a published product, this is the version seen in its channel |
| Problems | Record each problem found in the delivery, the publication or the acceptance, and tell those who have to resolve it |
| Resolution | Resolve it by the procedure agreed |
