# Workflows that publish

| Step | What the agent does |
|---|---|
| Job of its own | Publish in a job of its own behind the jobs that build and test |
| Right to write | Give the right to write only to the job that publishes |
| What is published | Publish the file the earlier jobs have tested, handed over as an artifact, not one built anew |
| Approval | Where somebody has to approve the publication, name for the job an `environment` whose settings require this person |
| Settings of the environment | Check before the first run that the environment has this reviewer, such as by `gh api repos/<owner>/<repo>/environments/<name>`, as GitHub creates a missing one without protection and offers reviewers in a private repository only on some plans |
| Secret of the publication | Keep a secret only the publication needs in that `environment` |
| Sign-in without a stored key | You should sign in to a cloud or a package registry by OpenID Connect where it offers this, with `id-token: write` for the job, in place of a stored key |
| Not at the same time | Put publications of the same thing into a `concurrency` group with `cancel-in-progress: false`, so that none is broken off |
| Waiting publications | Expect a later run to take the place of one that waits in the group, unless `queue: max` is set |
| Following workflow | Start what follows by `needs`, `workflow_call` or `workflow_dispatch`, as what the workflow does by `GITHUB_TOKEN`, such as a push, a tag or a release, starts no other workflow |
| Pull request by a workflow | Expect the workflows on a pull request opened by `GITHUB_TOKEN` to wait until somebody with write access approves them |
| Many tags | Push at most three tags at once where a tag starts a workflow, as more start none |
| Second try | Have a repeated run leave out what is already published and make what is still missing, such as the release after the package |

## Checks

| Criterion | What the agent does |
|---|---|
| Trial | Try the workflow up to the publication, such as by an input that leaves it out; passed where the jobs before it end well and the publishing job is shown as skipped |
| Published | After the publication, fetch what was published as a user would; passed where it is the version meant and the file tested |
