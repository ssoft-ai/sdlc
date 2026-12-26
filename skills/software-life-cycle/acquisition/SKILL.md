---
name: acquisition
description: Obtains what a project needs from someone else - a library, a tool, a service, a data set, hardware or work done to order -, from the need to the acceptance, the payment and the end of the agreement. Use when a dependency, a tool, a service or a data set is added, upgraded or removed; when a licence or terms are accepted; when it is weighed how a need already decided on is met, such as by buying, making or ordering; when offers are asked for or compared; when an agreement with a supplier is drafted, changed or watched over; when a delivery is checked, accepted or paid. Not for what the project itself provides to others, for hiring people or for installing what was obtained.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Acquisition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the acquisition process: the project obtains from someone else a product or a service that meets its need, in time and on the terms agreed.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| acquirer | the project, or the organization it belongs to |
| supplier | whoever provides the product or the service, such as a company, a freelancer or those who publish a library |
| agreement | what both sides have agreed, from a written contract to an oral understanding; the acceptance of a licence, of terms of service or of a supplier's terms in a message is one, and binds the project |
| off-the-shelf product | what its supplier offers to anyone on the same terms, paid or free, such as a library, a tool, a service or a data set |
| order | a product or a service provided under an agreement negotiated for the project, such as a contract, a subcontract or a training held for it |

Leave these to another process:

| Act | Process |
|---|---|
| the project provides something to others | supply |
| it is weighed whether a problem needs a solution at all, or whether a change in the way of working would do | business or mission analysis |
| a person is hired or given a role | human resource management |
| what was accepted is built into the product or installed | integration; transition |
| an audit of a supplier is conducted | quality assurance |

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
| it is open how the need is met, such as by buying, making or ordering, or candidates or suppliers are compared | `references/choosing.md` | Option |
| a product or a service is to be ordered, or an offer for it asked for | `references/ordering.md` | after What is needed |
| an agreement is negotiated, drafted or changed, or the terms of a product in use change | `references/agreement.md` | after What is needed; for a change, at any step |
| an order is under way, a payment is due or the agreement on an order is to be closed | `references/carrying-out.md` | none: a task of its own |
| something ordered is delivered | `references/acceptance.md` | Accepting |
| an off-the-shelf product in use gets a new version or new terms, leaves the project, or its licence is to be closed | `references/versions.md` | as the file says |
| the system the project develops is an AI system, as `software-life-cycle` defines one, and data for it may come from outside the project | `references/ai-system.md` | Need |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## What is needed

Outcomes served: request prepared.

Carry out these steps before anything is chosen, ordered or taken in.

| Step | What the agent does |
|---|---|
| Need | Name what is to be obtained, improved or developed, and why; an explicit request states its own |
| Requirements | Record the requirements on the product or the service before you look for or compare candidates; an explicit request states its own |
| What they cover | Cover the needs of the business, the organization and the users, the safety, the security and other critical properties, and what the design, the tests, the standards and the assessment of conformity ask for, as far as they bear on it |
| Requirements not stated | Where the request states no requirements, record what the use in the project asks for, such as the function, the platform and the licences the project can accept, as requirements you derived |
| Their standing | Treat requirements you derived as holding once the user accepts them |
| Acceptance criteria | Record with the requirements the criteria by which what is delivered will be accepted |
| Check | Check that the requirements serve the need |
| Strategy | You should propose how the acquisition is to be done where nothing at hand says it, such as the acquisition plan or the policy of the organization |
| Option | Where the request names the product or the supplier, name the risks, the cost and the benefit of it, and compare no others |

## Taking in an off-the-shelf product

Outcomes served: supplier selected, agreement established, product accepted, obligations satisfied.

Carry out these steps before an off-the-shelf product, or a new version of one, is taken into the project.
Treat a request to add such a product, such as "add library X", as the decision to choose it, to accept its licence or terms of service and to take it in.

| Step | What the agent does |
|---|---|
| Obligations | Name, together with the act that accepts a licence or terms of service, what they oblige the project to, such as payment, keeping notices, attribution or disclosure of source code |
| Requirements met | Ensure that the product meets the requirements and the acceptance criteria |
| Documentation and support | Ensure that its documentation is available, and that it is supported by its supplier or its community, or that the project takes this on |
| Rights | Ensure that the rights of ownership, use, warranty and licensing its terms state admit what the project does with it |
| What it brings along | Ensure that the rights in each component it brings into the project admit this too |
| Meeting the terms | Meet the conditions of the licence or the terms of service for as long as the product is used or distributed |
| Terms met | Record how these conditions are met |

## Accepting

Outcomes served: product accepted.

Carry out these steps for whatever is taken into the project, off the shelf or ordered.

| Step | What the agent does |
|---|---|
| Integrity | Keep what was delivered apart from the product until its source and its integrity are confirmed, to the extent the project has decided |
| Unshown condition | Count a condition or a criterion you cannot show met as unmet |
| Unmet | Do not accept anything with an unmet condition or criterion without a decision that names it |
| Whose decision | For an off-the-shelf product, leave this decision to the user; for an order, use the procedure for exceptions of the agreement or a change to it |
| Presenting it | Do not present as acceptable what has an unmet condition or criterion no decision names |
| Acceptance record | Record what was accepted, with its version and its source, when and by what decision, such as in the commit that adds a library |
| Configuration | Place what was accepted under configuration management, for which the project answers from then on |
| Register | Keep the supplier or the product approved in the preferred suppliers register, where the project keeps one |
