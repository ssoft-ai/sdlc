---
name: gitlab-implementation-procedure
description: Writes, changes and runs pipelines of GitLab CI/CD - the file .gitlab-ci.yml, the files it includes and CI/CD components -, whatever they run, such as a build, tests or a deployment, so that a failure shows and no secret goes further than needed. Use when such a file is created, changed or reviewed; when a pipeline does not start, runs twice, passes though a command failed or a job was left out, stays pending, or fails on GitLab and not locally; when jobs, rules, needs, artifacts, caches, CI/CD variables or runners of a pipeline are set up. Not for merge requests, reviews or releases by hand, nor for the pipelines of another platform.
metadata:
  sdlc-refines: implementation-procedure
  sdlc-level: language-or-tool
---

# Implementation procedure in GitLab CI/CD

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `implementation-procedure` for procedures GitLab CI/CD carries out, the runs of tests and checks included: it holds what the tool changes in the content, the work and the checks of the procedure.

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
| people without the right to push can feed the pipeline or start it, such as by a merge request from a fork or by a trigger | `references/untrusted.md` | Work, Checks |
| the pipeline changes something outside its run, such as a release, a package, a deployment or a branch | `references/publishing.md` | Work, Checks |

## Content

| Element | Carried by |
|---|---|
| Identification | `.gitlab-ci.yml`, or the file the settings of the project name in its place, and the files it takes in by `include` |
| Scope | `workflow:rules` for the pipeline, and `rules` for each job |
| Environment | `image` and `services`, or the `tags` of a runner and what is installed on it |
| Steps | the jobs, ordered by `stages` and `needs`, with `before_script` and `script` |
| Variants | `parallel:matrix` |
| Configuration | the inputs under `spec:inputs`, and the CI/CD variables of the file and of the settings |
| Secrets | the CI/CD variables of the settings that are masked or protected, or a store of secrets the job reads |
| Result | the artifacts, and the status of the pipeline |
| Performed by | the manual jobs, with those who may start them |
| Records | the pipelines with their logs, and the artifacts, which expire after a time |

## Work

| Step | What the agent does |
|---|---|
| Which pipelines | State in `workflow:rules` for which events a pipeline is made, as a push to a branch with an open merge request otherwise can make two |
| Branch or merge request | Where both branches and merge requests are built, leave out the pipeline a push makes for a branch while `$CI_OPEN_MERGE_REQUESTS` is set, as the example shows |
| Rules of a job | Write the conditions of a job by `rules`, not by `only` and `except`, as their defaults differ and a pipeline with both is hard to follow |
| Job without rules | Give each job `rules` or the pipeline `workflow:rules`, as a job without either runs for branches and tags and is left out for merge requests |
| Changed files | Use `rules:changes` for merge requests, as for a branch it compares with the commit before, and a job that failed there is left out after the next push |
| New branch and no push | Expect `rules:changes` to hold on a new branch, for a tag and for a schedule, unless `compare_to` names what to compare with |
| Job left out | Look at which jobs the rules can leave out, as a pipeline passes without a job that is not in it |
| Manual job | Say by `allow_failure` whether the pipeline waits for a manual job, as by default it does where `when: manual` stands in `rules`, and does not elsewhere |
| Failure allowed | Set `allow_failure: true` only for a job whose failure may pass, as the pipeline then counts as passed |
| Order by needs | Name in `needs` each job that has to pass before this one, such as the tests, as the job no longer waits for the stages before it |
| Needed job left out | Set `optional: true` for a needed job that its rules can leave out, as the pipeline otherwise is not made |
| Files of other jobs | Where a job has `needs`, name in it each job whose artifacts it uses, as only theirs are then fetched |
| What a merge request builds | Expect the pipeline of a merge request to build its branch without the target, unless the project has merged results pipelines |
| Pipelines started by a job | Set `strategy: mirror` for a `trigger` whose pipeline has to pass, as the job otherwise passes as soon as that pipeline is made |
| Required pipeline | Where the project asks for a passed pipeline before a merge, have the rules make one for every merge request, as one without a pipeline cannot be merged |
| Pipes | Where a line of a script has a pipe, make sure that the shell of the job knows `pipefail`, as otherwise only the last command of the pipe counts |
| Joined commands | Put `a && b` into parentheses or on lines of their own, as the script goes on where `a` fails |
| Several programs in PowerShell | Where the runner uses PowerShell, give each program an item of `script` of its own, as in an item of several lines only the last one counts |
| Script after the job | Put nothing that must succeed into `after_script`, as its failure does not fail the job |
| Colon in a command | Put a command that holds a colon followed by a space in quotes or in a block, as YAML otherwise reads it as a key |
| Image | You should name the image of each job, with its version or by its digest, as without one the runner takes its own |
| Runner | Where the runners take only jobs with tags, name the `tags` of a runner that takes the job, as it otherwise stays pending |
| Files of other projects | You should fix a file or a component of another project to a full commit hash, or to a released version its owner does not move |
| Remote files | You should fix a file taken in by `include:remote` by `integrity` |
| Submodules | Set `GIT_SUBMODULE_STRATEGY` where the build needs submodules, as they are not fetched by default |
| History | Set `GIT_DEPTH: "0"` for a job that reads the history or the tags, as only a part of the history is fetched |
| Inputs in a script | Where an input can hold a text the project does not set itself, limit it by `options` or `regex`, as its text becomes a part of the script |
| Values in a script | Put a variable in quotes in the script where it can hold a text others choose, such as the name of a branch or a title |
| Values given at the start | Expect a variable given at the start of a pipeline to take the place of the one in the file or the settings |
| Secrets | Keep a secret in a variable of the settings that is masked, and protected where only protected branches and tags need it, not in the file |
| Limits of masking | Do not print a secret in any form, as GitLab masks only its exact text |
| What can be masked | Keep a secret that cannot be masked, such as one of several lines, in a variable of the type file, which gives the job the path of a file and not the value, or in a store of secrets |
| Missing secret | End the job with an error where a variable it needs is empty, as one that is protected or limited to an environment is missing without a word elsewhere |
| Debug output | Do not leave `CI_DEBUG_TRACE` on, as it writes the variables with their secrets into the log |
| Secrets in a cache | Keep a secret out of a cache |
| Who reads artifacts | Set `artifacts:access` where a file must not be read by all, as those of a public pipeline are open to anyone |
| Missing files | Check in the script that a file others need was made, as a missing one is only named in the log |
| Results of a failure | Set `artifacts:when: always` where the files are needed to look into a failure; reports, such as `junit`, need no such setting |
| Expiry | Set `expire_in` by how long the artifact is needed, a manual job started weeks later included, as the server otherwise deletes it after a time of its own |
| Cache | Make the key of a cache from what its content depends on, such as by `cache:key:files` |
| Files for a later job | Hand over by artifacts, not by the cache, what a later job needs |
| Superseded pipelines | You should set `interruptible: true` for every job that may be broken off, as a later push ends no pipeline in which a job without it has started |
| Time limit | You should give each job a `timeout` of its own, as one under `default` can have no effect |
| Repeated try | Limit `retry` by `retry:when` to failures of the runner, as a second try otherwise hides a test that fails at random |
| Changed file and an old pipeline | After a change of the file start a new pipeline, as a job run again keeps the settings of its pipeline, and have the branches begun before take the change over, as their pipelines go by the file of the branch |
| Failed job | Read the log of a failed job by `glab ci trace <job id>` |

## Checks

| Criterion | What the agent does |
|---|---|
| Syntax | Run `glab ci lint` in the repository; passed where it reports the file as valid |
| Jobs of a pipeline | Run `glab ci lint --dry-run --ref <branch> --include-jobs`; passed where the jobs named are those that should run for a push to that branch, as the trial covers no merge request and can name none for a branch that has one open |
| Run | Push the change and read the pipeline by `glab ci get --merge-request=<number> --with-job-details`, or with `--branch=<branch>`, until it has ended; passed where its status is `success` and its commit the one pushed |
| Pipelines started | Read each pipeline a job started, as the command does not show the jobs with `trigger`; passed where each that has to pass did |
| Done and not left out | Compare the jobs of the pipeline with those that should have run; passed where none is missing, skipped, waiting for a hand or failed with leave |
| Once | List the pipelines of the commit by `glab ci list --sha=<hash>`, and look at that of the merge request, which has another commit where the merged result is built; passed where no event has made two |
| Not run | Where the pipeline cannot run before the merge, such as one of a schedule or a tag, start its jobs on a branch for the trial; passed where they end well, or where it is named to the user as not tried |

## Example

Where you create a pipeline and the project has none to follow, read `references/example.md` and follow its form.
