# An architecture decision

| Term | For an architecture decision |
|---|---|
| system element | a part of the system that can be implemented to meet specified requirements: in software, a software item, component or unit, a unit being separately compilable code; hardware; a manual operation |
| concern | a benefit or a problem in the system for its stakeholders |
| candidate | an alternative architecture or architecture decision: a style, a decomposition, a component, a technology, a placement of elements on the platform |
| view | a work product expressing the architecture for specific concerns: a diagram, a section of the architecture document |
| software item | code and data singled out as a unit: a module, a service |

## Preparing for architecture definition

Outcomes served: concerns addressed, candidates evaluated.

| Step | What the agent does |
|---|---|
| Concerns | Identify the stakeholder concerns the decision bears on |
| Their stakeholders | You should take the stakeholders from the stakeholder needs and requirements definition process, and add those this work finds |
| Content of the concerns | You should include for each life cycle stage its concerns and qualities, such as suitability, safety, effectiveness and usability in operation; recoverability and obsolescence in support; adaptability, scalability and viability in the evolution of the system and its environment; producibility and controllability in production; and environmental impact and transportability in disposal |
| Threats | You should include among the concerns the intentional, unintentional and accidental threats, safety threats included |
| Architecture-related requirements | Refine the stakeholder requirements the decision bears on that concern the architecture - operation, such as reliability, safety and effectiveness, maintenance, evolution of the system and its environment, production |
| Refinement request | Pass the refined architecture-related stakeholder requirements as a change request to the stakeholder needs and requirements definition process, which decides it |
| Criteria | Define the evaluation criteria from the stakeholder concerns and the key requirements before the candidates are evaluated |
| Their kinds | You may include among the criteria the quality characteristics - modularity, maintainability, extensibility, scalability, reliability, safety, usability - and the results of a make, buy or reuse analysis |

## Developing models and views of candidate architectures

Outcomes served: context defined, concerns addressed, concepts allocated.

| Step | What the agent does |
|---|---|
| Context | Define and record the context and the boundaries the decision bears on: the interfaces and interactions of the system with external entities |
| Entities | Define the architectural entities and their relationships that address the key stakeholder concerns and the critical requirements |
| Driving requirements | You should let only the requirements that drive the architecture shape the architectural entities; the step Requirements still allocates every system requirement |
| Uncovered concern | Address a key concern no requirement covers yet |
| Requirement defect | Name a system requirement the work shows unaffordable, impossible or not to be a system requirement as a defect of an accepted output, with the outputs it affects, and pass a change request to the system/software requirements definition process, which decides it |
| Allocation | Allocate to the architectural entities, and record, the concepts, properties, characteristics, behaviours, functions and constraints significant to the decision |
| Implementation decision | Record an implementation decision allocated to an entity as a constraint on the requirements of the next level |
| Objects allocated | You should treat physical, logical and conceptual objects alike as objects of allocation |

## Relating the architecture to design

Outcomes served: context defined, views developed, concepts allocated, elements defined, aligned
with the requirements.

| Step | What the agent does |
|---|---|
| Elements | Define the system elements that relate to the architectural entities and the nature of these relationships |
| Record | Record the architecture, or its change, with the place of each system element in it, as a description or as a working model or prototype of it |
| Interfaces | Define and record the interfaces and interactions between the system elements and with external entities: the internal and external interfaces of each element |
| Their detail | You may define the interfaces only to the detail the architecture intent needs, leaving their refinement to the design definition process |
| Requirements | Partition, align and allocate all the system requirements to the architectural entities and the system elements, those of information protection included |
| Element requirements | Establish the functional and non-functional requirements of each element |
| Allocation record | Record the allocation of the requirements |
| Design characteristics | Allocate the system elements and the architectural entities to design characteristics |

## Evaluating architecture candidates

Outcomes served: concerns addressed, candidates evaluated, baseline achieved, aligned with the
requirements.

| Step | What the agent does |
|---|---|
| Evaluation | Evaluate each candidate, and the requirements allocated to the system elements, against the constraints and the requirements - traceability to and consistency with the system requirements, appropriateness of the design standards and methods, feasibility of the software items fully meeting their allocated requirements, feasibility of operation and maintenance |
| Risks forecast | Forecast the risks of each candidate |
| Process as a system | Analyse the process as a system |
| Against concerns | Evaluate each candidate against the stakeholder concerns by the criteria |
| Results | Record the results of the evaluations against the requirements and against the concerns |
| Analysis | You may state the analysis question to the system analysis process and pass the risks found to the risk management process |
| Design latitude | You should leave to the design definition process the flexibility the architecture leaves open, and highlight and support the trade-offs for it and for the portfolio management, life cycle model management, project planning, system/software requirements definition and verification processes: the architecture answers for suitability, viability and the desired results and outlives changes of design - in a product line, it spans the designs of the line and keeps the line coherent, compatible and interoperable -, the design for compatibility with technologies and other elements and for the feasibility of building and integrating |
| Selection | Select the preferred architecture and the key decisions, and record the rationale of the selection |
| Confirmation | Confirm that the selected candidate satisfies all the system and stakeholder requirements |
| Reuse proposal | You should pass, where the selection reuses an existing element, the reuse proposal to the knowledge management process, which evaluates its suitability |
| Decision support | You may apply the decision management process to the selection |
| Agreement | Present the decision for the agreement of the stakeholders it bears on, and record the answer |
| Baseline | Establish an architecture baseline for the selected candidate, reflecting the architecture and its relation to the requirements |
| Its content | You should make up the baseline of the models, views and other descriptions of the architecture: the architecture document, the decision records |
| Communication | Communicate the baseline and each change to it to every party working to it, and record each communication |

## Managing the selected architecture

Outcomes served: views developed, baseline achieved, aligned with the requirements, traceability
developed.

| Step | What the agent does |
|---|---|
| Information items | Maintain the key information items selected for baselines |
| Configuration | You should have the configuration management process establish and maintain the baselines and the configuration items |
| Evolution | Organize, evaluate and manage the evolution of the models and views, a change to the accepted architecture included |
| Traceability | Maintain the traceability of the architecture elements to the stakeholder and system requirements, and of the requirements allocated to the elements and their interfaces to the customer's requirements baseline |
| Consistency kept | Keep the system requirements consistent with the architecture, and the software requirements with the software design |
