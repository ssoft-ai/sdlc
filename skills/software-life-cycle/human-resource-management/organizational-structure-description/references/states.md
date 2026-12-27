# States of the description

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Change a holder
    InForce --> InForce: Restructure
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The description |
|---|---|
| Draft | is being formed; the duties stay where they are |
| In force | is what people turn to, decide and stand in by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | describes something that no longer exists, and is kept as a record of who answered for what |

## Transitions

Move the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the description is asked for, or it is not clear who decides or answers for something | a draft of how it is today, and, where a change is wanted, of how it is to be |
| Put in force | the party that leads the organization or the project; the agent, who records the decision | the draft passes the checks of `SKILL.md`, everyone named has agreed to their role, and it is presented for the decision | the decision recorded with the date from which it holds, everyone concerned told, and what repeats it changed with it, such as approval rules, contact lists and duty rosters |
| Change a holder | whoever may give the role; the agent, who records it | someone takes or gives up a role | the new holder or the gap entered with its date, the open matters handed over, what repeats it changed with it, and those who turn to the role told |
| Restructure | the party that leads the organization or the project; the agent, who records the decision | a change of units, roles or authority passes the checks of `SKILL.md` and is presented for the decision, such as where work waits between teams | the change recorded with its reason, the earlier version retrievable, each duty of a unit or role given up passed on, everyone whose duties change told before the others, and what repeats it changed with it |
| Drop | the agent, on the decision that drops it | the change is no longer wanted | the reason recorded, and those told who knew of the draft |
| End | the agent, on the decision that ends it | the organization or the project ends or becomes part of another | the end recorded with its date, and each duty that lives on passed to someone who has agreed |
