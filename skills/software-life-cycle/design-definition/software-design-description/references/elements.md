# Elements of a software design description

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Item-wide decisions, those on security included, stand under Decisions; the allocation of the requirements and their traces in the units, the concept of execution in the main runs, performance in the lines below the title or with the call it bounds; interfaces, interfacing entities and protocols are rows of the calls.
The form leaves out: Reusable elements.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software item it describes, and the version of the description with its state |
| Item-wide decisions | always | the design decisions taken for the software item as a whole - on its behaviour as its users see it in meeting its requirements, its internal implementation aside, and on the selection and the design of the software units it is built of -, each with the rationale the step Rationale of `design-definition` gives it |
| Structure | always | the decomposition of the software item into design entities: the components the architecture description gives it, and each of them detailed down to the software units that can be coded, compiled and tested; with the important properties of each entity and the relations among the entities |
| Requirements allocation | always | the requirements of the software item allocated to its software components, and those of each component to its software units, each refined as far as the design of the details needs |
| Traceability | the software requirements or the architecture are written down | the trace of each design entity to the components of the architecture description and to the software requirements it realizes, and of each software unit to the requirements of the software item |
| Concept of execution | always | the flow of data and the flow of control among the design entities, and a reference to each timing constraint known to bear on them |
| Interfaces | always | each interface identified - the external interfaces of the software item, those of its components to the item, those between related components and between related units, and any other -, each with its detailed design and its characteristics, or the reference to its interface description |
| Interfacing entities | always | each entity that passes data, instructions or information to the software item or its design entities or receives them, such as a system, a subsystem, a configuration item, a user, hardware, other software or a manual operation; what passes each way, and the characteristics of its interface, or the reference to its interface description |
| Protocols | an interface follows a protocol | the specification of each protocol an interface follows, or the reference to its interface description |
| Data | always | the format of the input and the output data; each data structure, with its format, its fields and the purpose of each data element; the size, the frequency and the other characteristics of the data elements; the needs for storing data, and the requirements on the database where the item keeps its data in one; the conventions for naming data |
| Performance | the requirements set the software item a performance characteristic | each performance characteristic the design is to achieve |
| Security | the item handles data, access or a function that somebody could misuse | the security characteristics required of the design and the security considerations it answers, with what the step Information protection of `design-definition` describes |
| Error handling | always | the errors and the failures the software item is to detect or meet, the handling of each, and the recovery from them |
| Reusable elements | the design reuses an element or provides one for reuse | each element reused and each element provided for reuse, detailed enough to develop or select it without further information |
