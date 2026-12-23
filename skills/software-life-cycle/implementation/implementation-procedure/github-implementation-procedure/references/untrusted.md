# Workflows that others can start or feed

A person without write access can send the code of a pull request, its title and branch name, an issue, a comment, or a file such code has made.

| Step | What the agent does |
|---|---|
| Event | Run the code of a pull request on `pull_request`, which gives a fork no secret and only the right to read, unless the settings of a private repository give more |
| What needs a secret | Leave out, by `if` on the job, what needs a secret where the pull request comes from a fork or from Dependabot, which gets none either |
| What was left out | Say in the description of the procedure who carries out later what was left out |
| Events with rights | Do not check out or run the code of a pull request, or run a file made by it, in a workflow that has secrets or a right to write, such as one on `pull_request_target`, `workflow_run` or `issue_comment` |
| Refused by GitHub | Where GitHub refuses such a workflow or such a checkout, change the workflow and not the protection |
| Result of such code | Where the result of such code has to be published, such as a comment with the coverage, let a workflow without rights make it, and another read it as data |
| Texts | Put in quotes in the script the variable that holds a text from outside, such as a title, a comment or the content of a file |
| Who may start | Where a comment or a label starts something, check that the person who gave it may write to the repository |
| Own runners | Do not run the code of a fork on a runner of the project's own that keeps anything between runs |

## Checks

| Criterion | What the agent does |
|---|---|
| Way of a foreign value | Follow each value and file others can give to where it is used; passed where none becomes a part of a script and none is run beside a secret or a right to write |
