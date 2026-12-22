# Entering a change

These rules apply where a change made is entered in the record, such as by a commit, and where such entries are reviewed.
Where a rule of the project on its change records disagrees with a rule of this file, follow the rule of the project.

## Dividing the work

| Step | What the agent does |
|---|---|
| State of the work | Before entering a change, look at what differs from the last version, and enter only what belongs to the work |
| Change of its own | Enter as a change of its own each part that can be reverted while the rest still builds, works and makes sense, also where the request speaks of the changes as a whole |
| Kinds apart | Keep apart changes that serve different purposes, such as a change of behaviour, a change of structure, a renaming, a formatting and an update of a dependency |
| Belonging parts | Put into a change what it calls for, such as its tests, its documentation or an entry of the changelog, though it could be reverted apart |
| Whole version | Have each change leave a version that builds and passes its tests |
| Unknown commands | Where the commands to build and to test are not known, ask for them |
| Correction before the baseline | Put the correction of a change that is not yet in a baseline into that change, where nobody else builds on it or the rules of the project let it be rewritten, rather than enter it as a further change |
| Corrected change | Where a correction was put into a change, take the change as made anew, its record holding it as made last |
| Correction after the baseline | Correct a change that is in a baseline by a new change, and leave its entry as it is, unless a decision has it rewritten |

## Describing the change

| Step | What the agent does |
|---|---|
| Subject | State in the first line what the change does, not the symptom, the title of the request or the files |
| Corrections | Describe a correction by the behaviour it restores, not by the code that restores it |
| Reason | State what the change itself does not show: the problem, the cause where it corrects a failure, why this way was taken rather than the one a reader would expect, and the effects a user or another part will notice |
| Error corrected | Where the failure shows a message, quote the line of it by which the failure is searched for |
| Breaking change | Name in the description a change that breaks what relies on the product, such as on an interface, a format of stored data or a supported platform |
| Figures | Give the figure and how it was measured behind each statement on a measured property, such as speed, memory or size |
| Verification | You should state how the change was checked where that is not obvious |
| Left out | Leave out a list of the files changed, the course of the work, such as attempts and requests of a review, and whole logs |
| Truth | Describe the change as it is entered, not what a later change will bring |
| Description made untrue | Where a correction makes the description untrue, correct the description |
| Facts | Write a fact in place of a judgement, such as "from 120 ms to 80 ms" in place of "faster" |
| References | Refer to another change only by an identifier that lasts, such as that of a change already in a baseline |
| Request | Take the identifier of the request from what names it, such as the words of the user, the item worked on or the name of the line of development, or leave it out where none is known |
| Protected data | Put no data that needs protection into the description, whoever reads it now, such as a credential, personal data, data of a customer or the address of an internal system |
| Author | You should name the agent or the tool as an author only where the rules of the project ask for it |

## Checking the entries

| Step | What the agent does |
|---|---|
| Statements | Check each statement of a description, such as a cause, a figure or an effect, against the change as it is entered |
| Written form | Read each entry again as the means of the record stored it, also after the entries were rewritten |
| Review | Where entries are reviewed, report each deviation with the entry, the rule and a corrected description |
