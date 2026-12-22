# Offering a change by a merge request

These rules apply where a change is offered for review and merge by a merge request, also called a pull request, whether the merge request is the change request itself or carries the change of another item.
Where a rule of the project on merge requests disagrees with a rule of this file, follow the rule of the project.

## What a merge request covers

| Step | What the agent does |
|---|---|
| Whole request | Offer a change that meets each criterion of the item it answers |
| Part of a request | Where the change cannot meet each criterion of the item it answers, have the item split first, and answer the part |
| Purpose of its own | You should offer apart the changes that can be reviewed, merged and reverted apart |
| Current target | Before offering the change, put it onto the current version of the line it is to enter |
| Checked | Offer the change once the checks the project declares pass on it as it stands, or name the check that fails and why |
| Unfinished | Where the change is offered before it is finished, mark the merge request as a draft |

## Describing it

| Step | What the agent does |
|---|---|
| Title | State in the title what the change achieves, with the identifier of the item it answers where there is one |
| Problem | State what is wrong or missing, what it costs and when it occurs, or, where the change answers no problem, its purpose |
| Changes | State what changes for a user or for another part, not the files, which the difference shows |
| Decisions | State each decision a reviewer would ask about, with the constraint that settled it |
| Checks made | Name each check with a result that can be observed |
| Passed checks | Mark a check as passed only once it has passed on the change |
| Effects | Name what others have to do because of the change, such as those who use a changed interface |
| Not done | Name what the change leaves undone or unchecked |
| Passing figures | You should leave out a figure the next change makes wrong, such as the number of tests or the identifier of a change not yet merged |
| Agreement | Bring the title and the description in line with the change after each correction of it |

## Merging it

| Step | What the agent does |
|---|---|
| Scope of the decision | Take a decision to merge as a decision on the merge requests it names alone |
| Altered content | Where the content of the change has altered since the decision, name what altered and wait for a decision on it |
| Readiness | Merge only a version on which each check has passed, each criterion of the item is met, each check of the description is marked or its absence explained, and no finding is open |
| Target as checked | Merge a change that was checked on the current version of the target, or check it on that version first |
| Parts kept elsewhere | Where the change refers to a version in another repository, such as a submodule, merge it only once that version is in a published line there |
| Last look | Right before the merge, read again what can have altered since the check, such as the comments, the approvals, the checks, the version and the target |
| Version merged | Where the host lets the merge name the version it is meant for, name the version checked |
| Form of the merge | Merge in the form the project sets, or else the form its history shows |
| Message | State in the message of the merge what enters the line and why, unless the project leaves the message to the host |
| Dependent requests | Merge the merge requests that build on each other from the lowest up |
| Upper requests | Where merge requests build on each other, check each upper one again on what it stands on once the one below it is merged |
| Merged line | Leave no open merge request aimed at a deleted line: aim it at the line it is to enter before the deletion, unless the host does so |
| Result | Establish by the state of the merge request and the target line that the merge took place, not by the exit status of a command alone |

## Example

Where you describe a merge request and the project has no form of its own, read `references/merge-request-example.md` and follow its form.
