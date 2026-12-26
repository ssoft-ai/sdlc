---
name: configuration-management
description: Keeps project files, dependencies and baselines under control - each change decided and recorded, the history kept, releases approved. Use when a change is committed or merged into a baseline - its approval and record, not the build of the whole; when a branch, tag or version is created, rewritten or deleted; when branching or release rules are set; when a release is approved, not deployed.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Configuration management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the configuration management process: the system elements and the configurations are managed and controlled over the life cycle, the product is kept consistent with the definition of its configuration, and the integrity of the identified outputs of the project, the software items among them, is established, maintained and made available to the stakeholders.
The process defines and forms the required configurations, manages their changes, controls their integrity and gives the stakeholders authorized access to them throughout the life cycle.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | Stands for |
|---|---|
| configuration item | an item the project places under configuration management and manages as a unit, such as source code, a build or configuration file, a document, the version of an off-the-shelf product the software uses, or test data |
| baseline | an agreed, recorded state of configuration items that the next change rests on and that changes only through change control, such as the line of development the project releases from, an identified version or a release |
| configuration management strategy and plan | the rules the project records for its configuration management, such as those for the lines of development, the versioning, the change control and the releases, in a plan of their own or in its rules for contributors or the conventions of its version control system |
| request for variance | a request to accept an item that departs from its requirements or its recorded configuration, also called a deviation, a waiver or a departure |
| configuration status information | the information on the status and the history of the items, the baselines and the releases, which the configuration record holds and its reports give, such as the configuration status report |
| accepted | of an output of a process, such as a requirement, the design or the code: accepted by a decision, as the project records it |

You may change the working copy, and a line of development that is no baseline, as part of the requested work.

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
| the project records no configuration management strategy or plan covering the items or the work at hand, or the strategy or the plan is defined or changed; or the backup, storage, archiving, retrieval, handling or delivery of the items is planned | `references/planning.md` | Strategy in force |
| configuration items, their structure or their identifiers, or the baselines the project establishes, are defined or changed, such as for a new component or dependency | `references/identification.md` | Request; Description |
| the configuration status information, a report of it or the product release information is produced, kept or looked up, such as a status report, the history of an item, a changelog or release notes | `references/status-accounting.md` | History |
| a configuration audit or another evaluation of the configuration is planned, due or held | `references/audit.md` | Verified; Tracking |
| a release or a delivery of items is prepared, approved or tracked, or master copies of the items are kept | `references/release.md` | Tracking |
| an item performs a function critical to safety or security | `references/critical-functions.md` | Request; Change control |
| the project works under an agreement with an acquirer, or with suppliers whose elements are part of the system | `references/supply-chain.md` | Request; Approval |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Strategy in force; History |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: items managed, baselines established, changes managed, status maintained.

The tasks apply whenever a change of a configuration item is proposed, decided, made or entered into a baseline, whatever process makes it, from a fix committed and merged - "fix the parser" - to a change of a controlled document.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the configuration management strategy and plan the project records, and carry out the plan |
| Request | Define and record each change request and each request for variance, whatever process or party raises it and whatever configuration item it concerns, such as the correction a corrective action or a diagnosed error needs, a change of an infrastructure element, a knowledge asset or a controlled document, or a proposal of the acquirer or a supplier under an agreement |
| Evaluation | Coordinate, analyse, evaluate and categorize each request, and have it decided - accepted and implemented, or rejected and closed -, recording the evaluation and the decision with the request |
| Impact | Evaluate for each request the impact of the change on the project's plans, costs, benefits, risks, quality and dates, stating "none" for each it does not affect |
| Risks forecast | Forecast the risks of the change |
| Process as a system | Analyse how the change and the work of making it act on the other items, on the changes under way and on the work of those who rely on them, and record it with the evaluation |
| Need against impact | You should compare in the evaluation the need for the change with its impact |
| Performer | Assign for each change the performer responsible for presenting and implementing it |
| Approval | Submit each request for analysis and approval to the party that decides it, such as a configuration control board the strategy names |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as a requirement, the design, the code or the project plan, or the correction of a nonconformity found in it, and no decision opening an act of this skill, such as an approved change request, carries that change, pass a change request to that process, which decides it, rather than changing that output |
| Change control | Change a baseline only by the change control method the project has adopted for it, such as the review and the merge of a pull request |
| Concurrent changes | Control concurrent changes of the same item by independent performers, other agents included, so that none overwrites another |
| Conflicting changes | Resolve a conflict between concurrent changes by keeping each change or by presenting the conflict for a decision |
| Uncommitted edits | Leave the user's edits that are not under version control yet as they are: discard, move or record them only on the user's request |
| Another version | Look at or run another version of an item outside the user's working copy |
| Verified | Have each change verified before it enters a baseline |
| Items only | Enter into a baseline only configuration items, never what the project does not place under configuration management, such as a build output, a local setting or a credential |
| Tracking | Track and manage each approved change of a baseline and each request for variance until its closure - the item implemented, verified and released -, recording its state with the request |
| Closing a change | You should prioritize, plan and close the changes, leaving the changes themselves to the technical processes and their confirmation to the verification and validation processes |
| Traced | Trace each approved change to its request, its implementation and its release, so that a check can trace each modification, its reason and its authority |
| Reason and authority | Record each change in the configuration record with its reason and its authority, referring to the request that carries it, such as its change request |
| History | Keep the history of each item by a mechanism registering the items, their submission and their release, so that a baseline can be restored |
| Description | Keep the description of each configuration item current |
