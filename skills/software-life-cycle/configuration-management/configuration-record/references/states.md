# States of the record

## States

The states below belong to the record as a whole.
It passes through no draft and no approval: an entry records what took place as it takes place, so the record is kept and added to while the items it covers are under configuration management, archived once none of them is and no entry on them is still due, and deleted on the decision that deletes it.

```mermaid
stateDiagram-v2
    [*] --> Kept: Open
    Kept --> Kept: Record
    Kept --> Kept: Correct
    Kept --> Archived: Archive
    Archived --> Archived: Correct
    Archived --> Kept: Retrieve
    Kept --> [*]: Delete
    Archived --> [*]: Delete
```

| State | The record |
|---|---|
| Kept | is kept where the project keeps it and open to entries: each event on an item it covers is recorded in it as it takes place |
| Archived | is archived and retrievable, and open to no entry but a correction: no item it covers stays under configuration management, and no entry on them is still due |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, or whoever the strategy names to keep the record | an item is placed under configuration management that no configuration record of the project covers, such as an item of a new product the step Items of `configuration-management` defines | the record in the place the project keeps it, holding its title and opening, and each item placed under configuration management with its version |
| Record | the agent, or whoever the strategy names to keep the record | an event takes place on an item the record covers, such as: an item placed under configuration management, or its description changed; a version of an item reaching Baselined, Superseded or Retired; a change request, a modification request or a problem report on an item changing its state; a baseline established; a release approved or delivered; an audit or a supervision held; an item retired or disposed of; an item backed up, archived or delivered | the event stands in the part of the record it belongs to, with its date, and each earlier value retrievable |
| Correct | the agent, or whoever the strategy names to keep the record | an entry is found not to record what took place, such as a version, a date or an authority recorded wrongly; or a decision rewrites or deletes an entry | the correction recorded, with its reason and who raised it, such as an entry of its own naming the entry it corrects, the earlier value retrievable; or, on such a decision, the entry rewritten or deleted as it provides, and the decision recorded among what was done |
| Archive | the agent, through the configuration management process | no item the record covers stays under configuration management and no entry on them is still due, such as when a decision accepts the retirement of the software as complete and its confirmations are recorded | the record archived by the approach to archiving and retrieval the step Archiving of `configuration-management` defines, for the time the agreements, the legislation or the practice of the field, as the request, the requirements or the records state them, require it kept, and retrievable under its title |
| Retrieve | the agent, through the configuration management process | an event takes place on an item the record covers, such as its placing under configuration management again when a decision reuses it, or the destruction of its archive | the record retrieved by that approach and kept again in the place the project keeps it, the event recorded |
| Delete | the party that decides the deletion; the agent, who carries it out | a decision deletes the record | the record deleted, by the procedures for deleting data the approach to archiving includes where it has them |
