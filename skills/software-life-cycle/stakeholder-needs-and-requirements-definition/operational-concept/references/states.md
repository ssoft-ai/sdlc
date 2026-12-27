# States of the concept

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The concept |
|---|---|
| Draft | is being worked out with those it concerns |
| Agreed | is the picture the requirements and the design follow |
| Dropped | was given up before it was agreed, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | no longer applies, as the system is no longer used or not built |

## Transitions

Move a version of the concept between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a concept is asked for, or the user agrees to form one where the project has none | a draft holding the elements known |
| Revise | the agent | the use of the system, its surroundings or its users change, or a trial shows that the concept is wrong | a new version in Draft; the agreed version stays so until the new one is agreed |
| Agree | those who will use and operate the system, or who speak for them; the agent, who records it | the draft passes the checks of `SKILL.md` and is presented to them | the agreement recorded, with who gave it, and the version named to those who work to it |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is agreed | the earlier version marked and retrievable |
| End | the agent, on the decision that retires the system or gives it up | the system is no longer used or not built | the reason recorded |
