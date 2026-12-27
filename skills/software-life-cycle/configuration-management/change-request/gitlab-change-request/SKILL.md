---
name: gitlab-change-request
description: Opens, updates, merges and closes change requests on GitLab - merge requests, and issues that carry a change -, with the `glab` commands and their traps, and merge requests that build on each other. Use when a merge request is opened, described, retargeted, merged or closed on GitLab; when a chain of merge requests is built or merged; when an issue on GitLab that asks for a change is created, labelled, linked to a merge request or closed. Not for bug reports, for leaving review comments on GitLab, nor for commits and branches in git.
metadata:
  sdlc-refines: change-request
  sdlc-level: language-or-tool
---

# Change request on GitLab

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `change-request` for a change request kept on GitLab as a merge request or an issue, worked on by the command `glab`.

## Before the work

Where the rules of `change-request` are not in the conversation, load that skill first.

## Content

| Element | Carried by |
|---|---|
| Identification | `iid`, the number the project shows, counted apart for issues and merge requests; the field `id` is another number, which the paths of the API do not take |
| Priority, Category | the labels and the milestone |
| Problem, Changes, Decisions, Checks | the description, in the form of the template under `.gitlab/` where the project has one; in an issue, a comment for Evaluation, Decision and Done |
| Related | `Closes #<iid>` in the description, which closes the issue at the merge into the default branch |
| Implementation | the commits and the pipeline of the merge request |
| Decision | an approval; where the project does not let the author approve, a comment of the user that states it |

## States

| State | How GitLab shows it |
|---|---|
| Submitted, Evaluated | `state` is `opened`; `draft` is `true` while the change is not finished |
| Approved | `glab api projects/:id/merge_requests/<iid>/approvals` names who approved, or the comment of the user stands on the merge request |
| Verified | `detailed_merge_status` is `mergeable` and the pipeline of the last commit has passed |
| Closed, completed | `state` of the merge request is `merged`; that of an issue is `closed` |
| Closed, rejected | `state` is `closed` |

Read them by `glab api projects/:id/merge_requests/<iid>` and, for an issue, `glab api projects/:id/issues/<iid>`.

## Transitions

The commands are written for a POSIX shell.

| Transition | Command | Completed when |
|---|---|---|
| Submit | `glab mr create --source-branch <branch> --target-branch <target> --title '<title>' --description "$(cat <file>)" --yes`, with `--draft` for a change not finished | the command prints the address |
| Submit, as an issue | `glab issue create --title '<title>' --description "$(cat <file>)" --label <label> --yes` | the command prints the address |
| Complete | `glab mr merge <iid> --sha <hash> --auto-merge=false --message '<message>' --yes`, with `--squash --squash-message '<message>'` only where the project merges so; where it merges by `ff`, no merge commit is made, and the messages of the commits remain | `state` is `merged` |
| Complete, for an issue the merge does not close | `glab issue close <iid>` | `state` is `closed` |
| Reject | `glab mr close <iid>` or `glab issue close <iid>` | `state` is `closed` |

## Work

| Step | What the agent does |
|---|---|
| Place of the command | Run `glab mr create` in a checkout with a remote on GitLab, as `-R` does not stand in for it |
| Text from a file | For a long text to the API, use `glab api <path> -X POST -F description=@<file>`, as `-f` sends the text `@<file>` itself |
| No waiting for a person | Give the title and the description together, as the command otherwise asks for them |
| Description as text | Give no `-` as the description, as it opens an editor |
| Labels | Read `glab label list --per-page 100` before using a label, as GitLab creates a label it does not know |
| Pipeline before the merge | Turn off `--auto-merge`, which is on by default: with a pipeline running it only queues the merge, and with none it merges at once |
| Form of the merge | Read the form the project merges in by the field `merge_method` of `glab api projects/:id` - `merge`, `rebase_merge` or `ff` -, as no option of the command sets it |
| Change of the settings | Leave a change of the settings of the project, such as `merge_method`, the approval rules or the protection of a branch, to the user |
| Output of the API | Filter it by a command of its own, as `glab api` has no `--jq` |
| Merge requests on each other | Aim each at the branch of the one below by `--target-branch` |
| Change for a confidential issue | Make the change for a confidential issue in a private fork in the same namespace, as a merge request of a public project is public |
| Public step for a confidential issue | Open the merge request from the private fork to the public project only when the corrected version can follow at once, as it shows the commits to everyone |
| Order of merging | Merge the merge requests that build on each other from the lowest up with `--remove-source-branch`, as GitLab aims the next ones at the target of the merged one only where the merge itself deletes the branch, and at most four of them |
| Aimed elsewhere | After the merge, read the `target_branch` of each merge request that was aimed at the merged branch, and correct it by `glab mr update <iid> --target-branch <target>` where it is still that branch |
| Local branch | Delete the local branch apart, as the merge leaves it |
| Reason of a rejection | Where an issue is closed as rejected, record the reason in a comment, as the issue shows none |
