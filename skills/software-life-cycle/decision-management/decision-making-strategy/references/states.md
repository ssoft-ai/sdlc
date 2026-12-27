# States of the strategy

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Fill a gap
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The strategy |
|---|---|
| Draft | is being formed, and gives nobody the right to decide |
| In force | is what decisions are brought, taken and recorded by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer holds, as the project has ended or another strategy has taken its place, and is kept, as decisions were taken by it |

## Transitions

Move a strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is asked for, decisions are taken by habit and this does harm, or decisions keep coming up that no strategy covers | a draft holding what is known for each part of the form, with each question to those who decide marked |
| Put in force | the party that has the authority over the decisions of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded with its date, those who decide by it and those who bring questions told, and the questions waiting now sorted by it |
| Fill a gap | the party that decided on the strategy; the agent, who records the answer | a question comes up that fits no kind, or more than one, or whose decision maker is gone | the question answered by that party, and the answer worked into the strategy, so that the next one like it finds its place |
| Revise | the party that decided on the strategy; the agent, who records the decision | the people or the duties change, a next look shows that decisions wait, are opened again or go round it, or a change is asked for | the change recorded with its reason, the former text retrievable, those it concerns told, and said by which text the questions open now are decided |
| Drop | the agent, on the decision that drops it | the strategy is no longer wanted | the reason recorded, and those who worked on it told |
| End | the agent, on the decision that ends it | the project ends, or another strategy takes its place | the end recorded, each question still open passed to someone, and the decisions taken kept where they can be found |
