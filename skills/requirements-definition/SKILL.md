---
name: requirements-definition
description: Produces measurable requirements for the software and its parts, with rationale and acceptance criteria. Use when a stated need - a feature request, "the system must ..." - becomes a spec, a technical or interface requirement, or acceptance criteria; when a spec is checked, changed or traced; when a requirement names an implementation.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Requirements definition

This skill refines `software-life-cycle` for the system/software requirements definition process:
from the stakeholders' view of a capability to measurable requirements for the system and its
software elements. The agent shall carry out its tasks under the organization's policy and
procedures, where set.

| Term | For a requirement of a feature |
|---|---|
| system | the software product; its requirements are the system requirements |
| requirements specification | the record of the requirements - a document, a set of recorded requests, a file -, the system requirements basis |
| system requirements definition strategy | what the project has recorded - the form and the place of requirements |
| enabling systems | the tools and the places holding the requirements, open to the agent |

An explicit request that names a requirement or a change to it first states a stakeholder need,
which the stakeholder needs and requirements definition process records with the user as its source
and transforms into the stakeholder requirement the new or changed requirement traces to. The agent
shall take such a request as the explicit request for approving the new requirement or the change it
names and for entering it into the baseline.

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| baselining requirements, their agreement included, and approving or rejecting a change or a new requirement | the requirement contradicts an accepted stakeholder requirement, a system requirement, a constraint or the accepted architecture; is not traceable to any stakeholder requirement; is unrealizable or unverifiable | Change, Change record, Evaluation, Feedback, Agreement, Not on their behalf, Baseline, Communication, Traceability, Key information items; Joint evaluation, Evaluation, Reviews and Software traceability of `references/software-elements.md`, for software requirements |

The agent shall not carry out an act of the table before the decision that opens it
(`software-life-cycle`). The agent shall treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. The agent shall not omit, on an
explicit request, a record a task of this skill requires, such as the change record. Where the
agreement or a rule of the project names who accepts requirements or approves a change - the
acquirer, a change board, a product owner -, the agent shall take an explicit request as that
decision only where the user is that party.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| no strategy is recorded or it lacks a needed approach, or a needed tool or service is lacking, costs money or binds the project | `references/preparation.md` | Enabling systems |
| a requirement names an implementation, or a requirement follows from another requirement or an accepted decision rather than from a stakeholder | `references/constraints.md` | No implementation; Analysis |
| a boundary or an interface changes, a requirement adds, removes or reorders a task of the users or touches other systems, or functions are modelled | `references/boundary.md` | Function; Analysis |
| a requirement bears on a risk, criticality or a critical quality, such as security | `references/critical-qualities.md` | Function; Requirement |
| the software product is part of a larger system, or requirements go to its elements | `references/software-elements.md` | Requirement; Analysis; Change; Traceability |
| a requirement breaks a characteristic, or a conflict, a deficiency or a bottleneck is found | `references/problems.md` | Analysis; Feedback; Agreement |
| a requirement admits several solutions differing in cost or feasibility, or feasibility, affordability or balance is in question | `references/solutions.md` | Analysis |
| requirements carry measures of effectiveness, or technical achievement is assessed | `references/measures.md` | Analysis |
| the whole set of requirements is specified, baselined or distributed - a new system, a release -, or the system is acquired or supplied under an agreement | `references/whole-set.md` | Requirement; Baseline; Traceability |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Function; Requirement |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

The agent shall apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## A requirement of a feature

Outcomes served: system described, requirements defined, requirements analysed, enabling inputs
defined, enabling systems available, traceability established.

The common situation is a requirement of a feature written or changed with its acceptance criteria -
"the export also offers CSV".

| Step | What the agent does |
|---|---|
| Enabling systems | shall identify the enabling systems and services the definition needs, tools for requirements included, and plan their acquisition and use, with the requirements for them and the interactions with them |
| Access | shall obtain or acquire access to the enabling systems and services |
| Function | shall define from the stakeholder requirements each function the system is to perform - for a requirement, those it concerns |
| How well | should define for each function how well the system with its operators performs it, the conditions under which it can perform it, performs it nominally and stops, and the enabling functions it needs |
| Basis | shall record the functions and capabilities in the system requirements basis |
| Constraints | shall define the necessary implementation constraints, those following from existing agreements and from management and technical capabilities included |
| Content of the constraints | should include in the constraints the implementation decisions that the architecture definition process allocates at a higher level, those that stakeholder requirements introduce, and those that constrain the solution, such as an accepted platform, a language or a mandatory component |
| Source of a constraint | should name for each constraint its source: the process, the requirement or the decision that introduced it |
| Requirement | shall define the requirements with their rationale, consistent with the scenarios, interactions, constraints and critical characteristics of quality, safety and effectiveness of the system over its life cycle, and record them in the specification, a new or changed requirement once Its decision has approved it |
| No implementation | shall keep a requirement from dictating a specific implementation, as far as the constraints allow |
| Acceptance criteria | shall define from the requirements the acceptance criteria for testing the software product, whose tests are to show the requirements met |
| Analysis | shall analyse the complete set: prioritize, check correctness, completeness, consistency, feasibility and testability, and identify the system elements needed |
| Evaluation | shall evaluate the requirements for traceability to and consistency with the acquisition needs, the stakeholder requirements baseline included, testability, feasibility of architectural design, operation and maintenance, and record the results |
| Characteristics | should check each requirement and the set as necessary, implementation-independent, unambiguous, consistent, complete, singular, feasible, traceable, verifiable, affordable and bounded, and identify the deficiencies, conflicts and bottlenecks of the set |
| Verification and validation | should apply verification and validation in the analysis |
| Change | shall evaluate the impact of the change or new requirement on cost, dates, risks and technical consequences |
| Change rationale | should give a change request for a requirement the rationale that shows its acceptability and its conformance to the stakeholder requirements |
| Its decision | shall have the change or the new requirement approved or rejected before it enters the specification |
| Change record | shall record the change or the new requirement with its evaluation and decision |
| Feedback | shall feed back the analysed requirements to the stakeholders concerned for examination, to confirm that their needs, requirements and expectations are interpreted and expressed correctly in the system requirements |
| Its purpose | should confirm by it that they are a necessary and sufficient response to the stakeholder requirements and a necessary and sufficient input to architecture and design |
| Agreement | shall obtain the detailed agreement of the stakeholders concerned that their needs and requirements are reflected correctly in the system requirements |
| Its content | should confirm in it that they are feasible for their builders, and that resolving conflicts has not distorted or compromised the stakeholders' intentions |
| Not on their behalf | shall not declare agreement on a stakeholder's behalf |
| Baseline | shall accept and baseline the requirements that passed evaluation and review |
| Communication | shall communicate the baselined requirements to all parties involved |
| Communication record | shall record each feedback and communication with the answers, with the requirement, in the place the project keeps it |
| Traceability | shall keep the system requirements consistent with and traced to the stakeholder requirements baseline |
| Key information items | shall keep the key information items of the process - the requirements, their rationale, the evaluations, the traceability - and modify them in time when what they rest on changes |
