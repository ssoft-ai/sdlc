# States of the description

## States

The states below belong to a version of the description, as its versions coexist.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Evaluated: Evaluate
    Evaluated --> Reviewed: Review
    Evaluated --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the description |
|---|---|
| Draft | is being formed or revised; its new and changed content is not yet evaluated |
| Evaluated | has its design evaluated and the results recorded, no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is accepted and baselined; the software is built to this version |
| Superseded | is replaced by a later version baselined; kept with its baseline as a record |
| Retired | is no longer in force nor worked on; kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening the design of a software item the project keeps no description for, an explicit request naming a design decision included | the first version in the place the step Rationale of `design-definition` names, with its identification and the design known |
| Evaluate | the agent | the design is recorded in the form of `SKILL.md` | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks of `SKILL.md` passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, a review not passed included, or a work product the description is built to or traces to changes in a way that bears on the design, such as the software requirements specification or the architecture description | the problem or the change recorded, and the parts of the design it concerns open to change |
| Baseline | the agent, through the configuration management process | the version has passed its reviews | the baseline identified with its version, and the version passed to the receivers `design-definition` names for it |
| Revise | the agent | a change of the baselined design is decided, whatever raised it, such as a change request, a defect found in the implementation or the verification, or a new baseline of a work product the description is built to that the design no longer meets | a new version in Draft holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Supersede | the agent, through the configuration management process | a later version of the description is baselined | the version marked superseded, kept with its baseline |
| Retire | the agent, on the decision that retires the description or the version | the description or a version of it ceases to apply, such as when the software item it describes is retired or replaced, another description takes over its design, or the work a version serves is stopped at a decision gate | each version concerned that is not superseded marked no longer in force, kept with its baselines where the project keeps its records |
