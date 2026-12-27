# States of the procedure

## States

The states below belong to a version of the procedure, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed; its new and changed content is not yet checked |
| Checked | has passed the checks of `SKILL.md` and each review required of it, no problem left open |
| Baselined | is entered into the baseline, or into the line of the code the project releases from; the testing of its test item follows this version |
| Superseded | is replaced by a later version baselined; kept as a record, retrievable under its version |
| Retired | is not in force and no longer worked on; kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening a test that no procedure of the project carries yet, such as an explicit request naming it, or a verification action the verification strategy or plan sets that lacks its procedure | the first version in the place the project keeps its tests, under its name and with the test cases known |
| Check | the agent; those conducting a review of the procedure, where the verification plan or a rule of the project requires one | the version holds each part of the form it needs | the checks of `SKILL.md` passed and recorded, and each review required passed and recorded, no problem left open |
| Rework | the agent | a change of a version not yet baselined is needed or decided, whatever raised it, such as a problem found in the procedure itself, not in the test item, or a new baseline of a work product the procedure is built to that the version no longer meets, such as the requirements, the design or the test plan | the problem or the change recorded, and the parts of the procedure it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is checked, and the requirements, the design properties and the interfaces it tests are accepted | the version in the baseline, or in the line of the code the project releases from where the project keeps the procedure with the code, identified by its version, and passed to its receivers |
| Revise | the agent | a change of a baselined version is decided, whatever raised it, such as a change request, a problem report on the procedure, an explicit request, or a new baseline of a work product the procedure is built to that it no longer meets | a new version in Draft, taken from the baselined version and holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined in its place | the version kept as a record, retrievable under its version |
| Retire | the agent, on the decision that retires the procedure or the version | the procedure or a version of it ceases to apply, such as when the software it tests is retired or replaced, the requirements it tests are removed, another procedure takes over its test cases, or the work the version serves is stopped by a decision | each version concerned that is not superseded marked no longer in force and kept where the project keeps its records |

Where the means the project keeps the procedure in do not show the state of a version, record the state with it, such as in its change.
