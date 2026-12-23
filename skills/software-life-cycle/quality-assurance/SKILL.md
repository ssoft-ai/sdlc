---
name: quality-assurance
description: Evaluates a project's products and processes against their criteria, keeping independent, recorded evidence, and resolves the problems found. Use when work is checked against the project's rules, with the independence they require, before a merge or delivery; when a defect or nonconformity is recorded and tracked to resolution; when the cause of a bug, a crash, a hang, a regression or a flaky test is sought or fixed; when review comments or findings are received and answered; when a known defect is accepted or deferred; when audited.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Quality assurance

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the quality assurance process: the project gains confidence that its quality requirements will be met - its products, services and processes are evaluated for conformance, and each problem found is resolved.
Carry out its tasks under the organization's policy and procedures for quality assurance, where set.

| Term | Stands for |
|---|---|
| quality assurance evaluation | a check of a product, a service or a process of the project against criteria that leaves evidence |
| criteria | the requirements, the agreement, the standards, the project's rules and plans, such as tests, readiness criteria, review requirements and automated checks |
| quality record | the evidence an evaluation leaves, in the form the project defines, such as the results of the checks run, the review minutes or a problem report |
| quality assurance strategy | what the project has recorded on how its evaluations run, such as which checks run on which product, by whom and the record they leave |
| nonconformity | a criterion not met, such as a failing check or an unmet review requirement |
| incident | a deviation or an unexpected event, condition or situation in the life cycle, such as a failed run of the automated checks, a user's report or an error in operation |
| problem | a difficulty, an uncertainty, or an undesired event or condition requiring investigation and corrective action, such as a defect, a recurring failure or a nonconformity |
| problem resolution process | the means the project handles problems with, such as the place it keeps its problem reports |
| quality management, as a receiver | whoever sets the project's rules on quality, such as the owner or the maintainers |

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
| the project records no quality assurance strategy or plan, or none covering the work at hand, or the strategy, the plan, the form of the quality record or the independence of quality assurance is defined or changed | `references/planning.md` | Planned activities |
| an incident or a problem is met or answered, such as a defect report, a problem outside the assigned work, or a problem accepted, deferred or closed | `references/problems.md` | Problems found |
| the cause of a failure is sought or a failure is corrected, such as a wrong result, a crash, a hang or a failing test | `references/failure-causes.md` | Problems found |
| findings of a review or an evaluation are received on a work product of the project | `references/findings.md` | Problems found |
| an audit is planned, conducted or answered | `references/audit.md` | Evaluation |
| the project's processes, the tools and the environments supporting them, or the skills of its personnel are evaluated, or the strategy or the plan sets a process evaluation | `references/process-evaluation.md` | Evaluation |
| the work runs under an agreement with an acquirer, a supplier or a subcontractor | `references/agreement.md` | Evaluation; Results |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Planned activities; Evaluation |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: procedures implemented, criteria defined, evaluations performed, results provided.

The tasks apply whenever a product, a service or a process of the project is evaluated, from a change before it enters a baseline - "check this change before it goes into the main branch" - to a release before its delivery.

| Step | What the agent does |
|---|---|
| Planned activities | Carry out the quality assurance activities the strategy or the plan sets for the product or the process |
| Criteria and methods | Define, before an evaluation, its criteria and methods - the criteria from the organization's quality criteria, the agreement's acceptance criteria and the project's rules, the methods such as review, inspection, testing, audit and analysis -, and record them as the quality criteria and, for a release, the product release criteria |
| Evaluation | Evaluate quantitatively the system itself and the products and services supplied or produced for it, within it and for stakeholders outside it, with their documentation, for conformance to the criteria, the agreement, the standards and the instructions, and for having been carried out under the plans, to the confidence the quality requirements need |
| Risks forecast | Forecast the risks this evaluation shows |
| Process as a system | Analyse how the people, the tools, the inputs and the decisions behind what was evaluated act on each other, and record what of it puts further results at risk |
| Verification and validation | Check that the verification and the validation of the life cycle processes' outputs are performed to determine their conformance to the specified requirements |
| Own work | Call your evaluation of a product you created or changed your own, never an independent one |
| Independent evaluation | Leave the independent evaluation the strategy requires, such as another participant's review or an audit, to the party the strategy names |
| Quality record | Create and maintain the evidence of each evaluation as a quality record in the form the project defines, and record the assessment data and the process performance data it yields, and a review in the review minutes |
| Records and reports | Create and maintain records and reports on the quality assurance activities, their performance, the problems and their resolutions, as the organization and the project require, and as the request, the requirements or the records state the requirements of the regulatory bodies |
| Information management | You should create and keep those records and reports through the information management process |
| Results | Keep the records and reports safe and distribute them only to those authorized, and provide the evaluation results, consistent with the quality management policy and procedure and the requirements, to the relevant stakeholders, the owners of what was evaluated and quality management included |
| Other receivers | Leave to the information management process the passing of a record or a result to a receiver outside the project that neither this skill, the strategy nor the agreement designates |
| Alignment | You should align the results of quality assurance with those of quality management and with the general requirements for a quality management system |
| Further activities | You may carry out further quality management activities under the general requirements for a quality management system |
| Problems found | Identify the incidents and problems an evaluation meets, the nonconformities with the agreement included |
