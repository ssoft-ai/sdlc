---
name: human-resource-management
description: Provides a project with the people it needs and keeps up what they can do. Use when someone is hired, joins, takes over or leaves a role, such as a new maintainer, reviewer or contractor; when it is asked who can do a task, or a skill is missing; when training, onboarding or mentoring is planned or given; when a team is formed or its authority set; when a person's work is evaluated; when projects need the same people. Not for agents or tools, for splitting work into tasks, nor for granting access rights.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Human resource management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the human resource management process: the projects have in time the people they need, and these can do their work and want to go on doing it.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever disposes of the people of the project, such as the owner or the maintainers |
| personnel | the people who do the work of the project, such as maintainers, developers, reviewers and regular contributors; an agent is a means of work and not one of them |
| skill | what a person can do, by what they have done, learned or been certified in |
| assignment | a person is given a role or a task, with the responsibility and the authority that go with it |

Leave these to another process:

| Act | Process |
|---|---|
| access rights are granted or revoked | infrastructure management; information management decides where they concern information |
| an agent, a tool or another means of work is provided | infrastructure management |
| people or training are bought from outside | acquisition |
| operators or users are trained for a release | transition |
| what people know is recorded and shared | knowledge management |
| the work is split into tasks and scheduled | project planning |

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
| people are recruited, or planned for beyond a certain role, such as by retention or a pool of personnel | `references/recruitment.md` | Need; Obtaining |
| a skill is to be developed, such as by training, onboarding or mentoring | `references/training.md` | Obtaining |
| a team is formed or changed, or teams are to work together | `references/teams.md` | Assignment |
| a person's work is evaluated, or a person is supported, motivated or helped in their career | `references/evaluating-work.md` | none: a task of its own |
| projects need the same people, or a person is bound to another project | `references/several-projects.md` | Assignment |
| the system needs operators for its operation, maintenance or disposal | `references/operators.md` | Need; Obtaining |
| it is evaluated how well the organization is provided with people, or what they do for the system | `references/process-evaluation.md` | none: a task of its own |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | any step of Filling a role |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Filling a role

Outcomes served: skills identified, people provided, skills developed.

Carry out these steps where a role or a task needs someone.

| Step | What the agent does |
|---|---|
| Need | Identify what the role asks for, and record it as the human resource needs analysis, by the work at hand and the work expected |
| Skills at hand | Identify and record who has these skills already |
| Skills known | Pass the skills recorded to the knowledge management process, as far as Place of records allows |
| Shortfall | Where a skill is missing, or only a single person has it, name it, with what the work meets without it |
| Criteria | Set and record objective criteria for candidates before you compare them |
| Person and project | Weigh in an assignment what the project needs and what the person needs or wants to learn |
| Decision | Leave the choice of a person to the organization, and present what you have found against the criteria |
| Obtaining | Obtain someone who meets the need by the plans in force, such as by an assignment, training, hiring or from outside |
| Assignment | Record who has the role, with its responsibility and the authority given, where the project keeps its roles |
| Access rights | Pass the granting of the rights the role needs to the information management and the infrastructure management processes |
| Agreement | Record the agreement under which the person works, where there is one, such as an employment contract or a contributor agreement |
| Security | Tell the person which threats to information bear on the role and what they answer for, and give them what they need to keep to the security policy |
| Security recorded | Record what they were told and given in the personnel record |
| Others engaged | Inform and equip in the same way a stakeholder of the system the organization engages |
| Plan | Pass the staffing and the training the project needs to the project planning process |
| Mix | You should check that trained people of each kind the planned work needs are there in time |

## Leaving a role

Outcomes served: people provided.

Carry out these steps where someone, or a stakeholder the organization engages, leaves a role or the project, for whatever reason.

| Step | What the agent does |
|---|---|
| Handover | See to it that their tasks are handed over, and record it |
| What only they know | You should have what only they know recorded before they leave, by the knowledge management process |
| Access rights | Pass the revocation of the rights that went with the role to the information management and the infrastructure management processes |
| Role | Fill the role anew, or say what happens to its work |

## Records of people

Outcomes served: skills developed.

| Subject | What the agent does |
|---|---|
| Records | Keep for each person of the personnel the personnel record, the training record with their skills and completed training, and the personnel evaluation record |
| Place of records | Keep these records only where, and open only to whom, the policy of the organization or its decision allows |
| Public places | Do not put them into anything open to the public, such as an issue or a file of a public repository |
