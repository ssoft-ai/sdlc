---
name: project-assessment-and-control
description: Determines a project's status against its plans and steers the work back to them. Use when asked where a project, a release or a milestone stands, or for a status or progress report; when work is behind schedule, over budget or off plan; when a management review, a go/no-go to the next milestone or closing the project is due. Not for drawing up the plan.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Project assessment and control

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the project assessment and control process: the plans of the project are kept balanced and feasible, the status of the project, of its technical performance and of its processes is determined against them, and its execution is directed according to the plans and the schedules, within the budget and the technical parameters, so that the system is safe and effective.
The process assesses the progress and the achievements of the project, periodically and at major events, against its requirements, plans and business goals, analysing them as a system.
On significant variances it prepares information for management and redirects the activities and tasks of the project, through the other technical management or technical processes, to correct the deviations and the changes; a redirection may include a replanning.
On unacceptable risks it prepares the information to respond to them.
It ensures that the policies, processes, models, methods, tools and procedures the project needs are defined, maintained and available in the organization and used effectively in the project.
Carry out its tasks, the management reviews included, under the organization's policy and procedures, where set.

| Term | Stands for |
|---|---|
| management | whoever manages the project, such as the owner or a maintainer |
| milestone | a planned event of the project with achievement criteria, such as a milestone of the plan, a release or the decision gate of a stage (`software-life-cycle`) |
| analysis | a management or technical examination of the progress of the project or of its product, formal, such as a review or a meeting, or informal |
| strategy for assessment and control | what the project records on how it is assessed and controlled, such as in the project plan, the review plan, the reporting requirements of the agreement and the procedures |
| agreement | the contract or the order the project delivers under; for a self-run project, the goals and the expected outputs recorded at its definition |
| communication record, analysis report | the note or report the project keeps of a communication or of an analysis, such as a note at a milestone, a status page or the reply; the same note may serve as the communication record and the analysis report |
| corrective action register | the records of the actions on the problems, where the project keeps them |
| accepted | of an output of a process, such as the project plan or the agreement: accepted by a decision, as the project records it |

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
| the project records no strategy for assessment and control covering the work at hand, or the strategy or the review plan is defined or changed | `references/planning.md` | Strategy in force |
| a management review, or an analysis, an audit or an inspection the project requires, is planned, held or followed up | `references/reviews.md` | Progress; Action |
| the project is assessed as a whole, or the means of its work - such as its plans, roles, resources, interfaces or processes - change or are assessed or monitored, such as periodically, at a major event or for a progress report due at an agreed date | `references/whole-project.md` | Status |
| the work runs under an agreement with an acquirer or a supplier | `references/agreement.md` | Status; Action |
| progress to the next milestone or event, the decision gate of a stage included, is to be decided | `references/milestone.md` | Progress |
| the products, activities and tasks of the project are completed, or whether the project is complete is to be decided | `references/completion.md` | Evaluation results |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Strategy in force; Progress |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: assessment results available, progress analysed, deviations analysed, status communicated, actions defined, goals achieved.

The tasks apply whenever the status of the project's work is assessed against its plans or the work is directed back to them, from a question about a release - "are we on track for the release?" - to a slip, a deviation or a problem another process passes.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the strategy for assessment and control the project records |
| Context | Assess how the project's goals and plans align with its context |
| Data | Collect at planned points the actual or estimated effort, materials, services, costs, technical work and other technical data on the goals, and compare them with the achievement measures and the planned costs |
| Adequacy | You should assess how well management keeps development adequate to the requirements, and whether the enabling systems are ready to provide services when needed |
| Status | Assess the project and technical status: the actual and projected cost and dates against the planned ones, the variances in performance against the plans and, where measured, the quality indicators of the system's performance |
| Baseline | Compare the scope, budget, costs, resources and other attributes with the project's baseline |
| Deviations | Record, investigate and analyse each significant deviation in the analysis report |
| Progress | Assess progress by the achievements analysed and milestones passed, analysing as a system how the goals are achieved and the plans carried out |
| Evaluation results | Determine the results of evaluating the completed products, activities and tasks: the degree to which the goals are achieved and the plans completed, and how far the plans match the actual state of the project |
| Record | Record the status and the assessment results in the progress report and keep them available |
| Status communicated | Communicate the status to the stakeholders, recording the communication |
| Passed problems | Handle as a problem of the assessment each problem, deviation, anomaly, corrective or preventive action or risk response another process passes to this process, such as a corrective action within the project that quality management or portfolio management assigns, a risk response risk management selects, or the anomalies a technical process meets, passed in a problem report |
| Investigation | Investigate and analyse each problem of the assessment, its root cause included, and have its solution decided |
| Action | Define, for each problem of the assessment, the action it needs - corrective, preventive, an improvement or another -, and direct it |
| Other triggers | You should define such an action also when tasks or constraints change or planning assumptions prove wrong |
| Reassignment | You should consider replanning or reassigning personnel, tools and infrastructure where a nonconformity or unreadiness is found |
| Impact | You should determine, regulate and control each change's impact on cost, schedule, technical scope and process definitions |
| Process change | You should consider whether an action changes how the life cycle processes are implemented and performed |
| Correction | When the goals are not achieved, correct the deviations from the plan and prevent the problems from recurring |
| Problem report | Record each problem and its solution in its problem report, keep each problem in the problem resolution of the quality assurance process, and record each action on a problem with its state in the corrective action register |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as the project plan, the schedule, the agreement or a process definition, pass a change request to that process, which decides it, rather than changing that output |
| Replanning | Include replanning in the solution of a problem or in a redirection that needs a change of the plans, passing that change to the project planning process by the step Others' outputs |
| Unacceptable risks | Pass each unacceptable risk the assessment finds, with the information needed to respond to it, to the risk management process |
| Follow-up | Follow the execution of the results and recommendations of the assessment through to their completion |
| Recurrence | You should use the assessment results and the plan's update to prevent recurrence |
| Actions analysed | You should record and analyse each action for adequacy and timeliness |
| Lessons | Record the lessons learned and the data of the project, such as those the analysis of a problem yields or those of a completed project, so that they are available to future projects and to process improvement, for the knowledge management and the life cycle model management processes to distribute them |
