# Pull requests that build on each other

A pull request aimed at the branch of another shows only its own change.
GitHub also knows a registered stack, which `gh stack` or the REST API creates from such pull requests, and which is merged by commands of its own.

| Step | What the agent does |
|---|---|
| Building | Open each pull request with `--base <branch of the one below>` |
| Registering | You may register the pull requests as a stack by `gh stack link --base <target of the lowest> <lowest> <next> ...`, as without `--base` the lowest is aimed at the default branch, or by `gh api repos/{owner}/{repo}/stacks -X POST -F 'pull_requests[]=<n>'` with a field for each, the lowest first |
| Branches of a stack | Register only pull requests whose branches lie in the same repository |
| Whether registered | Before a merge, find out by `gh api 'repos/{owner}/{repo}/stacks?pull_request=<n>'` whether the pull request belongs to a registered stack: the answer is empty where it does not |

## Merging pull requests not registered

1. Aim the next pull request at the target of the lowest: `gh pr edit <next> --base <target>`.
2. Merge the lowest.
3. Delete its branch.
4. Where the lowest was merged by a squash or a rebase, move the branch of the next one onto the target without the commits of the lowest, and push it.

Never delete a branch an open pull request is aimed at, such as by `git push --delete`: GitHub closes that pull request, and it can be neither reopened nor aimed elsewhere while the branch is missing.

## Merging a registered stack

| Step | What the agent does |
|---|---|
| Command | Merge by `gh api repos/{owner}/{repo}/pulls/<n>/merge-async -X PUT -f merge_method=<merge, squash or rebase> -f sha=<whole hash> -f commit_title='<subject>' -F commit_message=@<file>`, as `gh pr merge` is refused in a stack |
| Below it | Merge a pull request of the stack only where the decision covers each open one below it, as GitHub merges them with it |
| Result | Read `gh api repos/{owner}/{repo}/pulls/<n>/merge-async/<uuid>` with the `uuid` of the answer until `status` is no longer `pending`, as the command answers before the merge |
| Queued merge | Where the `status` of the merge is `enqueued`, read the `state` of the pull request |
| After a merge | Read the hash of each pull request above again, and fetch their branches, as GitHub aims the next one at the target and rewrites the branches above |
| History not linear | Where the merge is refused as the branches do not follow each other, put each onto the one below, push, and check them again |
| Merged branch | Delete it once `gh pr view <next> --json baseRefName` shows the target |
