# States of the description

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The description |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the work follows |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, with no description in its place, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a description is asked for, or the user agrees to form one where the process has none | a draft holding what is known for each part of the form |
| Revise | the agent | the process is to go differently, or goes differently already | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that sets the project rules; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, those who take part in the process told what is different and from when, and the pages that tell the former way brought in line or named to those who keep them |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the agent, on the decision that ends it | the process is no longer carried out | the end recorded with its date, and those who relied on its results told |
