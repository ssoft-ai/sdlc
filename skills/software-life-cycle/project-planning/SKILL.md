---
name: project-planning
description: Plans the work of a project - its goals, tasks, estimates, dates, people and resources - and keeps the plans current. Use when a project or a stage is scoped or planned, or the work of a release or a feature; when work is split into tasks, estimated or scheduled; when it is settled who does what, or resources are requested; when the project's life cycle model, stages or gate criteria are chosen; when a plan is approved, changed or reviewed. Not for tracking progress against a plan, nor for what a release contains and how it is rolled out.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Project planning

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the project planning process: effective and workable plans for the project are produced, coordinated with the plans of the organization's other projects, communicated to the stakeholders and kept current.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | For work planned |
|---|---|
| project | work with its own purpose, resources, management and decision to start, such as a product, a new main version or a major change |
| piece of work | work inside a project, such as a release, a feature or a correction |
| plan, its parts included | the record of what is to be done and with what, such as goals, scope, tasks, schedule, resources and duties, in the information items where the project keeps its plans |
| life cycle model, project strategy | what the project's plans record: the life cycle model and processes selected or tailored from the organization's ones for the project, a release or a stage; where it has recorded none, the life cycle model `software-life-cycle` has the agent propose |
| agreement | the contract or the order the project delivers under; for a self-run project, the goals and expected outputs recorded at its definition |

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
| the project is planned whole, such as at its start, or its budget, its communication, its handling of changes, the make-up of its team or its authority to begin is set or changed | `references/whole-project.md` | Goals; Scope; Estimates; Duties; Schedule; Plans; Activation |
| the project's life cycle model, its stages, strategy or processes are set or changed, such as "move to shorter sprints" | `references/life-cycle-model.md` | Activities and tasks |
| the work needs people, infrastructure, a product, a service or money the project does not already hold | `references/resources.md` | Estimates; Activation |
| the project supplies under an agreement with an acquirer | `references/project-under-agreement.md` | Plans |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Activities and tasks; Schedule; Plans |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: plans defined, roles defined, resources requested, plans activated.

For a piece of work, you may leave out a step whose result the plans in force already hold or whose subject the work does not touch, such as another project.
Where a piece of work changes no part of the plans in force, it needs no baseline of its own, and the decision to do it covers its plan.
Assigning a person to a project or a role is also an act of the human resource management process.

| Step | What the agent does |
|---|---|
| Plans in force | Find what the project has planned already, and plan only what the work adds or changes |
| Extent | You should give a plan the extent the work needs, such as a list of tasks in their order for a small piece of work |
| Goals | Define and record the goals and the constraints of the work, and the reasons for it |
| What they cover | You should cover in the goals and constraints such matters as the performance and the other qualities, the cost, the time and the customer's satisfaction |
| Detail of the goals | You should define each goal in enough detail to select, tailor and implement the processes and activities |
| Scope | Define the scope of the work as the agreement establishes it |
| All the work | Include in the scope all the activities needed to meet the criteria of the business decision and to complete the work |
| Breakdown | Establish the work breakdown structure on the basis of the evolution of the system architecture |
| Detail of the work | You should describe the work on each architecture element in detail consistent with its risks |
| Grouping | You should group related tasks into project tasks by organizational duties |
| Content of a task | You should name in each project task what it develops or produces, and the tasks related to it |
| Activities and tasks | Define the activities and tasks according to the project's life cycle, with their interdependencies in the project network diagram |
| Form | You may keep the breakdown and the interdependencies as a list of tasks, each with those it waits for |
| Estimates | Estimate the size, the effort, the resources and the cost of the tasks |
| Attributes | Keep the estimates current as the bases of the project's attributes, such as its business and quality goals, size, complexity, effort, schedule and budget |
| What bears on them | You should take the quality goals and the risks into account in estimating the attributes |
| Duties | Define and record the roles, responsibility, accountability, functions and authority the work needs |
| Persons and groups | Name the persons and groups involved in the work and affected by it, the key members of the team by name |
| Skills | Define the experience, knowledge and skills the work requires, and apply them in selecting the persons and groups |
| Allocation | Allocate the tasks and duties, each task to its performer |
| Commitments | Check that the commitments are understood, accepted, funded and achievable |
| Interfaces | Define the interfaces between the project's elements, and with other projects, organizational units and affected parties |
| Their agreement | Present the interfaces for the agreement of those they concern, and record the answer |
| Schedule | Define and maintain the schedule from the management and technical goals and the effort estimates |
| Its dates | Set in the schedule the sequence of the activities, their start and end dates, the key events and phases, the delivery dates, and when the resources are engaged |
| Release strategy | Record the order and the delivery dates of the project's releases as the product release strategy, such as in the milestones where the project keeps its plans |
| Outside dependencies | Record in the schedule the major interdependencies with external inputs and outputs |
| Its other content | You should name in the schedule such matters as the duration of the activities, the milestones, the reviews, and the reserves for risks and timely completion |
| Gate criteria | Where a stage is planned, define the achievement criteria for passing its decision gate |
| Risks | Forecast the risks of the work |
| Other processes | You should have the strategies and tasks of the other processes defined by those processes together with the planning |
| Their results | You should integrate into the plans what the other processes set, such as the responses to risks or the improvement of a process |
| Feasibility | Evaluate whether the resources for performing and managing the work, such as personnel, materials, technologies and environment, are available, sufficient and allocated |
| Dates and goals | Evaluate whether the dates and the goals can be achieved with those resources and within the constraints |
| Result of the evaluation | Record the results of these evaluations |
| Requirements changed | You may change the project's requirements at this point to meet the completion criteria, with the consent of all stakeholders recorded |
| Accepted requirement | Leave a change of an accepted stakeholder requirement to the stakeholder needs and requirements definition process |
| Plans | Develop and record the project plan and the other plans of project and technical management and execution, the reviews and the project documentation included |
| Coordination | Coordinate the plans with the plans of the organization's other projects |
| Plan check | You should have the plans checked for comprehensiveness, balance and feasibility by the project assessment and control process |
| Change to a plan | Evaluate the impact of each change to an accepted plan, whatever raised it, such as a change request |
| Its decision | Where no decision has approved the plan or its change yet, have the party the project gives the decision on its plans, or the user where it names none, approve or reject it before work is directed by it |
| Baseline | Keep the approved plan, such as its scope, schedule and budget, as the baseline the project is assessed against |
| Communication | Communicate the plans to those responsible and to the stakeholders, and record the communication |
| Activation | Direct the execution of the plans to meet the project management goals and criteria |
| Distribution | Distribute the planning data in the project |
| Review | Review the plans regularly throughout the project and keep them current |
| Review recorded | Record each review, and raise each change it finds needed as a change request |
