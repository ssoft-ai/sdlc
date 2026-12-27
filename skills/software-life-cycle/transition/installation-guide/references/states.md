# States of the guide

## States

The states below belong to a version of the guide, as its versions coexist, such as for the releases supported.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> InForce: Put in force
    InForce --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    InForce --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the guide |
|---|---|
| Draft | is being formed or changed |
| Checked | has passed the checks of `SKILL.md` and each review required of it |
| In force | is provided with the release it is for |
| Superseded | is replaced by a later version for the same releases, and is kept as a record |
| Retired | no longer applies, and is kept as a record |

## Transitions

Move a version of the guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a guide is asked for, or a product is to be installed by others and has none | a draft holding the elements known |
| Check | the agent; those conducting a review, where a rule of the project requires one | the version holds what its readers need | the checks of `SKILL.md` passed, and each review required passed |
| Rework | the agent | a change of a version not yet in force is needed | the parts it concerns open to change |
| Put in force | the agent, through the configuration management process | the version is checked and the release it is for is approved | the version provided with the release |
| Revise | the agent | a change of the product alters what the guide says, or the guide is found wrong | a new version in Draft; the version in force stays so until the new one takes its place |
| Supersede | the agent, through the configuration management process | a later version for the same releases is put in force | the version retrievable as a record |
| Retire | the agent, on the decision that retires it | the releases it is for are no longer provided or supported, or the work on the version is stopped | the version no longer offered, and kept as a record |
