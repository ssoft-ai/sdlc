# States of the record

## States

The states are those of a single backup.
The record itself is kept as long as copies are, and the entry of a recovery as long as someone may ask for it.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    [*] --> Failed: Miss
    [*] --> Good: Enter afterwards
    Running --> Good: Finish
    Running --> Failed: Fail
    Good --> Good: Restore
    Good --> Good: Keep longer
    Good --> Unusable: Find unusable
    Good --> Deleted: Delete
    Unusable --> Deleted: Delete
    Failed --> [*]
    Deleted --> [*]
```

| State | The backup |
|---|---|
| Running | is being made, and nothing is to be restored from it |
| Good | was finished without an error, and is what one restores from |
| Failed | was not made or not finished, and its entry stays, so that the gap is seen |
| Unusable | was taken for good and cannot be restored, or only in part |
| Deleted | no longer exists, and its entry is kept as long as someone may ask |

## Transitions

Move a backup between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the job, or whoever makes the backup | the hour has come, or a step is ahead that could destroy something | the time and what is backed up noted |
| Finish | the job, or whoever makes the backup | everything was copied, and the size and the count are as expected | the result entered, and for a backup before a step, whoever waits for it told |
| Fail | the job, or whoever sees it | it broke off, or its size or count is not as expected | the reason entered, whoever looks after the backups told, and another begun before the next change of the data that matters, or it was decided that the gap stays |
| Miss | the agent, or whoever looks after the backups | the hour has passed and no backup was begun, or nothing tells how it went | the gap entered, and done as for a failed one |
| Enter afterwards | the agent, on the word of whoever made it | a backup was made and not written down | what is known entered once the copy was seen, and what is not known marked |
| Restore | whoever may restore; the agent, who records it | something is lost or broken, or a trial is due, and whoever the data belong to agreed to what is lost by it | the recovery entered, those who work with the data told what is back and what is not, and on a trial the restored copy deleted |
| Keep longer | whoever answers for the data | a copy may be needed beyond its term, such as for a fault not cleared up | the new day with the reason entered, and the copy taken out of the deletion |
| Find unusable | whoever finds it | a restore or a trial with it fails | the copy marked, an older one and the newest tried at once, whoever answers for the data told, and the cause pursued |
| Delete | the job, or whoever looks after the backups | the term has passed, or data in it have to go | the day entered, and that a later copy is good |
