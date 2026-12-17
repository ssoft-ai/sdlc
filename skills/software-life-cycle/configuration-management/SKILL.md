---
name: configuration-management
description: Keeps project files, dependencies and baselines under control - each change decided and recorded, the history kept, releases approved. Use when a change is committed or merged into a baseline - its approval and record, not the build of the whole; when a branch, tag or version is created, rewritten or deleted; when branching or release rules are set; when a release is approved, not deployed.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Configuration management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the configuration management process: the project
manages and controls its system elements and configurations over the life cycle and keeps the
integrity of its identified outputs. Follow the organization's policy and procedures
for configuration management, where the organization has set them.

| Term | For a change under version control |
|---|---|
| configuration item | what the project placed under configuration management: source code, build and configuration files, documents, the versions of the off-the-shelf products it uses, test data |
| baseline | an agreed, recorded state of the items the next change rests on: the approved line of development, an identified version, a release |
| configuration management strategy and plan | what the project has recorded - the rules for the lines of development, versioning, change control and release, in its rules for contributors or the conventions of its version control system |
| change request | a recorded proposal of a change; a request for variance is a deviation, a waiver or a departure |
| approval of a change | the decision of the authority the configuration management strategy names - the reviewer the project's rules require, the maintainers -; else the user |
| change history, change control record | the version control history, with each change's reason and authority |

For a small change, you may leave out the step "Impact", scaling the process to the change
(`software-life-cycle`).

You may change the working copy, and a line of development that is no baseline, as part of the requested work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the strategy or plan is set or changed - the strategy for parallel lines of development -, or the project has recorded none; items are backed up, stored, archived or handed over | `references/planning.md` | Change control; Approval; History |
| items, their structure, identifiers or baselines are defined - a new component | `references/identification.md` | Items only; Description |
| the project works under an agreement with an acquirer, or with suppliers whose elements are part of the system | `references/supply-chain.md` | Third-party components; Request |
| a changelog, release notes or a status summary is produced, or item history is looked up | `references/status-accounting.md` | History |
| a configuration audit or another configuration check is due | `references/audit.md` | Tracking |
| a release or a delivery is prepared, approved or tracked | `references/release.md` | Tracking |
| an item performs a function critical to safety or security | `references/release.md` | Request |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Items only; History |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Changing an item under configuration management

Outcomes served: items managed, baselines established, changes managed, status maintained, releases
approved, requirements distributed.

The common situation is a change to the project's files under version control, from the request to
the changed baseline - "fix the parser".

| Step | What the agent does |
|---|---|
| Request | Define and record each change request and request for variance, including a corrective action's correction, a diagnosed error's fix, and a change to an infrastructure element, a knowledge asset or a controlled document |
| Change control | You should change an agreed baseline only by the change control method the project adopted |
| Evaluation | Coordinate, analyse, evaluate and categorize each request, and have it decided - accepted and implemented, or rejected and closed -, recording the evaluation and the decision with the request |
| Impact | Name the impact of the change on the plans, costs, benefits, risks, quality and dates, stating "none" where it has none, forecasting the risks and analysing the process as a system |
| Performer | Assign for each change the performer responsible for presenting and implementing it |
| Need against impact | You should compare in the evaluation the need for the change with its impact |
| Items only | You should baseline only configuration items: no build output, local setting or credentials |
| Third-party components | You should treat a third-party component of the product as a configuration item with its version and source recorded - an off-the-shelf product of a fixed version |
| Description | Keep the description of each configuration item current |
| Reason and authority | Record each change with its reason and authority in the change history, referring to the change request |
| Concurrent changes | You should control concurrent changes of the same item by independent performers, other agents included: overwriting none, resolving a conflict between them keeping each change or presenting it as a decision |
| Approval | Submit the request for analysis and approval to the parties the strategy names, never approving your own request |
| Tracking | Track and manage each approved change of a baseline and each request for variance until closure: the item implemented, verified and released |
| Verified | Have each change verified before it enters a baseline |
| Traced | Trace each approved change to its request, its implementation and its release |
| Closing a change | You should prioritize, plan and close the changes, which the technical processes make and verification and validation confirm |
| History | Keep the history of each item by a mechanism registering the items, their submission and their release, so that a baseline can be restored |
