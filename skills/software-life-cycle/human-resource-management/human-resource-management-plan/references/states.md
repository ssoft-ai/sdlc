# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Fill a role
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed; nobody is promised or refused anything by it |
| In force | is what people are looked for, assigned and developed by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the plan is asked for, or work cannot be done with the people at hand | a draft holding the elements known, the need first |
| Put in force | the party that leads the organization or the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision, with the money it takes | the decision recorded, those with a part in it told, and whoever it changes something for told in person before the others |
| Fill a role | the party that chooses the person; the agent, who records it | someone is found for a role | the role marked as filled with the date from which it is, the other candidates answered, the assignment recorded, and those who wait for the role told |
| Revise | the party that decided on the plan; the agent, who records the decision | the need or the people at hand change, such as when someone leaves or a project begins, or a next look finds that the plan does not hold | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns told |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded, and candidates already spoken to answered |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and each role still open passed to the other plan or given up, with its candidates answered |
