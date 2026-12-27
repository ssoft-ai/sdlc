---
name: github-review-minutes
description: Reads and leaves reviews on GitHub pull requests - fetches the change and its threads, keeps findings and replies in a pending review the author does not see, sends it, answers and resolves threads -, with the `gh` commands and their traps. Use when a pull request on GitHub is reviewed; when findings, comments or replies are left on it; when its review threads are read, answered or resolved; when a draft review is to be sent or discarded. Not for opening or merging a pull request.
metadata:
  sdlc-refines: review-minutes
  sdlc-level: language-or-tool
---

# Review minutes on GitHub

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Before the work

1. Where the rules of `review-minutes` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the work on a pull request goes beyond reading the change, such as leaving, sending or discarding findings, or reading or resolving threads | `references/pending-review.md` | the transitions Record and Distribute |

## Purpose

This skill refines `review-minutes` for a review held in a pull request on GitHub: it holds how the findings are read, kept back until they are confirmed, sent and answered.

## Content

| Element | Carried by |
|---|---|
| Product reviewed | the pull request and `commit_id` of the review, the version reviewed |
| Findings | a comment on a line of the change, which opens a thread; the body of the review for a finding on no line, such as on a commit, the title or the change as a whole |
| Discussion | the replies in a thread |
| Status | whether each thread is resolved |
| Approvals | a review with the event `APPROVE`, which GitHub refuses to the author of the pull request |

## States

| State | How GitHub shows it |
|---|---|
| Draft | a review with the state `PENDING`, which its author alone sees |
| Distributed | a review with any state but `PENDING`, such as `COMMENTED` or `APPROVED` |

## Transitions

| Transition | Command |
|---|---|
| Record | `gh api repos/{owner}/{repo}/pulls/<n>/reviews --input <file>`, the file without the field `event` |
| Distribute | `gh api repos/{owner}/{repo}/pulls/<n>/reviews/<id>/events -f event=COMMENT`; it sends the pending review whole, and no comment of it can be sent alone |

## Work

| Step | What the agent does |
|---|---|
| Reading the change | Read `gh pr view <n> --json title,body,baseRefName,headRefOid,commits,closingIssuesReferences`, `gh pr diff <n>` and `gh pr checks <n>` |
| Version in place | Read the code in a worktree of its own: `git fetch origin pull/<n>/head`, then `git worktree add --detach <folder> <headRefOid>` |
| Sent at once | Keep back what is not confirmed, as all but a pending review reaches the readers at once, such as `gh pr review`, `gh pr comment`, `gh api .../reviews` with the field `event` and `gh api .../comments/<id>/replies` |
| Resolving | Resolve a thread only when that is confirmed, as everyone sees it at once, a pending review or not |
| Threads | Answer a comment in its thread, not by a comment on the pull request |
