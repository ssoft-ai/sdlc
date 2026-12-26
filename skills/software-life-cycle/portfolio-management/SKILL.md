---
name: portfolio-management
description: Has the organization's projects chosen, started, looked at again and closed, and settles what money, people and authority each gets. Use when a new project, product or major version, in a repository of its own or not, is proposed or to be started; when it is asked which of several ideas or projects comes first; when money or people are divided among projects; when it is asked whether a project is still worth it, or it is to go on, change course, be paused, cancelled or closed; when the goals of the organization, its list of projects or the way it judges them are set up or changed. Not for finding out what a problem needs, for planning the work inside a project or tracking it against its plan, nor for shutting software down.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Portfolio management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the portfolio management process: the organization starts the projects its goals need, gives them the means and the authority they need, and keeps asking whether each still justifies what is spent on it.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever decides which projects are carried out and with what means, such as the owner, the maintainers or the customer of the work |
| project | work with its own purpose, resources, management and decision to start, such as a product, a new major version or a major change |
| potential project | a project that is proposed and not decided on |
| portfolio | all projects of the organization, the potential ones included; where there is no other, the project at hand |
| project manager | whoever the organization has lead the project; where it names nobody, the owner |
| agreement | the contract or the order the project delivers under; for a project that has none, its goals and expected results as recorded |
| organization strategy | what the organization has recorded of its business goals, its priorities and the limits of its means |
| portfolio record | the list of the projects with their states, the decisions on them, and the portfolio management methods, by which the organization judges its projects; for a single project, a page where it keeps its decisions is enough |

The authorization of a project is the decision that opens its work, and a change of course, a pause or a cancellation is a decision at a gate, by the rules of `software-life-cycle`.
You should treat a change of existing software that needs a project of its own, such as an extension or a modernization, as a new project, whose authorization opens its development stage.
The end of a project is not the end of the software it made.

Leave these to another process:

| Act | Process |
|---|---|
| it is found out what a problem needs, and by which kind of solution | business or mission analysis |
| the plans of a project are drawn up | project planning |
| the status of a project is determined, and its work brought back to its plan | project assessment and control |
| an agreement with a customer or a supplier is changed or ended | supply; acquisition |
| software is withdrawn from use | disposal |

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
| it is settled or changed how the organization judges its projects | `references/methods.md` | Methods |
| the organization runs or plans other projects too, or projects share people, money, systems or parts | `references/several-projects.md` | Evaluation; Selection; Means; Recommendation of `references/assessing.md` |
| it is asked whether a project under way is still worth it, or it is to go on, change course, be paused or cancelled | `references/assessing.md` | none: a task of its own |
| a project is finished, or is to be closed or taken off the list of projects | `references/closing.md` | none: a task of its own |
| a project develops, uses or supports an AI system, as `software-life-cycle` defines one, or would | `references/ai-system.md` | Opportunities; Means; Risks of `references/assessing.md` |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Choosing the projects

Outcomes served: opportunities qualified.

Carry out these steps where a project is proposed, or it is asked which comes first.
Where only the goals of the organization are to be settled, the steps on its strategy are enough.
You may leave out a step of this section or the next whose result the organization already holds or whose subject the work does not touch.

| Step | What the agent does |
|---|---|
| Strategy | Collect what the organization has decided on its strategic goals, its priorities and the limits of its money, people and other means |
| What bears on it | Collect also what bears on its strategic decisions, such as the market, the legislation or the political situation |
| Record of the strategy | Record both in the organization strategy |
| No strategy set | Where the organization has set nothing, take what the user states for the work |
| Opportunities | Identify which new or changed capabilities or missions the organization could take up; an explicit request names its own |
| Where to look | You should look for them also in the strategy of the organization, in its operational concept, and in an analysis of what is missing or possible |
| Known needs | You should take over a need the business or mission analysis process or the stakeholder needs and requirements definition process has identified, rather than define it anew |
| Business needs | Analyse and record as the market analysis report which business need or opportunity each potential project answers, in which new or changing field, and with which chances and risks there |
| Methods | Evaluate the potential projects by the portfolio management methods |
| No methods set | Where the organization has set none, propose with the result the criteria you used |
| Evaluation | Determine for each its goals, objectives and expected results, its risks and what stands in the way of its success, and evaluate its probability of success, its costs and its benefits |
| Fit | Evaluate whether each can be carried out, and whether it agrees with the strategy and the plans of the organization |
| Further features | You should look also at whose interests count for each and how much, what it depends on, what limits it, which means it needs and who else wants them |
| Closer look | You should have an alternative that needs a detailed analysis examined by the system analysis and the decision management processes |
| Threshold | You should set what a project has to reach to be carried out |
| Selection | Put the potential projects in the order of their priority, and present for decision which to carry out, which not, and which need more information first |

## Starting a project

Outcomes served: projects defined, resources allocated, authority defined.

Carry out these steps once it is decided that a project is to be carried out; a request to start it is that decision.
Record their results in the project authorization record.

| Step | What the agent does |
|---|---|
| Not evaluated yet | Where the project has not been evaluated, do so by the steps Evaluation and Fit above |
| Aim | Define the scope of the project, its goals, its objectives, the results expected and the stakeholder requirements it is to meet |
| Outputs | You should define what it is to deliver |
| Management | Define who manages it, with their duties, accountability and authority |
| Team | Define the roles its team needs, with the responsibility, accountability and authority of each, and pass them to the human resource management process |
| Means | Define the resources, the budget and the constraints of the project, and allocate to it what it needs to reach its goals |
| Reporting | Define what is reported on it, and the milestones at which its execution is reviewed and directed |
| Plans | Have its plans, the technical ones included, developed and agreed by the project planning process |
| Authorization | Have the organization authorize the project to begin carrying out these plans |

## Decisions and their record

Outcomes served: opportunities qualified, projects defined, authority defined, projects sustained, projects redirected or terminated, projects closed.

| Subject | What the agent does |
|---|---|
| Decision | Where a decision on a project or on the portfolio is still open, leave it to the organization, and present it with its grounds, the options and what you recommend |
| Its record | Record each such decision in the portfolio record, with who took it and on what grounds |
| Projects | Keep in the portfolio record every project with its state: those recommended, the potential ones with their priority, those under way with their latest assessment, those paused, to be stopped or closed, those rejected or not recommended for another reason, and those waiting for information |
| Passed on | Tell the project manager, where that is not the user, what was defined for and decided on the project, and keep the message as the communication record |
