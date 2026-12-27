---
name: github-change-request
description: Opens, updates, merges and closes change requests on GitHub - pull requests, and issues that carry a change -, with the `gh` commands and their traps, pull requests stacked on each other, and how an approval is recorded where the author cannot approve. Use when a pull request is opened, described, retargeted, merged or closed on GitHub; when a stack of pull requests is built or merged; when an issue on GitHub that asks for a change is created, linked to a pull request or closed. Not for bug reports, for leaving review comments on GitHub, nor for commits and branches in git.
metadata:
  sdlc-refines: change-request
  sdlc-level: language-or-tool
---

# Change request on GitHub

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Before the work

1. Where the rules of `change-request` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a pull request is aimed at the branch of another, or another at its branch | `references/stacks.md` | the transitions Submit and Complete |

## Purpose

This skill refines `change-request` for a change request kept on GitHub as a pull request or an issue, worked on by the command `gh`.

## Content

| Element | Carried by |
|---|---|
| Identification | the number, which issues and pull requests of a repository share |
| Priority, Category | the labels, the type and the milestone |
| Problem, Changes, Decisions, Checks | the body, in the form of the template under `.github/` where the repository has one; in an issue, a comment for Evaluation, Decision and Done |
| Related | `Closes #<n>` in the body of the pull request, which links the issue, and closes it at the merge, only where the pull request is aimed at the default branch |
| Implementation | the commits and the checks of the pull request |
| Decision | a review that approves; for a pull request of the user's own, which GitHub does not let its author approve, a comment of the user that states the approval |

## States

| State | How GitHub shows it |
|---|---|
| Submitted, Evaluated | `state` is `OPEN`; `isDraft` is `true` while the change is not finished |
| Approved | the last review of a person in `reviews` that is not `COMMENTED` is `APPROVED` and that of nobody is `CHANGES_REQUESTED`, or the comment of the user stands on the pull request; `reviewDecision` stays empty where the branch requires no review |
| Verified | `gh pr checks <n>` ends with 0; it ends with 1 also where the repository runs no check |
| Closed, completed | `state` is `MERGED`; for an issue, `stateReason` is `COMPLETED` |
| Closed, rejected | `state` is `CLOSED`; for an issue, `stateReason` is other than `COMPLETED`, such as `NOT_PLANNED` or `DUPLICATE` |

Read them by `gh pr view <n> --json state,isDraft,reviews,reviewDecision,mergeable,headRefOid` and `gh issue view <n> --json state,stateReason`.

## Transitions

The commands are written for a POSIX shell.

| Transition | Command | Completed when |
|---|---|---|
| Submit | `gh pr create --base <target> --title '<title>' --body-file <file>`, with `--draft` for a change not finished | the command prints the address |
| Submit, as an issue | `gh issue create --title '<title>' --body-file <file> --label <label>` | the command prints the address |
| Complete | `gh pr merge <n> --merge --match-head-commit <hash> -t '<subject>' --body-file <file>`; `--squash` or `--rebase` in place of `--merge` where the project merges so; `--rebase` keeps the messages of the commits and takes no other | `state` is `MERGED` |
| Complete, for an issue the merge does not close | `gh issue close <n> --reason completed` | `stateReason` is `COMPLETED` |
| Reject | `gh pr close <n>`, or `gh issue close <n> --reason 'not planned'` | `state` is `CLOSED` |

## Work

| Step | What the agent does |
|---|---|
| Text from a file | Give a body by `--body-file`, as a shell replaces backticks and `$` in an argument |
| Labels | You should look for a fitting label in `gh label list --limit 100` before creating one |
| Missing label | Create a missing label by `gh label create` before using it, as `--label` with an unknown label creates no issue |
| Version merged | Pass to `--match-head-commit` the whole `headRefOid` of the version checked, as a shortened hash is refused |
| Pushed state | Push before the merge, as GitHub merges the branch as it was pushed |
| Change for a vulnerability | In a public repository, make the change in the temporary private fork of the draft advisory under the tab Security, as a branch and a pull request are public at once |
| Tests for a vulnerability | Run its tests locally before the merge, as no checks run in the private fork |
| Merge for a vulnerability | Have it merged only when the corrected version can follow at once, as the merged commit is public too |
| Place of that merge | Have the user merge it on the page of the advisory, the place GitHub has for the pull requests of a private fork |
| Refused merge | Where GitHub refuses the form of the merge, read what governs it, such as the settings of the repository, its rulesets and the protection of the branch |
| Change of the settings | Leave a change of what governs the repository, such as its settings, its rulesets or the protection of a branch, to the user |
| Checks required | Use `--admin`, which passes by the protection of the branch, only on a decision that names it |
| Branch after the merge | Delete the merged branch by `git push origin --delete <branch>` once `gh pr list --base <branch>` shows no open pull request |
| Local branch | Delete the local branch apart from the merge: `gh pr merge --delete-branch` ends with 1 where a worktree holds the branch, though the merge has gone through |
