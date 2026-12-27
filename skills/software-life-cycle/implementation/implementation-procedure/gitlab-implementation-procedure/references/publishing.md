# Pipelines that publish

| Step | What the agent does |
|---|---|
| Job of its own | Publish in a job of its own behind the jobs that build and test |
| Behind the tests | Where that job has `needs`, name the tests in it too, without `optional`, as it otherwise can start without them |
| Tests there | Give the tests rules that hold wherever the job runs |
| What is published | Publish the file the earlier jobs have tested, taken from their artifacts, not one built anew |
| When | Limit the job by `rules` to the branch or the tag it publishes from |
| Pipeline for it | Have `workflow:rules` make a pipeline for that branch or tag, as the job otherwise never runs and nothing says so |
| Protection | Protect that branch or tag |
| Secret of the publication | Keep a secret only the publication needs in a protected variable limited to its environment |
| Environment | Name the `environment` of the job, and check before the first run that it is there with its protection, as GitLab makes a missing one without any |
| Approval | Where somebody has to approve the publication, require it by a protected environment, or, where the plan of GitLab has none, by a manual job, with `allow_failure: false`, on a protected branch or tag, which only those start who may merge or push to the branch or create the tag |
| Sign-in without a stored key | You should sign in to a cloud or a package registry by `id_tokens` where it offers this, in place of a stored key |
| Not at the same time | Put jobs that publish the same thing into the same `resource_group` |
| Not broken off | Set `interruptible: false` for the job, as it otherwise takes the value under `default` |
| Older after newer | Keep the setting that prevents outdated deployment jobs on, so that an older pipeline does not publish over a newer one |
| Following pipeline | Start what follows by a later job or by `trigger`, as a push the job makes by `CI_JOB_TOKEN` starts no pipeline |
| Second try | Have a repeated job end well or with a clear message where a part is already published |

## Checks

| Criterion | What the agent does |
|---|---|
| Trial | Try the pipeline up to the publication; passed where the jobs before it end well and the publishing job is not in the pipeline or waits for a hand |
| Published | After the publication, fetch what was published as a user would; passed where it is the version meant and the file tested |
