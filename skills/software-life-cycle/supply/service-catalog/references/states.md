# States of the catalog

## States

The states below belong to the catalog; where a service stands is told in its heading.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Published: Publish
    Published --> Published: Update
    Published --> Published: Confirm
    Draft --> Dropped: Drop
    Published --> Withdrawn: Withdraw
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The catalog |
|---|---|
| Draft | is being formed, and offers nothing |
| Published | is what customers choose by |
| Dropped | was given up before it was published |
| Withdrawn | no longer holds, and is kept as a record |

## Transitions

Move the catalog between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a catalog, or agrees to one where customers ask what there is or nobody can say what hangs on a service | a draft with the services in use, and what is not known of each marked |
| Publish | the party that answers for the offer; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and whoever answers for each service has confirmed its entry | the decision recorded, and the catalog where its readers look |
| Update | the agent, on the word of whoever answers for the service | a service is added, changed or withdrawn, or something its entry says no longer holds | the entry right from the day the change holds, the catalog with its new date, and the users of the service told of what they will notice |
| Confirm | whoever answers for each service; the agent, who asks them | the time set for it has come | each entry confirmed or corrected, with the date |
| Drop | the agent, on the decision that drops it | the catalog is not wanted | the reason recorded |
| Withdraw | the agent, on the decision that withdraws it | nothing is offered any more, or another catalog takes its place | the catalog marked, with the reference to what replaces it, and its readers told |
