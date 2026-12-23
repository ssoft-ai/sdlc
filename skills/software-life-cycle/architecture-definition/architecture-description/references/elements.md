# Elements of an architecture description

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The parts What it is for, The parts, A use and When something fails are its Views; Known gaps stand under Not settled.
The form leaves out: Terms, Stakeholders and concerns, Conventions, Principles, Cross-cutting solutions, Allocation, Reuse, Family, Evaluation.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the system or the software item described, the version and the state of the description, who formed it and who agreed to it; and, where its readers worked by the version before, what is different for them now |
| Terms | a term is not plain to the readers | its meaning |
| Purpose and context | always | what the system is for, what belongs to it and what does not, and the people and systems it works with, with what passes between them |
| Stakeholders and concerns | those the architecture matters to want different things of it | those the architecture matters to, such as users, developers, operators or acquirers, and for each concern whose it is, what the architecture means for it and where the description answers it |
| Drivers | always | the requirements, constraints and assumptions that shape the architecture, by reference to where they stand |
| Views | always | the views that together answer every concern, each with its name and the kind of question it answers, and which parts of different views are the same where the names do not tell |
| Conventions | a view does not explain itself, or its kind was chosen among others | for each kind of view, how it is drawn, read and used to analyse and evaluate the architecture, and why it was chosen, or the reference to the convention the project uses |
| Parts | always | each part at the level described, with what it answers for, what it leaves to others and the properties that matter to them, such as performance, capacity, protection or the commands it takes |
| Relations | the system has parts that rely on each other | which part uses, calls or holds which other, and the interfaces between them, each with the reference to its description where it has one |
| Working together | always | how the parts carry out the main uses, what happens when a part or a neighbour fails, and how it comes back |
| Placing | the system runs in a place that has to be prepared, or its parts run apart | where each part runs, and what it needs there, such as capacity, settings or access |
| Data | the system keeps or passes on data | which part owns which data, and the reference to its design |
| Work of people | people carry out a part of the work of the system | the steps they do, and where these meet the software |
| Principles | the system was divided by a rule, or is to grow by one | the rules by which the system is divided and by which it may grow, so that a later change can be judged by them |
| Cross-cutting solutions | a solution holds for several parts | each, such as for security, errors, logging or configuration |
| Allocation | the requirements are written down | each requirement with the parts that meet it, and how for those that shape the architecture, or the reference to the traceability record |
| Reuse | a part is taken from elsewhere or meant for use elsewhere | each such part, with its source or its other users |
| Decisions | always | the decisions that would be costly to change, each with its reason and the alternatives rejected, or the reference to its record |
| Family | the architecture is one of a family of systems, or follows a reference architecture | what is common, and what this system does otherwise |
| Known gaps | a problem of a view is known, such as a gap or a disagreement with another, or the system as built departs from the description | each, with what is to be done about it |
| Evaluation | the architecture was evaluated | its results and the risks found, or the reference to them |
