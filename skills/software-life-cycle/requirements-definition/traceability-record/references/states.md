# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Current: Establish
    Current --> Current: Extend
    Current --> InDoubt: Item changed
    InDoubt --> InDoubt: Extend
    InDoubt --> InDoubt: Item changed
    InDoubt --> Current: Confirm
    Current --> Current: Fix
    InDoubt --> InDoubt: Fix
    Current --> Closed: Close
    InDoubt --> Closed: Close
    Closed --> [*]
    state "In doubt" as InDoubt
```

| State | The record |
|---|---|
| Draft | is being formed, and is not yet to be relied on |
| Current | holds the traces of the items as they stand |
| In doubt | holds at least a trace with an end that has changed, not yet looked at; the other traces hold |
| Closed | is kept as it was, as the product is no longer changed |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | requirements are to be traced and no record holds them | what is traced and where is set, and the first traces are entered |
| Establish | the agent | the draft passes the checks of `SKILL.md` | those who change the items know where a trace is entered |
| Extend | whoever adds an item | a requirement, a design element, a unit of code or a test is added | its traces entered, or the item named among the gaps |
| Item changed | whoever changes an item | an item with traces is changed or removed, and its traces are not looked at with the same change | each trace of the item marked |
| Confirm | the agent, or whoever knows both ends | traces are in doubt | both ends of each read, the trace confirmed, changed or removed, and none left in doubt |
| Fix | the agent | a release or a baseline is made | the state of the record kept with it, under its identifier |
| Close | the agent | the product is retired | the last state kept for as long as the records of the product are |
