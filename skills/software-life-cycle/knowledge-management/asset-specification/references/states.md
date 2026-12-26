# States of the specification

## States

The states below belong to the specification of a version of the asset.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Offered: Accept
    Draft --> Rejected: Reject
    Offered --> Offered: Correct
    Offered --> Offered: Judge anew
    Offered --> Ending: Announce the end
    Ending --> Ending: Correct
    Ending --> Retired: Retire
    Offered --> Retired: Withdraw
    Ending --> Retired: Withdraw
    Rejected --> [*]
    Retired --> [*]
```

| State | The version of the asset |
|---|---|
| Draft | is being described and judged, and is used by others at their own risk |
| Offered | is accepted, and can be taken into a product within the limits stated |
| Ending | is still supported, but is taken into no further product |
| Rejected | was not accepted, and stays with the project it comes from |
| Retired | is no longer supported; its specification is kept as long as a product contains it |

## Transitions

Move the specification of a version between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever makes the asset | an element is to be offered for reuse, or an asset in use has no specification | a draft holding what is known for each part of the form, and what still ties the element to its product named |
| Revise | the agent, or whoever maintains the asset | a new version of the asset is made | a draft for the new version that tells it from the former one; the former stays as it is until its own end |
| Accept | the asset manager, or who else the asset management plan names | the draft passes the checks of `SKILL.md`, and the asset meets the criteria for assets | the version baselined with its specification, its grade entered where the project has grades, and the version found in the store |
| Reject | the one who decides on the acceptance; the agent, who records the reason | the asset does not meet the criteria, and is not going to be changed to meet them | the reason recorded, and whoever offered or awaits it told |
| Correct | whoever maintains the asset | the specification is wrong or lacks something, such as a fault found in use, while the asset stays the same | the specification corrected, and the users told where they may have relied on what was wrong |
| Judge anew | the asset manager | a set time has come, or a fault or a change around the asset puts its grade in doubt | the grade confirmed or changed in the specification, and the users told of a change; or the end announced |
| Announce the end | the asset manager, after asking the users | the asset meets a criterion for retirement, or a later version takes its place | the end put first in the specification, and the users and those who engineer the domain told |
| Retire | the asset manager | the time given to the users is over | the version out of what is offered, and its specification marked |
| Withdraw | the asset manager, or the maintainer where it cannot wait | the version must not be used any longer, such as for a fault that does harm | the version marked in the store with the reason, and each user told at once what to do instead |
