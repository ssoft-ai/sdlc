# States of the procedure

## States

The states below belong to a version of the procedure, as its versions coexist, such as on branches.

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

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed |
| Checked | has passed the checks of `SKILL.md` and each review required of it |
| In force | is the way the element is built, in the line of the code the project releases from |
| Superseded | is replaced by a later version, and is kept so that the releases built by it can be built again |
| Retired | no longer applies, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the work sets up a way of building that no procedure covers | a draft holding the steps known |
| Check | the agent; those conducting a review, where a rule of the project requires one | the version holds each part of the form it needs | the checks of `SKILL.md` passed, and each review required passed |
| Rework | the agent | a change of a version not yet in force is needed | the parts it concerns open to change |
| Put in force | the agent, through the configuration management process | the version is checked | the version in the line of the code the project releases from |
| Revise | the agent | a change of a version in force is decided, or is a part of work already decided, such as a new tool of the build | a new version in Draft; the version in force stays so until the new one takes its place |
| Supersede | the agent, through the configuration management process | a later version is put in force | the version retrievable with the code it built |
| Retire | the agent, on the decision that retires it | the element is no longer built, another procedure takes over, or the work on the version is stopped | the version no longer offered as the way to build, and kept as a record |
