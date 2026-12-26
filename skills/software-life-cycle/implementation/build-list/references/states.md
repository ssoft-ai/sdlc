# States of the list

## States

A list that only sets what is to be built stays Set; the states from Complete on belong to the list of a build that was made.

```mermaid
stateDiagram-v2
    [*] --> Set: Set
    [*] --> Complete: Record
    Set --> Set: Change
    Set --> Complete: Record
    Set --> Dropped: Drop
    Complete --> Released: Release
    Complete --> Wrong: Find wrong
    Released --> Wrong: Find wrong
    Wrong --> Complete: Correct
    Complete --> Disposed: Dispose
    Released --> Disposed: Dispose
    Wrong --> Disposed: Dispose
    Dropped --> [*]
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The list |
|---|---|
| Set | says what a build is to take, and is read by the build or by the one who builds |
| Complete | says what a build that was made did take |
| Released | belongs to a build that was released, and is not changed any more |
| Wrong | was found not to agree with its build, and nobody relies on it until that is cleared up |
| Dropped | was given up, as the build is not made by it |
| Disposed of | is no longer kept, as nothing built by it is in use |

## Transitions

Move a list between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Set | the agent | a build is to be made from parts that have to be fixed beforehand | the parts, their versions and the order in the place the build reads |
| Record | the tool that builds; whoever builds, where no tool does | a build has ended without an error | what each part of the form asks for, taken from the build itself, beside its result |
| Change | the agent | a part, a version, a setting or the order is to change | the change by the change control of the project, so that a former list can still be read |
| Release | the agent | the build is approved as a release | the list kept with the release, as long as the release |
| Find wrong | whoever finds it; the agent, who records it | a part in the build is another than the list says, or is missing in it | the difference with the list, and those told who relied on it; a build that holds a wrong part is made anew, with a list of its own |
| Correct | the agent, on what the build itself shows | the list was wrong and the build is right | the correction visible as one, with its reason |
| Drop | the agent | the build is not to be made, or not from these parts | the reason, where others knew of it |
| Dispose | the agent, by the time the project sets for its builds | the build is no longer kept or used anywhere | the list removed, or kept with the history where that costs nothing |
