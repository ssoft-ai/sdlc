# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Draft: Try
    InForce --> InForce: Try
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and cannot be counted on |
| In force | is what a failure is met with |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a response to a risk needs one | a draft holding what is known for each part of the form, what is not tried marked |
| Put in force | the party that answers for the service; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, those named in the plan informed, and the copies where the plan says they lie |
| Revise | the party that answers for the service; the agent, who records the decision | a try, an incident or a change of the system shows the plan wrong or incomplete, and the change is presented for the decision | the change recorded with its reason and the decision, the copies replaced, and those it concerns informed |
| Try | those the plan names | the plan is to be put in force, the time the plan sets for a try has come, or something the plan rests on has changed | the result recorded with its date, the times taken and what did not work |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the service ends, or another plan takes the place of this one | the copies withdrawn |
