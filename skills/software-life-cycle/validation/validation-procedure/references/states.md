# States of the procedure

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Ready: Try out
    Ready --> Draft: Revise
    Draft --> Retired: Retire
    Ready --> Retired: Retire
    Retired --> [*]
```

| State | The procedure |
|---|---|
| Draft | is being formed or changed, and gives no results that count |
| Ready | is what the action is performed by |
| Retired | is no longer performed, and is kept with the results it gave |

## Transitions

Move the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or a validation action is to be performed by others or repeated alike | a draft holding what is known for each part of the form |
| Try out | the agent; a person, where the procedure needs people | the draft passes the checks of `SKILL.md` | a run through the whole procedure, with what it showed to be wrong corrected; or the finding that it was not tried, named to those who use it |
| Revise | the agent | the procedure is found to lead, to confuse or not to show what it is for, or no longer fits the item or the plan | a draft open to change, the earlier text retrievable with the results it gave |
| Retire | the agent | the action is not to be performed again | the procedure no longer offered for use |
