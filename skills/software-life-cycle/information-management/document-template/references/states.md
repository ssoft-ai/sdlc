# States of the template

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> Withdrawn: Withdraw
    Withdrawn --> InForce: Take back
    Dropped --> [*]
    Withdrawn --> [*]
    InForce: In force
```

| State | The template |
|---|---|
| Draft | is being formed or tried, and no one has to use it |
| In force | is what a new document of the kind is made from |
| Dropped | was given up before it came into force |
| Withdrawn | is no longer used for new documents; those made from it stand |

## Transitions

Move the template between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a template is asked for, or documents of the kind keep leaving out what their readers need | a draft made from documents that have served their readers, tried on a real case |
| Put in force | the party that decides on the project's documents; the agent, who records the decision | the draft passes the checks of `SKILL.md` | the template where the documents are made, the earlier form out of the way, and those who write such documents told |
| Revise | the party that decides on the project's documents; the agent, who records the decision | a part is often left empty, deleted or filled in wrongly, readers ask for something missing, or a requirement it follows has changed | the new version with what changed and why, and said whether documents made from the earlier one are changed |
| Drop | the agent, on the decision that drops it | the trial shows that no template is needed | the reason told to whoever asked for it |
| Withdraw | the agent, on the decision of the party that decides on the project's documents | the kind of document is no longer written, or another template takes its place | the template no longer offered, a word on what to use instead, and no place left that refers to it as in force |
| Take back | the agent, on the decision of the party that decides on the project's documents | the kind of document is needed again | the template checked against what holds today, and in its place again |
