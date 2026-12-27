---
name: project-planning
description: Produces and keeps the project's plans. Use when a project, release or stage is scoped or planned; when work is broken down, estimated or scheduled with milestones; when the roles a plan needs are defined or resources requested; when the project's own life cycle model, stages or gate criteria are chosen; when a plan is adopted, changed or reviewed. Not for tracking progress against the plan.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Project planning

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the project planning process: effective and workable
plans for the project are produced, coordinated with the plans of the organization's other projects,
communicated to the stakeholders and kept current. Carry out its tasks under the
organization's policy and procedures, where set.

| Term | For work planned |
|---|---|
| project | work with its own purpose, resources, management and decision to start: a product, a new version, a major change |
| plan, its parts included | the record of goals, scope, work, schedule, resources and duties, in the information items where the project keeps its plans; the interdependencies of the work items serve as the project network diagram, the milestones as the product release strategy and release plan |
| life cycle model, project strategy | what the project's plans record: the life cycle model and processes selected or tailored from the organization's ones for the project, a release or a stage; where it has recorded none, the model `software-life-cycle` has the agent propose |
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
| a project or a stage is planned whole; or the plan's scope, goals, gate criteria, budget or interfaces are set or changed | `references/project-plan.md` | Breakdown; Feasibility, for planning project and technical management; Activation, for activating the project |
| the project's life cycle model, strategy or processes are set or changed, or the project has recorded none - "move to shorter sprints" | `references/life-cycle-model.md` | Activities and tasks |
| the roles, authority or duties a plan needs are defined, or its tasks allocated - "who does what in 2.0" | `references/roles.md` | Plans |
| resources, infrastructure or services are requested or set up beyond what the project has, or come from outside it | `references/resources.md` | Size and effort |
| the project supplies under an agreement with an acquirer | `references/project-under-agreement.md` | Plans |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Activities and tasks; Schedule; Plans |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Work planned

Outcomes served: plans defined, plans activated.

The common situation is a release or a piece of work planned within the plan in force - "plan the
next release".

For a piece of work that changes no part of the plan in force, you may run the steps from
Breakdown to Its content and take the rest from the plan in force. Do not adopt a
baseline schedule for such a piece of work.

| Step | What the agent does |
|---|---|
| Breakdown | Establish the work breakdown structure on the basis of the evolution of the system architecture |
| Detail | You should describe each architecture element, its processes and activities in detail consistent with its risks, group related tasks into project tasks by organizational duties, and name in each the objects of work it develops or produces and its related tasks |
| Activities and tasks | Define the activities and tasks according to the project's life cycle, with their interdependencies in the project network diagram |
| Size and effort | Define the size of the tasks and estimate the effort and resources they need |
| Schedule | Define and maintain the schedule - sequence, start and end dates of the activities, key events and phases, delivery dates, the major interdependencies with external inputs and outputs, and when the resources are engaged - from the management and technical goals and effort estimates |
| Its content | You should name in it the activities' duration, relationships, interdependencies and sequence, the milestones, resources used, analyses, and reserves for risk management and timely completion |
| Feasibility | Evaluate that the resources for performing and managing the project - personnel, materials, technologies, environment - are available, sufficient and allocated, and the dates and goals achievable with them and the constraints, recording the result |
| Requirements changed | You may change the project's requirements at the feasibility evaluation, as needed and with the consent of all stakeholders recorded, to meet the completion criteria; changing an accepted stakeholder requirement is an act of the stakeholder needs and requirements definition process |
| Bases of the attributes | Define and maintain the estimates of size, effort, resources and cost as the bases of the project's attributes |
| Plans | Develop and record the project plan and other plans of project and technical management and execution, analyses and the project documentation included, coordinate them with the plans of the organization's other projects, and communicate them to those responsible and the stakeholders, recording the communication |
| Activation | Implement the plans: direct their execution to meet the project management goals and criteria, and distribute the planning data in the project |
| Stage opened | Direct, on activating a plan, only the work of the stage its decision has opened |
| Next stage planned | You may plan the work of the next stage |
| Review | Review the plans regularly throughout the project and keep them current, recording each review and raising each change as a change request |
