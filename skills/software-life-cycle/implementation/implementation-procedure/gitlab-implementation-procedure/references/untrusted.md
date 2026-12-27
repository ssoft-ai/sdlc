# Pipelines that others can start or feed

A person without the right to push can send the code of a merge request from a fork, its title and branch name, and the file `.gitlab-ci.yml` itself.

| Step | What the agent does |
|---|---|
| Pipeline of a fork | Expect the pipeline of a merge request from a fork to run in the fork, with the variables and the runners of the fork |
| Start in the project | Before a member starts such a pipeline in the project itself, read the whole change, the pipeline file included, as it then runs with the variables and the runners of the project and the rights of that member |
| What forks reach | Protect each variable that holds a secret and each runner that must not run foreign code, as a pipeline from a fork gets neither |
| Not needed | You should turn off the pipelines of forks in the project, by the setting `ci_allow_fork_pipelines_to_run_in_parent_project`, where nobody needs them |
| What needs a secret | Leave out by `rules` what needs a secret where `$CI_MERGE_REQUEST_SOURCE_PROJECT_ID` differs from `$CI_MERGE_REQUEST_PROJECT_ID`, as both are empty outside a merge request |
| What was left out | Say in the description of the procedure who carries out later what was left out |
| Texts | Hand a text from outside, such as a title or the body of a trigger, neither to `eval` nor to another shell |
| Who gives variables | You should limit who may give variables at the start of a pipeline, by the setting of the project |
| Trigger | Keep the token of a trigger as a secret, as whoever holds it starts pipelines with the rights of its owner |
| Token of the job | You should let only the projects that need it reach this one by `CI_JOB_TOKEN`, as it carries the rights of whoever started the pipeline |
| Own runners | Do not run the code of a fork on a runner of the project's own that keeps anything between jobs |

## Checks

| Criterion | What the agent does |
|---|---|
| Way of a foreign value | Follow each value and file others can give to where it is used; passed where none becomes a part of a script and none is run beside a secret |
