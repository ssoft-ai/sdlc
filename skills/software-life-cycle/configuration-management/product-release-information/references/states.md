# States of the information

## States

The states below belong to the information of a release.

```mermaid
stateDiagram-v2
    [*] --> Draft: Collect
    Draft --> Draft: Collect
    Draft --> Published: Publish
    Draft --> Dropped: Drop
    Published --> Published: Correct
    Published --> Withdrawn: Withdraw
    Withdrawn --> [*]
    Dropped --> [*]
```

| State | The information of the release |
|---|---|
| Draft | collects the changes of a release not made yet |
| Published | is what the readers of the release have |
| Withdrawn | belongs to a release withdrawn from use, and is kept with the notice of it |
| Dropped | belongs to a release that will not be made, and holds no entry |

## Transitions

Move the information of a release between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Collect | the agent | a change that matters to a reader is made | the change held by an entry, new or corrected, in the draft of the next release |
| Publish | the agent | a decision has the release published, and the information passes the checks of `SKILL.md` | the identifier and the date of the release set, the information available where the readers look for it, and an empty part for the next changes where the project keeps one |
| Correct | the party that decides on the releases of the project; the agent, who makes the correction | a decision has a published statement corrected, such as one found wrong or missing | the statement put right in the way the project corrects what it has published, and those the error could harm told of it |
| Withdraw | the party that decides on the releases of the project; the agent, who records the decision | a release is withdrawn from use | the notice at the information of that release: the reason, whom it concerns, and the release to take instead |
| Drop | the agent | a release is dropped by a decision | each entry moved to the release that will carry the change, or removed with a change no release will carry |
