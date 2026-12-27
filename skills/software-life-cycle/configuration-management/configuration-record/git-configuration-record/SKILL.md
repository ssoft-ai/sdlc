---
name: git-configuration-record
description: Records changes and versions in git - splits work into commits, writes and checks commit messages, corrects commits of a branch before its merge, moves a branch onto another, sets tags -, with the commands and their traps. Use when work is committed; when a commit message is written, amended or checked; when changes are split into commits or a history is cleaned up; when a branch is rebased, moved off an unmerged branch or pushed after a rewrite; when a merge, a revert or a tag is made in git. Not for setting the rules on branches and commits, nor for pull requests on a host.
metadata:
  sdlc-refines: configuration-record
  sdlc-level: language-or-tool
---

# Configuration record in git

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `configuration-record` for a record kept in git: it holds how git carries the elements of the record and the commands that enter and correct a change.

## Before the work

1. Where the rules of `configuration-record` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Content

| Element | Carried by |
|---|---|
| Versions | the commits, each with its hash, its author and its dates |
| Changes | the message of a commit: a first line, an empty line, a body, and a last block of trailers, such as the reference to the request |
| Baselines | the commits of each branch the project takes as a baseline, protected or not, and the tags that mark one |
| Releases | the annotated tag of the release |

## Work

Give each command that takes a message its message by `-F <file>`.
Set `GIT_EDITOR=true` for each other command that can open an editor, such as a rebase or `git merge --continue`, as git otherwise waits for a person.
The commands below are written for a POSIX shell.

### Committing

| Step | What the agent does |
|---|---|
| Branch | Before the first commit, check by `git branch --show-current` that the branch is that of the work and not the branch of a baseline |
| State of the work | Read `git status`, `git diff` and `git diff --staged` before staging |
| Staging | Stage the files of a change by their paths, and a part of a file by `git apply --cached` with a patch of that part, as `git add -p` waits for a person |
| Names in use | Find the scopes and the forms in use by `git log --format=%s` |
| Message | Write the message into a file outside the working copy, such as in the folder `git rev-parse --git-dir` prints, and commit by `git commit -F <file>`, as a shell replaces backticks and `$` in the text of `-m` |
| Lines with `#` | Start no line of a message with `#`, as git removes such a line where a later command opens the message |
| Trailers | Put the trailers into the last block of the message, after an empty line and with no empty line among them, as git takes other lines for text |
| Hooks | Where a hook refuses the commit, correct what it reports of the change |
| Bypassed hook | Pass a hook by, whatever the means, such as `--no-verify` or another `core.hooksPath`, only on a decision |
| Reference to a commit | Refer to a commit of a baseline by at least 12 characters of its hash, as a shorter one can become ambiguous |
| Written message | Read the message by `git log -1 --format=%B` |
| Merges and reverts | Keep the message git writes for a merge or a revert, unless the project sets another |
| Reason of a revert | Add to the message of a revert its reason |

### Correcting a commit before its merge

Take as `<base>` below what `git merge-base HEAD origin/<target branch>` prints after a `git fetch`, as the local copy of the target branch can be out of date.
For a branch that starts from another unmerged branch, name that branch in place of `origin/<target branch>`.

| Step | What the agent does |
|---|---|
| Not in a baseline | Before a commit is rewritten, check that `git merge-base --is-ancestor <commit> origin/<target branch>` ends with 1 and `git tag --contains <commit>` names no baseline |
| Last commit | Correct the last commit by `git commit --amend --no-edit`, or with `-F <file>` where the message changes |
| Earlier commit | Commit the correction by `git commit --fixup=<commit>`, and fold it in by `git -c sequence.editor=: rebase -i --rebase-merges --autosquash <base>` |
| Merge in the branch | Where the branch holds a merge, compare the result of each rebase with the earlier tip, as a rebase makes the merge anew or drops it, and loses without a word what was changed in it by hand |
| Message too | Where the correction makes the message untrue, write into a file the line `amend! <first line of that commit>`, an empty line and the whole new message, and commit by `GIT_EDITOR="cp '<file>'" git commit --fixup=amend:<commit>` before the same rebase |
| Message alone | Where the message alone of an earlier commit is wrong, do the same with `--fixup=reword:<commit>` |
| Every commit | After the last commit or a rewrite, build and test each commit by `git rebase --rebase-merges --exec '<commands>' <base>` in a worktree made by `git worktree add --detach <folder> HEAD`, as the command refuses to run over edits not committed |
| Conflict | Where a command stops at a conflict, such as a rebase or a merge, resolve it by the intent of each side, or return by its `--abort` and tell the user |
| Lost commits | Where a rewrite went wrong, find the earlier tip in `git reflog` |

### Moving and publishing a branch

| Step | What the agent does |
|---|---|
| Onto the target | Move a branch onto the current target by `git rebase origin/<target branch>` after a `git fetch`, which does not move the local copy of the target branch |
| Lower branch replaced | Where the branch starts from a branch whose commits do not enter the target as they stand, such as one rewritten, squashed or rejected, move it by `git rebase --onto <new base> <old tip of lower> <branch>`, the new base being the lower branch or `origin/<target branch>`, with the old tip noted before the rewrite or found by `git reflog <lower>` while the branch exists, as a plain rebase brings back the commits replaced |
| Branches on each other | Move branches that stand on each other together by `git rebase --update-refs origin/<target branch> <top branch>` |
| Push after a rewrite | Push a rewritten branch by `git push --force-with-lease --force-if-includes`, as the first option alone overwrites the commits of others that a `git fetch` has brought |
| Rewritten baseline | Rewrite the branch of a baseline only on a decision |
| Another version | Look at or build another commit in a worktree of its own, `git worktree add --detach <folder> <commit>` |
| Removal of a worktree | Remove a worktree made to look at or build another commit after the work |
| Tags | Set the tag of a release by `git tag -a <tag> -F <file>` |
| Altered tags | Alter a tag once pushed, such as by moving or deleting it, only on a decision |

## Checks

| Criterion | What the agent does |
|---|---|
| Content kept | After corrections were folded in, run `git diff <tip before the rebase> HEAD`; passed where it prints nothing |
| Trailers | Run `git log -1 --format='%(trailers)'`; passed where it prints each trailer of the message |
| Corrections folded | Run `git log --format=%s <base>..HEAD`; passed where no line starts with `fixup!`, `squash!` or `amend!` |
| Each commit builds | Run the rebase of the step Every commit; passed where it ends with 0 |

## Example

Where you write a commit message and the project has none to follow, read `references/example.md` and follow its form.
