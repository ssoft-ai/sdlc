# Reviews and threads by command

## A pending review

GitHub keeps for each person at most a single pending review on a pull request, and refuses a further one.
Before creating a review, look for it:

```sh
gh api repos/{owner}/{repo}/pulls/<n>/reviews --paginate --jq '.[] | select(.state == "PENDING") | [.id, .node_id]'
```

Where the user has begun it, say so, and give the findings in the answer.

Write the review into a file, without the field `event`, which would send it:

```json
{
  "commit_id": "<whole hash of the version reviewed>",
  "body": "<findings on no line>",
  "comments": [
    { "path": "<file>", "line": 12, "side": "RIGHT", "body": "<finding>" },
    { "path": "<file>", "start_line": 20, "start_side": "RIGHT", "line": 24, "side": "RIGHT", "body": "<finding on a range>" },
    { "path": "<file>", "line": 7, "side": "LEFT", "body": "<finding on a removed line>" }
  ]
}
```

```sh
gh api repos/{owner}/{repo}/pulls/<n>/reviews --input <file> --jq '[.id, .state]'
gh api repos/{owner}/{repo}/pulls/<n>/reviews/<id>/comments --paginate --jq '.[] | [.path, .body]'
```

The first command passes where it prints `PENDING`.
A line outside the parts the change shows makes GitHub refuse the whole review: put such a finding into the body.

Tell the user where the pending review is, and that another review of theirs on this pull request has to wait until it is sent or deleted.
Add a finding to it by its `node_id`:

```sh
gh api graphql -f query='mutation($v: ID!, $p: String!, $l: Int!, $b: String!) {
  addPullRequestReviewThread(input: {pullRequestReviewId: $v, path: $p, line: $l, side: RIGHT, body: $b}) {
    thread { id } } }' -f v=<node_id> -f p=<file> -F l=<line> -F b=@<file of the text>
```

Discard a pending review you created by `gh api repos/{owner}/{repo}/pulls/<n>/reviews/<id> -X DELETE`.

## Threads

Read the threads, a page at a time, with `-f after=<endCursor>` while `hasNextPage` is `true`:

```sh
gh api graphql -f query='
  query($o: String!, $r: String!, $n: Int!, $after: String) {
    repository(owner: $o, name: $r) { pullRequest(number: $n) {
      id
      reviewThreads(first: 50, after: $after) {
        pageInfo { hasNextPage endCursor }
        nodes { id isResolved isOutdated path line
          comments(first: 50) { nodes { databaseId author { login } body } } }
      } } } }' -f o=<owner> -f r=<repo> -F n=<n>
```

Keep replies back in a pending review: add each to the one you created, by its `node_id`, or create one without a body.

```sh
gh api graphql -f query='mutation($p: ID!) {
  addPullRequestReview(input: {pullRequestId: $p}) { pullRequestReview { id state } } }' -f p=<id of the pull request>
gh api graphql -f query='mutation($v: ID!, $t: ID!, $b: String!) {
  addPullRequestReviewThreadReply(input: {pullRequestReviewId: $v, pullRequestReviewThreadId: $t, body: $b}) {
    comment { state } } }' -f v=<id of the review> -f t=<id of the thread> -F b=@<file>
```

Send a reply the user has confirmed at once, which GitHub refuses while a pending review of the user waits on the pull request, in its thread, by the `databaseId` of the first comment of the thread:

```sh
gh api repos/{owner}/{repo}/pulls/<n>/comments/<databaseId>/replies -F body=@<file>
```

Resolve a thread:

```sh
gh api graphql -f query='mutation($t: ID!) {
  resolveReviewThread(input: {threadId: $t}) { thread { isResolved } } }' -f t=<id of the thread>
```
