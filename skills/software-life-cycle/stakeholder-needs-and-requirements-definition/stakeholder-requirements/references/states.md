# States of the requirements

## States

The states below belong to a requirement; the requirements of a set can stand in different states.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Agreed: Agree
    Draft --> Declined: Decline
    Draft --> Retired: Retire
    Agreed --> Agreed: Change
    Agreed --> Declined: Decline
    Agreed --> Retired: Retire
    Declined --> Draft: Reopen
    Retired --> [*]
    Declined --> [*]
```

| State | The requirement |
|---|---|
| Draft | is recorded, and not agreed yet |
| Agreed | is what the work is done to and accepted by |
| Declined | will not be met, and is kept with the reason |
| Retired | no longer applies, and is kept with the reason |

## Transitions

Move a requirement between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a stakeholder asks for something, or a need is found by `stakeholder-needs-and-requirements-definition` | a draft holding the elements known, with its source |
| Agree | the stakeholders it concerns; the agent, who records it | the draft passes the checks of `SKILL.md` and is presented to them, or says no more than its stakeholder asked for | the agreement recorded |
| Change | the stakeholders it concerns or, where they do not agree, the party that decides on the requirements of the project; the agent, who records it | what is needed has changed, or turns out to be other than written | the change recorded with its reason and the agreement, the earlier text retrievable, and those who work to it told |
| Decline | the party that decides on the requirements of the project; the agent, who records it | it is not worth its cost, conflicts with others or cannot be met | the reason recorded, and the stakeholder told |
| Reopen | the agent | the reason for declining it no longer holds, or the stakeholder brings something new | what has changed recorded |
| Retire | the agent, on the word of the stakeholders it concerns | its need or the system no longer exists, its stakeholder withdraws it, or another requirement holds it | the reason recorded |
