---
name: gitlab-problem-report
description: Files, updates and closes problem reports kept as issues on GitLab, such as bug reports, by `glab issue` and the API - templates, confidential issues, duplicates, the reason of a closing -, with the traps of the commands. Use when a bug, a defect or a vulnerability is reported on GitLab; when a bug report there is triaged, corrected, reopened, or closed as fixed, as not to be fixed or as a duplicate; when a report closed itself at a merge or a push. Not for issues that ask for a change, for merge requests, for incidents of GitLab, nor for a report kept outside GitLab.
metadata:
  sdlc-refines: problem-report
  sdlc-level: language-or-tool
---

# Problem report on GitLab

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `problem-report` for a problem report kept on GitLab as an issue, worked on by the command `glab`.

## Before the work

Where the rules of `problem-report` are not in the conversation, load that skill first.

## Content

| Element | Carried by |
|---|---|
| Identification | `iid`, the number the project shows, and the title; the field `id` is another number |
| Reporter, Dates | `author`, `created_at` and `closed_at`; since when the problem occurs, if known, stands in the description |
| Classification, Severity | the labels, or, where none tells the severity, a word in the description |
| Planned resolution | the milestone, and the due date for the expected closure |
| Responsible | the assignees |
| Related | the linked items, and the references `#<iid>` in the description and in the comments |
| The parts of the form | the description; a comment for what comes later, such as Cause, Fix and Outcome |

## States

| State | How GitLab shows it |
|---|---|
| Open | `state` is `opened` |
| Analysed, Deferred, Resolved | a label or a comment says it, as the project has set; in the paid tiers the status of the issue can say it |
| Closed | `state` is `closed`, whatever the reason: a comment says whether the problem is resolved |
| Closed, consolidated | a note of GitLab names the issue this one is a duplicate of |

Read them by `glab api projects/:id/issues/<iid>`, and the comments and notes by `glab api 'projects/:id/issues/<iid>/notes?per_page=100'`, newest first, as `glab issue view --comments` shows only the oldest ones of a long issue.

## Transitions

The commands are written for a POSIX shell.

| Transition | Command | Completed when |
|---|---|---|
| Report | `glab issue create --title '<title>' --description "$(cat <file>)" --label <label> --yes`, with `--confidential` for a vulnerability | the command prints the address |
| Analyse, Defer, Resolve | `glab issue note <iid> --message "$(cat <file>)"`, with `glab issue update <iid> --label <label>` where the project has a label for the state | the comment and the label are shown |
| Resume, Rework | the same; `glab issue reopen <iid>` before it where the issue is closed | `state` is `opened`, and the reason is shown |
| Close, Close without resolution | a comment with the outcome, then `glab issue close <iid>` | `state` is `closed`, and the comment is shown |
| Consolidate | `glab api projects/:id/issues/<iid>/notes -X POST -F body=@<file>`, the file holding the line `/duplicate #<kept>` | `state` is `closed`, and the issue kept holds what this one adds |

## Work

| Step | What the agent does |
|---|---|
| Vulnerability | Give `--confidential` in the command that creates the report, as an issue made confidential later may have been read and sent by mail before |
| Line that begins with `/` | Pass a text that begins with `/` from a file through `glab api`, as Git Bash on Windows turns such an argument into a path |
| Long text | Pass a long text by `-F description=@<file>` or `-F body=@<file>` through `glab api`, as an argument has a limit of length |
| Word to those who correct it | Tell whoever corrects a vulnerability that a branch or a merge request of a public project shows it to everyone |
| File of a confidential report | Attach no file with confidential content to an issue of a public project, as everyone who has its address can read it |
| Search | Search the closed issues too, by `glab issue list --all --search '<words>'`, as the command lists only the open ones by default |
| Form | Read the template in `.gitlab/issue_templates/` and take over its headings, and what its lines such as `/label` set |
| Labels | Use a label that `glab label list --per-page 100` shows, as GitLab creates one it does not know |
| Label of the state left | Remove the label of the state the report leaves by `glab issue update <iid> --unlabel <label>`, as adding a label removes none |
| Status of a closed issue | Where the issues have a status, have a report closed without its resolution set to the status that says so, such as `Won't do`, on its page, as closing sets the one for closed issues, such as `Done` |
| Logs | Put a log into a code block, as GitLab otherwise turns `#12` into a reference, tells the user named after an `@`, and carries out a line such as `/close` |
| Attached file | Upload a file by `glab api --method POST projects/:id/uploads --form 'file=@<path>'`, and put the `markdown` of the answer into the description |
| Secret sent already | Where a secret has been sent, take it out of the text and tell the user to have it revoked, as the mails and the history of the description can keep it |
| Correction | Read the description by `glab issue view <iid> --output json --jq .description` before `glab issue update <iid> --description`, as it replaces the whole text |
| Closing at a merge | Write `Related to #<iid>` and not a closing word such as `Fixes #<iid>` into the merge request and its commits where the resolution is evaluated only after the merge, as a merge or a push into the default branch closes the issue |
| Linked otherwise | Expect the same closing from a merge request made by `glab mr create --related-issue`, which writes a closing word itself |

## Checks

| Criterion | What the agent does |
|---|---|
| Reason of the closing | Read the comments after each closing; passed where they say how the report was closed |
| Closed at a merge | After a merge or a push that refers to the report, read its `state`; passed where it is closed only if its resolution has been evaluated; otherwise reopen it and show that it is resolved and not yet evaluated |
| Confidential | Read `confidential` by `glab api projects/:id/issues/<iid>` for the report of a vulnerability; passed where it is `true` |
