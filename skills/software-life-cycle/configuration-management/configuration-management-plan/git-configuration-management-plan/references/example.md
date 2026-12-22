# Typical rules for branches and commits in git

The example below holds the parts of a configuration management plan that git shapes, as a section of a guide for contributors.
Its rules are choices: another project may choose otherwise, and none of them binds before the project adopts it.
Replace the names with those of the project at hand.

````markdown
## Branches

A branch is named `<author>/<goal>` in lowercase, the words joined by hyphens: `petrov/keep-slot-across-midnight`.

- `<author>` is the surname or the login of whoever owns the work, the same in all their branches.
- `<goal>` says what is true once the work is done; for a change of structure alone, what the structure becomes.
- The rule holds for pushed branches; a local branch may have any name.

## Rewriting

The author may rewrite a branch until its merge and pushes it by `git push --force-with-lease --force-if-includes`.
`main` and the tags are never rewritten.

## Commit messages

```text
<type>(<scope>): <description>

<body>

issue: <key>
```

| Type | For |
|---|---|
| `feat` | new behaviour a user can see |
| `fix` | the correction of wrong behaviour |
| `perf` | a measured change of speed or memory |
| `refactor` | a change of structure or format with the behaviour kept |
| `test` | tests alone |
| `docs` | documentation alone |
| `build` | the build, the pipeline, dependencies, submodules |
| `chore` | anything else that is no product code |

- The scope is the part of the product, in lowercase, by a name already used in the history; it is left out where the change spans parts.
- A change that breaks those who use an interface has `!` before the colon, and the body says what they have to do.
- The description is an order in lowercase, with no full stop, that completes "If applied, this commit will ..."; names of code keep their own case.
- The message is in English, the state before the change in the present tense.
- The first line has at most 72 characters, a line of the body too, except a quoted message or a link.
- A body is written unless the first line says it all, as for a corrected typo.
- The message has no headings and no other Markdown than backticks around names of code.
- The trailers hold `issue:` alone; no tool or agent is named as an author.

## Merges

A request is merged by a merge commit, `git merge --no-ff`, with the title of the request as its first line.
Its branch is on the tip of `main` before the merge, and every commit of it builds and passes the tests.

## Tags

A release is an annotated tag `v<major>.<minor>.<patch>` on `main`.
````
