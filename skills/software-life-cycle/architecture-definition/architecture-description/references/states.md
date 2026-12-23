# States of the architecture description

## States

The states below belong to a version of the description.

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
| Evaluated | has its architecture evaluated, with no problem left open but those under Not settled |
| Reviewed | has passed the reviews the step Reviews of `architecture-definition` requires |
| Baselined | is accepted; the parts of the system are designed, built and changed to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an architecture is defined or changed, or an architecture in use has no description and the work needs it | the first version in the place the project keeps its architecture in, with its identification and what is known |
| Evaluate | the agent | each element of `references/elements.md` a reader needs is recorded | the results of the evaluation steps of `architecture-definition` recorded, no problem left open but those under Not settled, and the checks of `SKILL.md` passed |
| Review | those conducting the reviews the step Reviews of `architecture-definition` requires | the version is evaluated | the review minutes of each review passed; where the step requires none, nothing further |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the architecture is approved, a decision to keep the system as built where it differs from the description included | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the system is retired, or another description takes over | the version marked no longer in force and kept with its baselines |
