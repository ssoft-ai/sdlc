---
name: stakeholder-needs-and-requirements-definition
description: Turns what users and other stakeholders need into agreed stakeholder requirements, traced to whose need each is. Use when a need, a wish or a complaint arrives - "users want ..." - and its stakeholders, priority or agreement are to be settled; when needs conflict or are rejected; when users, scenarios or the context of use are described.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Stakeholder needs and requirements definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the stakeholder needs and requirements definition
process: the stakeholders of a system and their needs identified, and the needs transformed into
stakeholder requirements. Carry out its tasks under the organization's policy and
procedures, where set.

| Term | For a need arriving in a request |
|---|---|
| stakeholder | an individual or an organization with a right, a share, a claim or an interest in the system: the users, the maintainers, the acquirer, the product owner, a regulator |
| stakeholder requirement | a recorded request, a user story or a section of a specification stating what the system is to provide |
| stakeholder needs and requirements definition strategy | what the project has recorded - the rules of its requirement records, a template |
| enabling systems | the tools and the places holding the requirements, open to the agent |

Treat an explicit request of the user that names a requirement - "the system must
..." - as a need. Record that need with the user as its source. Treat such a request as the explicit request for the change to an accepted requirement it names.

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| accepting stakeholder requirements into a baseline, and changing an accepted one | the requirement contradicts an accepted requirement, a constraint or a need of another stakeholder; is unrealizable or unverifiable | Justification, Source of a need, Agreement, Not on their behalf, Communication record, Basis, Change, Traceability, Key information items, Baseline; Review of `references/whole-set.md` |

Do not carry out an act of the table before the decision that opens it
(`software-life-cycle`). Treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. Do not omit, on an
explicit request, a record a task of this skill requires, such as a requirement's record with its
source. Where the agreement or a rule of the project names who accepts requirements or changes an
accepted one - the acquirer, a product owner, a change board -, take an explicit
request as that decision only where the user is that party.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| no strategy is recorded or it lacks a needed approach, or a needed tool or service is lacking, costs money or binds the project | `references/preparation.md` | Enabling systems; Stakeholders |
| the context of use or the life cycle concepts need defining or change, scenarios or user interaction are defined, or the boundaries of the system's capabilities or its interactions change | `references/concepts.md` | Elicitation |
| a need bears on safety, security, privacy, health or the environment, or on operation under critical conditions | `references/critical-qualities.md` | Elicitation; Requirement |
| requirements conflict with each other or a constraint, are impractical, unrealizable or break a characteristic, or a party acts against the system | `references/conflicts.md` | Stakeholders; Analysis; Agreement |
| the whole set of the system's requirements is defined or reviewed - a new system, a release -, a key decision is due, or requirements are worked to under a contract | `references/whole-set.md` | Stakeholders; Priority; Record; Analysis; Agreement; Basis; Traceability; Baseline |
| the needs of key stakeholders call for measures of effectiveness, such as a response time, or technical achievement is assessed | `references/measures.md` | Elicitation; Analysis |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Stakeholders; Elicitation; Analysis; Agreement |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## A need arriving in a request

Outcomes served: stakeholders identified, constraints identified, needs defined, requirements
defined, agreement achieved, enabling inputs defined, enabling systems available, traceability
established.

The common situation is a need arriving in a request - "I need the export in CSV".

| Step | What the agent does |
|---|---|
| Enabling systems | Identify the enabling systems and services the definition needs and plan their acquisition and use, with the requirements for them and the interactions with them |
| Access | Obtain or acquire access to the enabling systems and services |
| Stakeholders | Identify and record, with its interest, each individual and class with a legitimate interest in the system at any stage of its life cycle - for a need, those it concerns |
| Proxies | You should select, where direct contact with the stakeholders is unrealistic - a consumer product, a product published for everyone -, representatives or proxies: whoever speaks for the product's users |
| Elicitation | Elicit the stakeholders' explicit and implicit needs, wants, expectations and perceived constraints |
| Sources | You should elicit the needs directly from the stakeholders, from implicit needs on knowledge of the domain and the context, and from the records of earlier work, with functional analysis as an aid |
| Quality needs | You should elicit the implicit non-functional quality requirements through quality characteristics and models |
| What it weighs | You should take into account the needs of society, the constraints from the acquirer, and the capabilities and abilities of users and personnel |
| Minimum protection | You should understand the needs for the minimum security and privacy protection the operational environment requires |
| Interpretations | Confirm with its owner, before transforming it into a requirement, a need open to interpretations differing in cost, dates or acceptance |
| Source of a need | You should name with each need the legitimacy and rationale of its source, the stakeholder's assumptions and the importance given it |
| Justification | Define and record the needs, each with its source - a request, the agreement -, and justify them by the goals of the system |
| Goals and behaviour | You should derive the needs from the system's goals and behaviour, in the context of its operational environment and conditions |
| Priority | Set the priority of the need among the needs the project has recorded |
| Constraints | Identify and record the constraints on the system solution, including those inevitably following from existing agreements and management and technical decisions |
| Their sources | You should name each one's source: a stakeholder's solution, a decision higher in the system hierarchy such as the platform, mandatory enabling, legacy or interacting systems, resources or personnel, a cost target |
| Requirement | Define the stakeholder requirements, each leading to a need, consistent with the life cycle concepts, scenarios, interactions, constraints and critical quality characteristics |
| Model | You should express the requirements in a model, textual or formal, oriented to the goals and behaviour of the system in the context of its environment and operating conditions, with a model of product quality and of quality requirements as an aid |
| Inferred requirement | Mark one it inferred - from an implicit need, the domain, a scenario or earlier records - as inferred, with its source |
| Until agreed | Do not present an inferred requirement as a stakeholder requirement before Agreement |
| Record | Record the requirements in a form fit for their management throughout the life cycle and beyond |
| Validation basis | Record with them the acceptance criteria derived from them, the basis of validation criteria for the system and its elements, which the validation process selects |
| Analysis | Analyse the complete set of elicited requirements, identify and prioritize those conflicting, missing, incomplete, ambiguous, inconsistent, incongruous or unverifiable, and record the results |
| Characteristics | You should check each requirement and the set as necessary, implementation-independent, unambiguous, consistent, complete, singular, feasible, traceable, verifiable, affordable and bounded |
| Confirmation | Communicate the analysed requirements to the stakeholders concerned, to confirm that their needs and expectations are captured and expressed correctly |
| Agreement | Obtain the full agreement of the stakeholders concerned |
| Its content | You should confirm in the agreement that the requirements are expressed comprehensively and understood by their authors |
| Not on their behalf | Do not declare agreement on a stakeholder's behalf |
| Communication record | Record the communication and the confirmations, agreements and approvals with the requirement, in the place the project keeps it |
| Basis | Establish the agreed requirements as the project's basis and check them against the needs |
| Change | Record each change to an accepted requirement with its decision |
| Traceability | Trace each requirement to its stakeholder, its need and that need's source, and to the system requirements that take account of it, once they exist |
| Key information items | Keep the key information items of the process - the stakeholders, the needs, the constraints, the requirements, the traceability - and modify them in time when what they rest on changes |
| Baseline | Maintain the key information items selected for baselines |
