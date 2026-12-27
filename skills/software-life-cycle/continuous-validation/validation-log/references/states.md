# States of the log

## States

The states below belong to an entry, which is the row of a single check with the account of it, where there is one.
The log takes the entries one after the other and stays open as long as the model is in use; its last entry tells when the model was taken out of use, and what is still open then.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    Running --> Closed: Close
    Running --> Open: Report
    Open --> Open: Carry on
    Open --> Closed: Settle
    Closed --> Open: Reopen
    Open --> Open: Correct
    Closed --> Closed: Correct
    Open --> Void: Declare void
    Closed --> Void: Declare void
    Closed --> Disposed: Dispose
    Void --> Disposed: Dispose
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The entry |
|---|---|
| Running | is being written while the check is made, and nothing is concluded from it yet |
| Open | tells of a deviation that counts, and of which it is not yet settled what is done or whether it has helped |
| Closed | tells of a check without a deviation that counts, of a deviation that is settled, or of one that another entry carries on |
| Void | shows nothing about the model, such as where the wrong version or wrong data were looked at, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move an entry between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or the job that makes the check | the time of a check has come, or something gives reason for one, such as an odd answer | the occasion, the version of the model and the data looked at noted |
| Close | the agent, or the job | the values are there or the check cannot go on, and no deviation counts, or only one that another entry carries on already | the values entered, what was not checked with its reason, and the entry named that carries a deviation on |
| Report | the agent, or the job | a deviation counts that no other entry carries on, or it is not clear whether it counts | the deviation entered, and whoever decides on the model told on the same day, with what was done at once |
| Carry on | the agent | something about the deviation becomes known, is done or is decided, or a day set for it has passed without an answer | what is new entered with its day; without an answer, whoever decides asked again, what was done at once kept up, and the open entry named in each later check |
| Settle | the agent | a later check shows the values right again, whoever decides on the model leaves it as it is, or the model is taken out of use | the outcome entered with the reference to the later check or with the reason, and what was done at once ended or kept on by decision |
| Reopen | the agent | a closed entry turns out to tell of a deviation that counts, or what was done has not helped | the reason entered, and those told who relied on the entry |
| Correct | the agent, on the word of whoever made the check | something in the entry is wrong, and it is known what is right | the correction beside what stood there, and those told who relied on it |
| Declare void | whoever answers for the check; the agent, who records it | the check turns out to have looked at another version or at wrong data | the reason entered, those told who relied on it, and the check made again |
| Dispose | the agent, by the time the project sets for it | the time is over, and no open entry or decision rests on it | the entry and its data removed, its row in the table of the checks kept |
