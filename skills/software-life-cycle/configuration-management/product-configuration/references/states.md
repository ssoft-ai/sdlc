# States of the configuration

## States

The states below belong to a version of the configuration.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Baselined: Baseline
    Baselined --> Baselined: Correct
    Baselined --> Replaced: Replace
    Baselined --> Retired: Retire
    Draft --> Dropped: Drop
    Replaced --> [*]
    Retired --> [*]
    Dropped --> [*]
```

| State | The version of the configuration |
|---|---|
| Draft | is being worked out; an installation made by it is a trial |
| Baselined | is what installations of this version of the product are made and compared by |
| Replaced | gave way to a later one, and is kept as long as an installation runs by it |
| Retired | belongs to a product that is no longer used, with nothing in its place |
| Dropped | was given up before anything was installed by it, with the reason |

## Transitions

Move a version of the configuration between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the elements of a product are settled, or somebody has to assemble or set it up and nothing says how | a draft holding the elements known, with what is not settled marked as such |
| Baseline | the party that decides on the product, through the change control of the project; the agent, who records it | the draft passes the checks of `SKILL.md`, and an installation made by it works | the decision with its date, and the version with those who install, operate and test the product |
| Revise | the agent, on a change decided through the change control of the project | an element, a connection or a value is to change | a new draft from the baselined version, with the change named |
| Replace | the agent | a later version is baselined | the earlier version marked, and for each installation settled whether and when it follows |
| Correct | the agent | a baselined version says something else than was decided, such as a mistyped value | the correction visible as one, and those told who may have installed by it |
| Retire | the party that decides on the product; the agent, who records it | the product is no longer installed or operated | the version marked and kept as long as the records of the product |
| Drop | the party that decides on the product; the agent, who records it | the product or the variant is not made | the reason recorded |
