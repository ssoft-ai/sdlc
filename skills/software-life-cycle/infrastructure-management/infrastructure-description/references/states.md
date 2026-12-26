# States of the description

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> Planned: Decide
    Draft --> Valid: Put in place
    Planned --> Valid: Put in place
    Planned --> Draft: Rework
    Valid --> Valid: Update
    Valid --> InDoubt: Question
    InDoubt --> Valid: Settle
    Valid --> Withdrawn: Withdraw
    InDoubt --> Withdrawn: Withdraw
    Draft --> Dropped: Drop
    Planned --> Dropped: Drop
    Withdrawn --> [*]
    Dropped --> [*]
    InDoubt: In doubt
```

| State | The description, or its part on an element |
|---|---|
| Draft | is being formed, and shows neither what is there nor what is decided |
| Planned | shows what has been decided and is not in place yet, and is what the element is built by |
| Valid | shows what is there, and is what one works by |
| In doubt | may no longer show what is there, and says so to whoever opens it |
| Withdrawn | describes something that is no longer there, and is kept as long as someone may ask how it was |
| Dropped | describes something that was never put in place, and is kept with the reason |

## Transitions

Move the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an element is designed, or is in use and nobody can tell how it is put together | a draft from what is there or what is asked for, with what could not be found out marked |
| Decide | the party that decides on the infrastructure; the agent, who records it | the draft of a design passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the part marked as planned, and what the element exchanges with the product passed to those who shape the product |
| Ask again | the agent | no decision on the draft of a design has come by the day the work on the element is to begin | the one who decides told what waits for it, or the day moved with those who count on it |
| Rework | the agent | building or trying the element shows that it cannot be as decided, or the plan changes | what does not hold noted, and those who build by it told |
| Put in place | the agent, or whoever set the element up | the element goes into use, or the draft of one in use was held against it | what is there entered in place of what was planned, each difference on purpose with its reason, and those who are to work with it told where it stands |
| Update | whoever changes the element | an element is changed, added or gets another keeper, or a reader finds something missing | the part changed together with the element, and those who work with it told where they have to do something otherwise |
| Question | whoever finds it | something is not as the description says | the place marked with what was seen instead, and the one who keeps it true told |
| Settle | whoever keeps it true, or whoever answers for the infrastructure where nobody does any more | the part in doubt was held against what is there | the description or the element corrected, whichever was wrong, and the mark taken away |
| Withdraw | the agent | the element was taken out of service | the part marked with the day and with what serves instead, and no other part leading to it |
| Drop | the agent, on the decision that drops it | what was designed is not going to be built | the reason recorded, and those who counted on it told |
