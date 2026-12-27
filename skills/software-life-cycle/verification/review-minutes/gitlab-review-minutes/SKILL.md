---
name: gitlab-review-minutes
description: Reads and leaves reviews on GitLab merge requests - fetches the change and its discussions, keeps findings and replies as draft notes the author does not see, publishes them, answers and resolves discussions -, with the `glab` commands and their traps. Use when a merge request on GitLab is reviewed; when findings, comments or replies are left on it; when its discussions are read, answered or resolved; when draft notes are to be published or discarded. Not for opening or merging a merge request.
metadata:
  sdlc-refines: review-minutes
  sdlc-level: language-or-tool
---

# Review minutes on GitLab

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
| the work on a merge request goes beyond reading the change, such as leaving, publishing or discarding findings, or reading or resolving discussions | `references/draft-notes.md` | the transitions Record and Distribute |

## Purpose

This skill refines `review-minutes` for a review held in a merge request on GitLab: it holds how the findings are read, kept back until they are confirmed, published and answered.

## Content

| Element | Carried by |
|---|---|
| Product reviewed | the merge request and the `head_sha` a finding is placed on |
| Findings | a note on a line of the change; a note on the merge request for a finding on no line |
| Discussion | the notes of a discussion |
| Status | whether each discussion is resolved |
| Approvals | an approval of the merge request |

## States

| State | How GitLab shows it |
|---|---|
| Draft | a draft note, which `draft_notes` shows to its author alone, and neither `notes` nor `discussions` shows |
| Distributed | a note among `discussions` |

## Transitions

| Transition | Command |
|---|---|
| Record | `glab api projects/:id/merge_requests/<iid>/draft_notes -X POST` with the note |
| Distribute | `PUT .../draft_notes/<id>/publish` for each note confirmed; `POST .../draft_notes/bulk_publish` publishes every draft note of the user on the merge request, those of earlier work too |

## Work

| Step | What the agent does |
|---|---|
| Reading the change | Read `glab api projects/:id/merge_requests/<iid>`, `glab mr diff <iid>`, and `glab api projects/:id/merge_requests/<iid>/discussions --paginate`, as the API gives 20 at a time |
| Version in place | Read the code in a worktree of its own: `git fetch origin merge-requests/<iid>/head`, then `git worktree add --detach <folder> <head_sha>` |
| Sent at once | Keep back what is not confirmed, as all but a draft note reaches the readers at once, such as `glab mr note`, `glab mr approve` and a `POST` to `notes` or `discussions` |
| Resolving | Resolve a discussion by `resolved=true` only when that is confirmed, as everyone sees it at once; to hold the resolution back, give `resolve_discussion=true` with a draft reply |
| No draft notes | Where `draft_notes` answers `404`, leave nothing on the merge request, and give the findings in the answer |
