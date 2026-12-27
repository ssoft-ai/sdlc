# The system/software requirements definition process

| Name | Statement | Observable as |
|---|---|---|
| purpose | in creating and operating the system, the stakeholders' user-oriented view of the required capabilities is transformed into a technical view of a solution that meets the users' operational needs and the developer's capabilities to implement it: a set of measurable system requirements that specify, from the supplier's perspective, the characteristics, attributes, functional and performance capabilities the system is to possess to satisfy the stakeholder requirements, the stakeholder requirements transformed into the system technical requirements that guide its design, and the requirements for the software elements of the system established; as far as the constraints allow, the requirements dictate no specific implementation; at every stage the processes are analysed as a system | - |
| system described | the description of the system for system solutions - its interfaces, functions and boundaries - is defined, the requirements for its software elements and their interfaces included | the functional boundary, the functions and the interfaces of the system and of each software element recorded |
| requirements defined | the system requirements - functional, performance, process, non-functional and interface - and the design constraints are defined, describing the problem to be solved; the requirements, with the priorities of implementing the software requirements, are accepted, updated as needed, included in a baseline and communicated to all parties involved | the requirements specification recorded with the rationale of each requirement, and its baseline with the record of its communication |
| measures defined | critical performance measures are defined | the measures recorded with the measures of effectiveness they derive from |
| requirements analysed | the system and software requirements are analysed for correctness and testability, their impact on the operational environment is understood, appropriate techniques optimize the preferred design solution, and changes to the baseline are evaluated for cost, schedule and technical impact | the results of the analysis and of each evaluation of a change recorded |
| enabling inputs defined | the inputs for the requirements for any enabling systems or system elements the definition needs are defined | the inputs for the requirements for the enabling systems defined |
| enabling systems available | the enabling systems and services the definition needs are available | access obtained to each enabling system and service the definition uses |
| traceability established | traceability and consistency are established between the system requirements and the baseline of the stakeholder requirements, and between the software requirements and the system requirements | each system requirement traced to a stakeholder requirement, and each software requirement to a system requirement |

## Terms

| Term | Stands for |
|---|---|
| system | the system whose requirements are defined: the software product, unless the work defines the requirements of a larger system it is an element of; its requirements are the system requirements |
| requirements specification | the record of the requirements - a document, a set of recorded requests, a file -, the system requirements basis: the software requirements specification for the software product or a software element, the system requirements specification for a larger system |
| system requirements definition strategy | what the project has recorded on how its requirements are defined and managed, such as their form and their place |
| enabling systems | the systems and services the definition uses, such as the tools and the places holding the requirements |

## Tasks

Outcomes served: system described, requirements defined, requirements analysed, enabling inputs defined, enabling systems available, traceability established.
Carry them out under the policy and the procedures of the project, where set.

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
