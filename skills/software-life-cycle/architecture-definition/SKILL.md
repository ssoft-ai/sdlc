---
name: architecture-definition
description: Defines the architecture of the software - its parts, their interfaces, the requirements each carries - and checks work against it. Use when a component, module or service is added, split or merged; when a style, a deployment, a platform or a library shaping the parts and interfaces is chosen; when an architecture document or decision record is written; when a change must fit the architecture.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Architecture definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the architecture definition process: the project generates architecture alternatives for a system, selects those that frame the stakeholder concerns and meet the system requirements, and expresses them in a set of consistent views.
Carry out its tasks under the organization's policy and procedures, where set.
You may apply the process iteratively at each level of the system hierarchy, with the detail the decisions of that level need.

| Term | Stands for |
|---|---|
| system | the system of interest, in a software project usually the software product |
| architecture | the fundamental concepts or properties of the system in its environment, embodied in its elements, their relationships and the principles of its design and evolution |
| accepted architecture | the architecture a decision has accepted, as the project records it, such as in an architecture description and decision records |
| architectural entity | an element of an architecture model, such as a function, a flow, a component or a node |
| system element | a part of the system that can be implemented to meet specified requirements: in software, a software item, component or unit, a unit being separately compilable code; hardware; a manual operation |
| software item | code and data singled out as a unit, such as a module or a service |
| software component | a part of a software item that its architecture singles out |
| concern | a benefit or a problem in the system for its stakeholders |
| candidate | an alternative architecture or architecture decision, such as a style, a decomposition, a component, a technology or a placement of elements on the platform |
| architecture decision | a choice that sets or changes an architectural entity, a relationship between entities, the allocation of requirements or a principle of design and evolution; recording an architecture not recorded so far counts as one |
| view | a work product expressing the architecture for specific concerns, such as a diagram or a section of the architecture description |
| viewpoint | the conventions for the construction, interpretation and use of a view |
| architecture framework | the conventions, principles and practices for describing architectures in a given domain |
| architecture definition strategy | what the project has recorded on how its architecture is defined and evolves, such as in its architecture description or its rules of work |
| enabling system | a system or service the work needs and does not deliver, such as a modelling tool or a store of architecture information |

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
| an architecture decision is prepared, taken or changed, and the project records no architecture definition strategy, or none covering what the work needs, or an enabling system the work needs is not yet available | `references/preparation.md` | Concerns; Access |
| the architecture is defined or recorded whole, such as for a new product, a new major version or a product whose architecture was never recorded, or its top level changes: its items of hardware, software or manual operations, or how human users take part | `references/whole-system.md` | Concerns; Context; Elements |
| an architecture decision is prepared, taken or changed, and the project has no convention for describing its architecture; or viewpoints, a framework, or modelling techniques or tools are chosen or changed | `references/viewpoints.md` | Models |
| the architecture is defined or recorded whole, the roles or the authority in managing it are set or changed, or it is to be certified | `references/managing.md` | Agreement |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: concerns addressed, context defined, views developed, concepts allocated, elements defined, candidates evaluated, baseline achieved, aligned with the requirements, enabling systems available, traceability developed.

The steps Check, Entities checked and Within the architecture apply to every change to the software, such as "add a retry to the export".
The steps after them apply where an architecture decision is prepared, taken or changed; for a change, to the parts of the architecture and the work products it affects.

| Step | What the agent does |
|---|---|
| Check | Maintain the conformance and completeness of the architectural entities and their characteristics: check the work against the accepted architecture and name each discrepancy |
| Entities checked | You should check the legal, economic, organizational and operational entities, not only the technical ones |
| Within the architecture | Leave work that changes no architectural entity, interface or other relationship between entities, allocation of requirements or principle of design and evolution to the design definition process, with no new architecture definition, even where the request names a technology |
| Change to the architecture | Evaluate the impact of each change to the accepted architecture, whatever raised it, such as a change request |
| Concerns | Identify the stakeholder concerns the decision bears on |
| Their stakeholders | You should take the stakeholders from the stakeholder needs and requirements definition process, and add those this work finds |
| Content of the concerns | You should include for each life cycle stage its concerns and qualities, such as suitability, safety, effectiveness and usability in operation; recoverability and obsolescence in support; adaptability, scalability and viability in the evolution of the system and its environment; producibility and controllability in production; and environmental impact and transportability in disposal |
| Threats | You should include among the concerns the intentional, unintentional and accidental threats, safety threats included |
| Architecture-related requirements | Refine the stakeholder requirements the decision bears on that concern the architecture, such as those on reliability, safety and effectiveness in operation, on maintenance, on the evolution of the system and its environment, or on production |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as a refined stakeholder requirement, or a system requirement shown unaffordable, impossible or not to be one, pass a change request to that process, which decides it, rather than changing that output |
| Criteria | Define the evaluation criteria from the stakeholder concerns and the key requirements before the candidates are evaluated |
| Their kinds | You may include among the criteria the quality characteristics, such as modularity, maintainability, extensibility, scalability, reliability, safety or usability, and the results of a make, buy or reuse analysis |
| Enabling systems | Identify and plan the enabling systems and services architecture definition needs |
| Their requirements | Define the requirements for them and the interactions with them, such as for the tools that develop and evolve the architecture and the stores of information for its reuse: architecture patterns, artifacts and reference architectures |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Context | Define and record the context and the boundaries the decision bears on: the interfaces and interactions of the system with external entities |
| Entities | Define the architectural entities and their relationships that address the key stakeholder concerns and the critical requirements |
| Driving requirements | You should let only the requirements that drive the architecture shape the architectural entities; the step Requirements still allocates every system requirement |
| Uncovered concern | Address a key concern no requirement covers yet |
| Allocation | Allocate to the architectural entities, and record, the concepts, properties, characteristics, behaviours, functions and constraints significant to the decision |
| Implementation decision | Record an implementation decision allocated to an entity as a constraint on the requirements of the next level |
| Objects allocated | You should treat physical, logical and conceptual objects alike as objects of allocation |
| Models | Select, adapt or develop the models of the architecture candidates |
| Kinds of models | You should use the models that best capture the stakeholder concerns, logical and physical ones included |
| Views | Compose from the models the views that show how the architecture addresses the stakeholder concerns and meets the stakeholder and system requirements, and record them |
| Consistency | Make the models and views consistent with each other |
| Correspondence rules | Where the project has an architecture framework, you should use its correspondence rules to make the views consistent |
| Elements | Define the system elements that relate to the architectural entities and the nature of these relationships |
| Record | Record the architecture, or its change, with the place of each system element in it, as a description or as a working model or prototype of it |
| Interfaces | Define and record, as a top-level design, the interfaces and interactions between the system elements and with external entities: the internal and external interfaces of each element, those between a software item and its components included |
| Principles | Define and record the principles of system design and evolution the decision sets or changes |
| What emerges | You should identify the properties and behaviour that emerge from the interactions of the elements, and their relation to the system requirements |
| Their detail | You should define the interfaces and interactions to the detail the significant architecture decisions need, leaving their refinement to the design definition process |
| Requirements | Partition, align and allocate all the system requirements to the architectural entities and the system elements, those of information protection included |
| Element requirements | Establish the functional and non-functional requirements of each element, through the system/software requirements definition process |
| Allocation record | Record the allocation of the requirements |
| Design characteristics | Map the system elements and the architectural entities to design characteristics |
| Structure of a software item | Transform the requirements of each software item into an architecture that describes its top-level structure and identifies its main software components |
| Requirements of the components | Allocate all the requirements of the software item to its components |
| Their refinement | Refine the requirements of the components for detailed design |
| Main components | You should consider main software components such as those for data storage and access, communication, business logic and the user interface |
| Basis | You should make the architecture the basis for verifying the software items, combining them and integrating them with the rest of the system |
| Database | Develop and record a top-level design of the database, where the item has one |
| User documentation | Develop and record preliminary versions of the user documentation |
| Tests and integration | Define and record the preliminary test requirements and the software integration schedule |
| Evaluation | Evaluate each candidate, its interface and database designs and the requirements allocated to its elements included, against the constraints and the requirements: traceability to them, consistency with them, internal consistency between the components, appropriateness of the design standards and methods, and feasibility of the elements fully meeting their requirements, of detailed design, and of operation and maintenance |
| Correctness and testability | Analyse the architecture, its interface and database designs included, for correctness and testability, so that the components can be built and tested |
| Risks forecast | Forecast the risks of each candidate |
| Process as a system | Analyse the work on the architecture as a system: how the candidates, the people who define them and those who build to them, the tools and the decisions act on each other, and record it with the results of the evaluations |
| Against concerns | Evaluate each candidate against the stakeholder concerns by the criteria |
| Results | Record the results of the evaluations against the requirements and against the concerns |
| Analysis | You may state the analysis question to the system analysis process |
| Risks found | You may pass the risks found to the risk management process |
| Design latitude | You should leave open in the architecture what the design definition process can decide |
| Trade-offs | You should highlight and support the trade-offs for the processes they bear on, such as design definition, portfolio management, life cycle model management, project planning, system/software requirements definition and verification |
| Division | You should make the architecture answer for suitability, viability and the desired results, and the design for compatibility with technologies and other elements and for the feasibility of building and integrating them |
| Lasting | You should keep out of the architecture what a change of the design alone would change |
| Product line | Where the architecture spans the designs of a product line, you should have it keep the line coherent, compatible and interoperable |
| Selection | Select the preferred architecture and the key decisions, and record the rationale of the selection |
| Decision support | You may apply the decision management process to the selection |
| Confirmation | Confirm that the selected candidate satisfies all the system and stakeholder requirements |
| Its decision | Where no decision has approved the change yet, have the party the project gives the decision on its architecture, or the user where it names none, approve or reject it before it is made |
| Reuse proposal | You should pass, where the selection reuses an existing element, the reuse proposal to the knowledge management process, which evaluates its suitability |
| Reviews | Have the architecture of a software item pass a technical review, which the verification process conducts, and a management review, which the project assessment and control process conducts |
| Confirmed by others | You should have the verification and validation processes confirm that the models and views capture the stakeholder concerns and the system requirements |
| Agreement | Present the architecture, or its change, for the agreement of the stakeholders it bears on, and record the answer |
| Baseline | Establish an architecture baseline for the selected candidate, reflecting the architecture and its relation to the requirements |
| Its content | You should make up the baseline of the models, views and other descriptions of the architecture, such as the architecture description and the decision records |
| Communication | Communicate the baseline and each change to it to every party working to it, and record each communication |
| Distribution | Where the project has no means by which the architecture and its changes reach every party that works to it, establish one |
| Strategy | Maintain the recorded strategy of defining and evaluating the architecture |
| Information items | Change an information item of this process that stands in a baseline only through change control, and do so when what it describes changes |
| Configuration | You should have the configuration management process identify the candidates for the baselines, provide the information items, and establish and maintain the baselines and the configuration items |
| Evolution | Organize, evaluate and manage the evolution of the models and views |
| Traceability | Establish and maintain the traceability of the architecture elements to the stakeholder, system and software requirements |
| Traceability of the allocated requirements | Keep the requirements allocated to the elements and their interfaces traceable to the stakeholder requirements baseline |
| Consistency kept | Keep the system requirements consistent with the architecture, and the software requirements with the software design |
