---
name: requirements-definition
description: Produces measurable requirements for the software, its parts and the services obtained or provided, with rationale and acceptance criteria. Use when a stated need - a feature request, "the system must ..." - becomes a spec, a technical or interface requirement, or acceptance criteria; when a spec is checked, changed or traced; when a requirement names an implementation.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Requirements definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the system/software requirements definition process: from the stakeholders' view of a capability to measurable requirements for the system and its software elements.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | Stands for |
|---|---|
| system | the system whose requirements are defined: the software product, unless the work defines the requirements of a larger system it is an element of; its requirements are the system requirements |
| requirements specification | the record of the requirements - a document, a set of recorded requests, a file -, the system requirements basis: the software requirements specification for the software product or a software element, the system requirements specification for a larger system |
| system requirements definition strategy | what the project has recorded on how its requirements are defined and managed, such as their form and their place |
| enabling systems | the systems and services the definition uses, such as the tools and the places holding the requirements |

Take an explicit request that names a requirement or a change to it as the decision to approve that requirement or change and to enter it into the baseline, and as also stating a stakeholder need, with the user as its source, which the stakeholder needs and requirements definition process turns into the stakeholder requirement the step Traceability traces the requirement to.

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
| the project records no system requirements definition strategy, or none with an approach the work needs, or an enabling system the definition needs is not yet available | `references/preparation.md` | Enabling systems |
| a requirement names an implementation | `references/constraints.md` | No implementation |
| the functional boundary of the system is defined or changed, or the requirements call for interaction with other systems | `references/boundary.md` | Function |
| a requirement bears on a risk, the criticality of the system or a critical quality characteristic | `references/critical-qualities.md` | Function; Requirement |
| requirements are defined for the software elements of the system, the software product itself where it is an element of a larger system | `references/software-elements.md` | Requirement; Analysis; Change; Traceability |
| a problem of the requirements is found, such as a characteristic a requirement or the set lacks | `references/problems.md` | Analysis; Feedback; Agreement |
| a requirement admits alternative solutions, or the feasibility, affordability or balance of a solution is in question | `references/solutions.md` | Analysis |
| the requirements carry measures of effectiveness, or the technical achievement of the system is to be assessed | `references/measures.md` | Analysis |
| the requirements of a whole system are specified, or the system or a service is acquired or supplied under an agreement | `references/whole-set.md` | Requirement |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Function; Requirement |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: system described, requirements defined, requirements analysed, enabling inputs defined, enabling systems available, traceability established.

The tasks apply whenever requirements are defined or changed, from a requirement of a feature - "the export also offers CSV" - to the whole set.

| Step | What the agent does |
|---|---|
| Enabling systems | Identify the enabling systems and services the definition needs, tools for requirements included, and plan their acquisition and use, with the requirements for them and the interactions with them |
| Access | Obtain or acquire access to the enabling systems and services |
| Function | Define from the stakeholder requirements each function the system is to perform - for a requirement, those it concerns |
| How well | You should define for each function how well the system with its operators performs it, the conditions under which it can perform it, performs it nominally and stops, and the enabling functions it needs |
| States and modes | You may state the conditions of a function by the states and modes of the system |
| Models | You may describe the requirements by modelling methods and views of different kinds |
| Basis | Record the functions and capabilities in the system requirements basis |
| Constraints | Define the necessary implementation constraints, those following from existing agreements and from management and technical capabilities included |
| Content of the constraints | You should include in the constraints the implementation decisions that the architecture definition process allocates at a higher level, those that stakeholder requirements introduce, and those that constrain the solution, such as an accepted platform, a language or a mandatory component |
| Source of a constraint | Name for each constraint its source: the process, the requirement or the decision that introduced it |
| Requirement | Define the requirements with their rationale, consistent with the scenarios, interactions, constraints and critical characteristics of quality, safety and effectiveness of the system over its life cycle |
| Recording | Record the requirements in the specification, a new or changed requirement once Its decision has approved it |
| Record form | You should record the requirements in a form fit for management throughout the life cycle, with their rationale, decisions and assumptions |
| No implementation | Keep a requirement from dictating a specific implementation, as far as the constraints allow |
| Acceptance criteria | Define from the requirements the acceptance criteria for testing the software product, whose tests are to show the requirements met |
| Operational environment | Understand the impact of the requirements on the operational environment: identify the interfaces between the requirements and its other elements, and the influence the requirements have on it |
| What it holds | You should count in the operational environment the tasks the intended users perform and the other systems they use |
| Its changes | Identify the changes of the operational environment |
| Analysis | Analyse the complete set: prioritize it, check its correctness, completeness, consistency, feasibility and testability, consider by suitable techniques the feasibility of the solution, and identify the system elements needed |
| Techniques | You may use feasibility analysis, case studies, prototyping, formal languages and workshops among the techniques of solution analysis |
| Derived requirements | Define the derived requirements: those that come from no stakeholder but follow from another requirement or from an accepted decision |
| Evaluation | Evaluate the requirements for traceability to and consistency with the acquisition needs, the stakeholder requirements baseline included, testability, feasibility of architectural design, operation and maintenance, and record the results |
| Characteristics | You should check each requirement and the set as necessary, implementation-independent, unambiguous, consistent, complete, singular, feasible, traceable, verifiable, affordable and bounded, and identify the deficiencies, conflicts and bottlenecks of the set |
| Verification and validation | You should apply verification and validation in the analysis |
| Change | Evaluate the impact of the change or new requirement on cost, dates, risks and technical consequences |
| Its decision | Have the change or the new requirement approved or rejected before it enters the specification |
| Change record | Record the change or the new requirement with its evaluation and decision |
| Feedback | Feed back the analysed requirements to the stakeholders concerned for examination, to confirm that their needs, requirements and expectations are interpreted and expressed correctly in the system requirements |
| Its purpose | You should confirm by it that they are a necessary and sufficient response to the stakeholder requirements and a necessary and sufficient input to architecture and design |
| Agreement | Present the system requirements for the detailed agreement of the stakeholders concerned that their needs and requirements are reflected correctly in them, and record the answer |
| Its content | You should ask in it for the confirmation that they are feasible for their builders, and that resolving conflicts has not distorted or compromised the stakeholders' intentions |
| Not on their behalf | Do not declare agreement on a stakeholder's behalf |
| Baseline | Accept and baseline the requirements that passed evaluation and review |
| Candidates | You should carry out the step Baseline by proposing the requirements to the configuration management process as the candidates for the baseline, which that process establishes and maintains |
| Configuration | You should maintain the requirements - defining, recording and managing their baseline - under configuration management, with the changes that come from the architecture definition process, the design definition process and other processes |
| Communication | Communicate the baselined requirements to all parties involved |
| Distribution | Where the project has no means by which the requirements and their updates reach every party that works to them, establish one |
| Communication record | Record each feedback and communication with the answers, with the requirement, in the place the project keeps it |
| Traceability | Keep the system requirements consistent with and traced to the stakeholder requirements baseline |
| Traceability over the life cycle | Keep the traceability in each direction throughout the life cycle, in the place the project keeps the requirements - with the stakeholder requirements, the architecture elements, the interface definitions, the analysis results, the verification methods and the allocated, analysed and derived requirements -, so that each achievable stakeholder requirement is met by a system requirement and each system requirement serves a stakeholder requirement |
| Key information items | Keep the key information items of the process, those selected for baselines included - the requirements, their rationale, the evaluations, the traceability - and modify them in time when what they rest on changes |
