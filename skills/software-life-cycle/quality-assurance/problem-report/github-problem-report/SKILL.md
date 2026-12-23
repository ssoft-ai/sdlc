---
name: github-problem-report
description: Files, updates and closes problem reports kept as issues on GitHub, such as bug reports, by `gh issue` and the API - the form of the repository, duplicates, reasons of closing, vulnerabilities reported in private -, with the traps of the commands. Use when a bug, a defect or a vulnerability is reported on GitHub; when a bug report there is triaged, corrected, reopened, or closed as fixed, as not planned or as a duplicate; when a report closed itself at a merge. Not for issues that ask for a change, for pull requests, nor for a report kept outside GitHub.
metadata:
  sdlc-refines: problem-report
  sdlc-level: language-or-tool
---

# Problem report on GitHub

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `problem-report` for a problem report kept on GitHub as an issue, worked on by the command `gh`.

## Before the work

Where the rules of `problem-report` are not in the conversation, load that skill first.

## Content

| Element | Carried by |
|---|---|
| Identification | the number, which issues and pull requests of a repository share, and the title |
| Reporter, Dates | `author`, `createdAt` and `closedAt`; since when the problem occurs, if known, stands in the body |
| Classification, Severity | the labels, or, where none tells the severity, a word in the body; and the type of the issue where the owner of the repository has types, set by `gh api -X PATCH repos/{owner}/{repo}/issues/<n> -f type=<type>` |
| Planned resolution | the milestone |
| Responsible | the assignees |
| Related | the references `#<n>` in the body and in the comments |
| The parts of the form | the body; a comment for what comes later, such as Cause, Fix and Outcome |

## States

| State | How GitHub shows it |
|---|---|
| Open | `state` is `OPEN`; `stateReason` is `REOPENED` where it was closed before |
| Analysed, Deferred, Resolved | not at all: a label or a comment says it, as the project has set |
| Closed, resolved | `stateReason` is `COMPLETED` |
| Closed without its resolution | `stateReason` is `NOT_PLANNED` |
| Closed, consolidated | `stateReason` is `DUPLICATE` |

Read them by `gh issue view <n> --json state,stateReason,labels,comments`.

## Transitions

| Transition | Command | Completed when |
|---|---|---|
| Report | `gh issue create --title '<title>' --body-file <file> --label <label>` | the command prints the address |
| Analyse, Defer, Resolve | `gh issue comment <n> --body-file <file>`, with `gh issue edit <n> --add-label <label>` where the project has a label for the state | the comment and the label are shown |
| Resume, Rework | the same; `gh issue reopen <n>` before it where the issue is closed | `state` is `OPEN`, and the reason is shown |
| Close | `gh issue close <n>` after a comment with the outcome | `stateReason` is `COMPLETED` |
| Close without resolution | `gh issue close <n> --reason 'not planned'` after a comment with the decision | `stateReason` is `NOT_PLANNED` |
| Consolidate | a comment `Duplicate of #<kept>`, then `gh api -X PATCH repos/{owner}/{repo}/issues/<n> -f state=closed -f state_reason=duplicate` | `stateReason` is `DUPLICATE`, and the issue kept holds what this one adds |

## Work

| Step | What the agent does |
|---|---|
| Vulnerability | Put no vulnerability into an issue of a public repository, as everyone reads it at once |
| Private report | Report a vulnerability in private as the file `SECURITY.md` of the repository states |
| Private report by the API | Where the file states no way and `gh api repos/{owner}/{repo}/private-vulnerability-reporting --jq .enabled` prints `true`, send the report by `gh api repos/{owner}/{repo}/security-advisories/reports --input <file>`, a JSON file with `summary` and `description` |
| Draft advisory | Where the user administers the repository, you may record the vulnerability in a draft of a security advisory under its tab Security, which only those given access see |
| No private way | Where none of these is open, ask for a contact in an issue that says nothing of the vulnerability |
| Search | Search the closed issues too, by `gh issue list --state all --search '<words>'`, as the command lists only the open ones by default |
| Form | Read the form of the repository in `.github/ISSUE_TEMPLATE/` and take over its headings, labels and type, as `gh` applies none to a body it is given |
| Labels | Use a label that `gh label list --limit 100` shows, as an unknown one makes the command create no issue |
| Label of the state left | Remove the label of the state the report leaves by `gh issue edit <n> --remove-label <label>`, as adding a label removes none |
| Logs | Put a log into a code block, as GitHub otherwise turns `#12` into a reference and tells the user named after an `@` |
| Published secret | Remove a secret such as a password or a token from a text before it is sent, as an edit leaves the former text in the history everyone can read |
| Secret sent already | Where a secret has been sent, take it out of the text, and tell the user to have it revoked and the former text deleted from the history of the edits |
| Correction | Read the body by `gh issue view <n> --json body --jq .body` before `gh issue edit <n> --body-file <file>`, as it replaces the whole body |
| Closing at a merge | Write `Refs #<n>` and not a closing word such as `Fixes #<n>` into the pull request and its commits where the resolution is evaluated only after the merge, as the merge into the default branch closes the issue |
| Linked otherwise | Expect the same closing from a pull request linked to the issue on its page, and from a commit with a closing word pushed to the default branch |
| Wrong reason | Where an issue was closed with a wrong reason, correct it by the command of Consolidate with the right `state_reason`, such as `not_planned`, as `gh issue close` leaves the reason of a closed issue as it is |

## Checks

| Criterion | What the agent does |
|---|---|
| Shown state | Read `stateReason` after each closing; passed where it is the reason meant |
| Closed at a merge | After a merge that refers to the report, read its `state`; passed where it is closed only if its resolution has been evaluated; otherwise reopen it and show that it is resolved and not yet evaluated |
