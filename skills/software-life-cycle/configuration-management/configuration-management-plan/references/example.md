# Typical configuration management plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How we change and release `booking`

Approved by Olga Smirnova, maintainer, on 2 November 2026; she sees that it is followed.
It holds for the whole repository.
Build outputs, local settings and passwords stay out, by `.gitignore`.

## From an issue to `main`

1. Open an issue: what will be true once the change is made, and which parts of the service it touches.
2. Start a branch from `main`, named `<author>/<goal>`, such as `ivanov/free-slot-after-timeout`. Branches opened before 2 November keep their names.
3. Commit with a first line of at most 72 characters, the reason below it and `issue: <key>` at the end; a hook checks this.
4. Open a merge request. The pipeline builds and tests it.
5. Have someone other than you approve it.
6. Merge it by a merge commit, and delete the branch once no request targets it. Whoever follows the repository gets a mail, of a tag too.
7. Close the issue once what it asks for is seen on the test server.

You may rewrite your branch until it is merged; tell its reviewers. The host refuses to rewrite `main` and the tags.

## When it goes otherwise

- **Nobody can book:** a maintainer may merge the correction as soon as the pipeline passes. Someone else reviews it on the next working day.
- **A merged change fails:** a maintainer has it reverted by a merge request. A changed table does not come back with it; correct that forward.
- **Your change needs one not yet merged:** start from that branch and let your request target it. Rebase yours whenever it changes. Once it is merged, aim yours, rebased, at `main`.

## A release

1. All its issues are closed, and the pipeline of `main` passes.
2. A maintainer opens a merge request with the version and the section of `CHANGELOG.md`, and holds that section against the merge requests since the last tag; what is missing is added.
3. Another maintainer approves and merges it, then sets the tag `v<major>.<minor>.<patch>`: major where a hotel has to change its program, minor for something new, patch for a correction.
4. The pipeline builds the release from the tag.

A faulty release: a maintainer puts the former one back; its correction gets a new number.

## Access and keeping

A maintainer grants access. The history of `main` records the changes.
The repository is copied to the backup server every night, from where a maintainer restores it.
`main` and the tags stay as long as the service, the builds of a release 2 years.
````
