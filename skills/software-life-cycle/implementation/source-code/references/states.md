# States of the source code

## States

The states below belong to a version of the code: the code of the element as a change leaves it, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Write
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Reviewed: Review
    Checked --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the code |
|---|---|
| Draft | is being written or changed; its new and changed code is not yet checked |
| Checked | has its unit tests run and recorded and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Reviewed | has passed its code review |
| Baselined | is entered into the line of the code the project releases from or into a baseline; the software is built from this version |
| Superseded | is replaced by a later version baselined; kept in the history of the code |
| Retired | is no longer in force nor worked on; kept as a record |

Where the means the project keeps the code in do not show the state of a version, record the state with it, such as in its change.

## Transitions

Move a version of the code between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Write | the agent | the decision opening the implementation of a software element the project keeps no code for, such as an explicit request naming the code | the first version in the place the project keeps its code, such as a repository of its version control, with its identification |
| Revise | the agent | a change of the code of a baselined version is decided, whatever raised it, such as a change request, a modification request, a problem report, an explicit request, or a new baseline of a work product the code is built to that the code no longer meets, such as the design or the coding standard | a new version in Draft, taken from the baselined version and holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Check | the agent | each element whose condition holds stands in the version | its unit tests run and recorded in the test log, and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Review | those conducting the code review the step Unit test procedures of `implementation` develops for the units, to whom the code is presented, such as project personnel, users or customers, for comment or approval | the version is checked | the code review passed, and its review minutes kept as the step Test results of `implementation` keeps it |
| Rework | the agent | a change of a version not yet baselined is needed or decided, whatever raised it, such as a problem found - a failed build, unit test or check, a criterion of the evaluation not met, a code review not passed -, a decided change, or a new baseline of a work product the code is built to that the version no longer meets, such as the design or the coding standard | the problem or the change recorded, and the code it concerns open to change |
| Baseline | the agent, through the configuration management process | the version has passed its code review, and no decision in force bars the change, such as a code freeze - a period in which the project allows no non-critical change to the code | the version in the line of the code the project releases from or in the baseline, such as by a merge into the branch the project releases from, identified by its version, and passed to the receivers `implementation` names for it |
| Supersede | the agent, through the configuration management process | a later version is baselined in its place | the version kept in the history of the code, retrievable under its version |
| Retire | the agent, on the decision that retires the code or the version | the code or a version of it ceases to apply, such as when the element it implements is retired or replaced, or the work the version serves is stopped by a decision | each version concerned that is not superseded marked no longer in force and kept where the project keeps its records |
