---
name: github-implementation-procedure
description: Writes, changes and runs workflows of GitHub Actions - the files in .github/workflows and the actions of a repository -, whatever they run, such as the CI of a project, a build, tests or a publication, so that a failure shows and no right or secret goes further than needed. Use when a workflow file or an action.yml is created, changed or reviewed; when a workflow does not start, passes though a command failed, stays pending, or fails on GitHub and not locally; when jobs, a matrix, artifacts, caches, permissions or secrets of a workflow are set up. Not for pull requests, reviews or releases by hand, nor for the pipelines of another platform.
metadata:
  sdlc-refines: implementation-procedure
  sdlc-level: language-or-tool
---

# Implementation procedure in GitHub Actions

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `implementation-procedure` for procedures GitHub Actions carries out, the runs of tests and checks included: it holds what the tool changes in the content, the work and the checks of the procedure.

## Before the work

1. Where the rules of `implementation-procedure` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| people without write access can start the workflow or feed it, such as by a pull request from a fork, an issue or a comment, judged by the visibility and the settings of the repository too | `references/untrusted.md` | Work, Checks |
| the workflow changes something outside its run, such as a release, a package, a deployment or a branch | `references/publishing.md` | Work, Checks |

## Content

| Element | Carried by |
|---|---|
| Identification | the file in `.github/workflows`, or the `action.yml` of an action of the project, and its `name` |
| Scope | the events under `on`, with their branches and paths |
| Environment | `runs-on`, `container`, and the steps that set up the tools with their versions |
| Steps | the jobs, ordered by `needs`, and their steps |
| Variants | `strategy.matrix` |
| Configuration | the `inputs` of `workflow_dispatch` and `workflow_call`, and the variables `vars` |
| Secrets | `secrets`, those of an `environment` included |
| Result | the artifacts, and the conclusion of the run |
| Performed by | the reviewers an `environment` requires |
| Records | the runs with their logs and artifacts, which GitHub deletes after a time |

## Work

| Step | What the agent does |
|---|---|
| Rights | Write `permissions` with what the workflow needs, such as `contents: read`, and give more only to the job that needs it |
| Every right named | Name each right that is needed, as every right not named is then set to `none` |
| Actions of others | You should fix an action of another repository to a commit by the lock file `.github/workflows/actions.lock`, made by `gh actions-lock`, or else by its full commit hash with the version in a comment |
| Workflows of others | You should name a reusable workflow of another repository by its full commit hash, with its version in a comment |
| Origin of a hash | Take a hash from the repository of the action or the workflow, not from memory or an example; where you cannot reach it, name the version, and tell the user that the hash is still to be entered |
| Runner | You should name the version of the runner, such as `ubuntu-26.04`, as `ubuntu-latest` moves to another by itself |
| Pipes | Set `shell: bash` for a step with a pipe, or for all by `defaults`, as the shell used without it takes no notice of a failure before the last command of the pipe |
| Several programs in PowerShell | Where PowerShell runs a step, as it does by default on Windows, give each program a step of its own or set `shell: bash`, as it goes on after a program that fails and the step takes the result of the last |
| Steps of an action | Name the `shell` of each `run` step in an `action.yml`, as an action has no default |
| Conditions | Put the whole condition of `if` into the braces or leave them out, as in `if: ${{ github.ref }} == 'x'` the text around the braces makes it always true |
| Values in a script | Where a value can hold a text the workflow does not set itself, such as the name of a branch or a tag or an input, hand it to a script by `env` and not by `${{ }}`, as its text becomes a part of the script |
| Missing secret | End the step with an error where a secret it needs is empty, as GitHub puts an empty text in place of one that is missing |
| Secret in a condition | Hand a secret to the `if` of a step by the `env` of the job, as `if` cannot read `secrets` |
| Secrets of a called workflow | Hand a called workflow the secrets it needs by name, not all by `secrets: inherit` |
| What is checked out | Ask `actions/checkout` for what the build reads beside the files of the commit at hand, such as the history and the tags by `fetch-depth: 0` or the submodules by `submodules` |
| `gh` without a checkout | Name the repository for `gh` by `--repo` or `GH_REPO` in a job that has not checked it out |
| Kept credentials | You should set `persist-credentials: false` for `actions/checkout` where no later step reaches the repository by git |
| What a pull request builds | Where a result on `pull_request` has to belong to the head of the branch, take `github.event.pull_request.head.sha`, as the workflow builds the merge of the branch with its target |
| Conflict of a pull request | Where a workflow on `pull_request` does not start, look first for a conflict with the target, as it does not run then |
| Required check | Where a check is required, let no `paths` or `branches` filter leave its workflow out of a change that needs the check, as it then stays pending and blocks the merge |
| Merge queue | Where the target has a merge queue, start the workflow of a required check on `merge_group` too |
| Leaving out a job | Leave out a job of a required check by `if` on the job, which counts as passed |
| Check behind other jobs | Where a job whose check is required `needs` others, give it `if: ${{ always() }}`, as a job skipped behind a failed one can let the merge through |
| Result of the others | End such a job with an error where a job it needs did not pass |
| Matrix | Set `fail-fast: false` where the result of each variant is needed, as the first failure otherwise ends the others |
| Superseded runs | You should end the runs of a pull request that a later push has overtaken, by `concurrency` with `cancel-in-progress` |
| Time limit | You should give each job that has steps `timeout-minutes`, as a hanging one runs for hours |
| Artifact names | Give each artifact a name no other job of the run uses, such as with every value of the matrix that tells the jobs apart, as a name used again fails or hides the earlier artifact |
| Missing files | Set `if-no-files-found: error` for an artifact that must be there, as `actions/upload-artifact` otherwise only warns |
| Rights of files | Pack files whose rights matter, such as programs, into an archive before the upload |
| Hidden files | Set `include-hidden-files` only where an artifact needs files whose names begin with a dot, after a look that none holds a secret |
| Cache | Put into the key of a cache everything its content depends on, such as the hash of the lock file, as a cache once stored under a key does not change |
| Secrets in a cache | Keep a secret out of a cache |
| Events of the default branch | Take a change of a workflow on an event that belongs to no branch, such as `schedule`, `issue_comment` or `workflow_run`, or on `pull_request_target`, as not tried until it is merged, as GitHub runs the file of the default branch |
| First manual start | Put a workflow on `workflow_dispatch` on the default branch before it is started for the first time |
| Failed run | Read a failed run by `gh run view <run> --log-failed` |
| Run without jobs | Where a run failed and has no jobs, read its message, and correct the file where it names an error in it |

## Checks

| Criterion | What the agent does |
|---|---|
| Run | Start the workflow by an event it has, such as a pull request, find the run by `gh run list --commit <hash>`, and wait by `gh run watch <run> --exit-status --compact --interval 30`; passed where it ends with 0 |
| Run before the merge | Where a workflow cannot run before it is merged, start its jobs by an event of a branch for the trial; passed where they end well, or where it is named to the user as not tried |
| Done and not skipped | Read the jobs and the steps by `gh run view <run> --verbose`; passed where each that should run did run, as a skipped one does not make the run fail |
| Warnings | Read the notes of the run, such as on a missing file or an outdated action; passed where none is left without a reason |

## Example

Where you create a workflow and the project has none to follow, read `references/example.md` and follow its form.
