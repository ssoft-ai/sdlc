# States of the register

## States

The states are those of an item. The register itself is kept as long as the project has items.

```mermaid
stateDiagram-v2
    [*] --> Planned: Enter
    [*] --> InForce: Enter
    Planned --> InForce: Bring in
    Planned --> Removed: Take out
    InForce --> InForce: Update
    InForce --> InForce: Hand out
    InForce --> InDoubt: Question
    InDoubt --> InForce: Settle
    InForce --> Archived: Take out
    InForce --> Removed: Take out
    InDoubt --> Archived: Take out
    InDoubt --> Removed: Take out
    Archived --> Removed: Take out
    Removed --> [*]
    InForce: In force
    InDoubt: In doubt
```

| State | The item |
|---|---|
| Planned | is to be written, or has no approved version yet, and nobody works by it |
| In force | is what those concerned go by |
| In doubt | may no longer hold, and whoever opens it is told so |
| Archived | is no longer in force, and is kept so that it can be read |
| Removed | is no longer kept; its entry stays as long as someone may ask for it |

## Transitions

Move an item between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent | the information management plan or an agreement calls for an item, or one is found that nobody has listed | the item with each element known on that day |
| Bring in | the agent | the first version of the item is approved, or is put in its place where it needs no approval | the version, its day, its approval and its place |
| Update | the agent, or the tool that makes the register | a new version comes into force, a review was held, or the keeper or the place changes | the entry right on the same day, and those who hold a copy of the earlier version named to whoever hands out the new one |
| Hand out | whoever gives out the copy; the agent, who records it | a receiver gets a copy, or gives back or destroys one | the receiver with the version, the medium and the day, or the receiver taken off |
| Question | the agent | a review is overdue, or something shows that the item no longer holds | the reason in the entry, a mark at the item itself, and its keeper told |
| Settle | whoever keeps the item true | the item was looked at, and corrected where it was wrong | the day of the look, and the mark taken away |
| Take out | the agent, on the decision of the one the information management plan names | the item is no longer needed, or the time it has to be kept is over | the day, the decision and what replaces the item, those who hold a copy told, and no link left that leads nowhere |
