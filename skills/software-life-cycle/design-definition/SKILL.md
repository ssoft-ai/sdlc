---
name: design-definition
description: Gives a part of the software, or of a system it belongs to, the detailed design it is built from - data structures, algorithms, interfaces, schemas -, with its rationale. Use when a module or a schema is designed before coding or its design changes; when a library, pattern or algorithm is chosen in the detailed design of a part; when the design cannot meet the architecture.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Design definition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the design definition process: the project provides data and information on the system and its elements detailed enough for an implementation that meets the requirements and is consistent with the architectural entities of the architecture models and views.
Carry out its tasks under the organization's policy and procedures, where set.
You may apply the process iteratively at each level of the system hierarchy.

| Term | Stands for |
|---|---|
| system element | a part of the system that can be implemented to meet specified requirements: in software, a software item, component or unit, a unit being separately compilable code; hardware; a manual operation |
| accepted design | the design a decision has accepted, as the project records it |
| design characteristic | a measurable attribute of the element that its implementation embodies, such as a data structure, an interface, a resource limit or a tolerance |
| design artifact | the record of the design characteristics in the form the implementation technology requires, such as a detailed design, an interface description or a database schema |
| design enabler | a model, an algorithm, an equation, a calculation, a formal expression, a parameter value, a pattern or a heuristic the design characteristics rest on |
| technology of an element | what the element is implemented with, such as a language, a platform, an off-the-shelf component or a storage |
| non-developmental item | an element obtained rather than developed |
| design definition strategy | what the project has recorded on how its design is defined, in its rules of work or its design documents |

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
| the project records no design definition strategy or no principles of design evolution, or none covering what the work needs, or an enabling system the design needs is not yet available | `references/preparation.md` | Technologies; Access |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: characteristics defined, requirements allocated, enablers selected, interfaces defined, artifacts developed, enabling systems available, traceability established.

The tasks apply whenever a system element is designed or its accepted design is changed, from a part of a module - "design the cache for the price lookup" - to the whole system; for a change, to the parts of the design the change affects.

| Step | What the agent does |
|---|---|
| Technologies | Name the technologies and the means of implementation each element needs |
| Their range | You should consider all the applicable technologies and the contribution of each to the system solution |
| Technologies combined | You should provide for an element that needs technologies of different kinds, such as mechanics, electronics, software and operator roles |
| Types of characteristics | Define the types of design characteristics the elements need |
| Per technology | You should define the types for each technology, such as patterns, structures, size, volume, gauges and templates |
| Enabling systems | Identify and plan the enabling systems and services design definition needs - such as the tools for collaboration and design development, the stores of information for design reuse, such as design patterns, artifacts and standards -, with the requirements for them and the interfaces with them |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Basis | You should base the design on the requirements as the architecture and the more detailed feasibility analyses explored them |
| Division | You should make the design answer for the compatibility with the technologies and with the other elements of the design and for the feasibility of building and integrating them, the architecture answering for suitability, viability and the desired results |
| Requirements | Allocate the system requirements to the system elements, every requirement of a software element from its components down to its software units, within the allocation the architecture made |
| Characteristics | Transform the system requirements and the architectural characteristics into design characteristics |
| Their form | Express each design characteristic, the physical ones, such as dimensions, shape and materials, the critical quality ones and the data processing structure included, by a suitable representation, such as a drawing, a diagram, a model, an architecture or a table of parameters and their values |
| Limits of values | Where the implementation needs the permissible limits of a value, state them with the value |
| Safety and security | Make the design characteristics provide for safety and security, such as by least privilege, defence in depth and restricted access to system services, minimizing harm and protecting against threats |
| Information protection | Describe for the element the requirements, the measures and the means of information protection and their constraints |
| Alternatives | Explore design alternatives |
| Non-developmental items | Identify the non-developmental items that can be considered for the element |
| Kinds of items | Consider off-the-shelf products, purchased ones and freely distributed ones alike, the items the acquirer provides, and the reuse of a previous design or of the elements of another project |
| Evaluation of alternatives | Evaluate each non-developmental item and each new design alternative, for the element and for the system as a whole, against criteria derived from the expected design characteristics or the requirements of the element, for its suitability for the intended application under the constraints |
| Preferred | Determine the preferred alternative for the element |
| Support | You should apply the system analysis process or evaluations, and the decision management process, to the selection and the studies |
| Achievability | Evaluate whether the design characteristics are achievable |
| Risks forecast | Forecast the risks to achieving them |
| Process as a system | Analyse how the choices for an element and the work on it act on the other elements and on those who build, use and maintain them, and record it with the design |
| Others' outputs | Where the design needs a change to an accepted output of another process - the architecture with its entities, their relationships, the allocation of requirements to them and its principles of design and evolution, or a requirement -, such as where a design characteristic cannot be achieved without it, pass a change request to that process, which decides it |
| Enablers | Define or select the design enablers the design characteristics need |
| Choice of enablers | In defining or selecting them, you should weigh compatibility, affordability, safety and the other critical properties in the planned operational environment, and human-centred design |
| Interfaces | Refine or define the interfaces between the system elements and with external entities |
| Basis of interfaces | You should take into account the design characteristics, interfaces and interactions of the element with other elements, refining the interfaces the architecture defined to the level of its intent and defining those it has not |
| Interface detail | Develop and record a detailed design of the external interfaces of the element and of the interfaces between its components and between its units, detailed enough to code from without further information |
| Interface between sides | Where the sides of an interface are built or changed apart, record it in the interface description |
| Artifacts | Establish the design artifacts, detailed to the level the implementation is built from, the composite components the element's technology needs included |
| Database | Develop and record a detailed design of the database, where the element has one |
| Artifact form | Formalize the design characteristics of the element through the design artifacts its implementation technology requires, such as a layout for electronics, a database for software, documents for an operator role or exported data files for mechanics |
| Element of another kind | Where the system architecture singles out an element that is neither software the project designs nor a database, record its design in the system element description |
| Units | Develop a detailed design of each software component, decomposing it down to software units that can be coded, compiled and checked, describing every unit to be produced and tested, and record it |
| Unit tests | Define and record the test requirements of the software units and their test schedule, the check of the units at the boundary values of the parameters the requirements give included |
| User documentation | Update the user documentation as necessary |
| Integration tests | Update the test requirements and the software integration schedule |
| Mapping | Map the design characteristics to the system elements |
| Rationale | Capture the whole design - technologies, characteristics, allocation, enablers, interfaces - with its rationale, in the place the project names for designs or one you propose, justifying the feasibility and the effectiveness of the main design decisions |
| Its content | You should name in the rationale the main implementation options and enablers |
| Their check | You should leave the check of the detailed characteristics and the implementation options, beyond the step Evaluation, to the verification and validation processes |
| Traceability | Establish and maintain the traceability in each direction between the design characteristics, the requirements and the architectural entities, keeping the detailed design consistent with the requirements and the architectural design |
| Its extent | Keep it throughout the life cycle and extend it to the interfaces defined, the analysis results, the verification methods and techniques and the requirements of the system elements |
| Feedback | You should give the architecture definition process the feedback that confirms or consolidates the partitioning, alignment and allocation of the architectural entities to the system elements, and, through that traceability, the feedback for changing a system element to obtain the architectural characteristics, such as modularity, usability, interoperability and protection, that meet the expectations of the architecture for the stakeholders' concerns |
| Evaluation | Evaluate the design decisions, the detailed design and the test requirements for consistency with the system requirements and the architecture, traceability to the requirements of the software item, internal consistency between the components and the units, correctness and feasibility of testing, so that the units can be built and tested, appropriateness of the design methods and standards, and feasibility of operation and maintenance, and record the results |
| Reviews | Have the detailed design pass a technical review, which the verification process conducts, and a management review, which the project assessment and control process conducts |
| Baseline | Change an information item of this process that stands in a baseline only through change control, and do so when what it describes changes |
| Configuration | You should have the configuration management process identify the candidates for the baselines, provide the information items, and establish and maintain the baselines and the configuration items |
