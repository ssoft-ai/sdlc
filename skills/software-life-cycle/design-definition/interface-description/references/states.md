# States of the description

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
| Evaluated | has its design evaluated, with no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is agreed by the sides that can be asked; each side builds and works to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the architecture names an interface that its sides build or change apart and that has no description, or an interface in use has no description and the work needs it | the first version where each side finds it, with its identification and what is known |
| Evaluate | the agent | the parts of the form the interface needs are recorded | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks of `SKILL.md` passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed, and agreed by the sides that can be asked | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the interface is decided, a decision to follow a side that works otherwise than described included | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the interface is no longer used, or another takes its place | the version marked no longer in force and kept with its baselines |
