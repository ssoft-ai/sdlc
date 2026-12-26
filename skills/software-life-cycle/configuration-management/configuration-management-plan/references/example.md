# Typical configuration management plan

The example below is the plan of a small web service, kept as a section of its guide for contributors.
Follow its form: a heading per element, its rules in a list or a table, an element whose condition does not hold left out.
Replace the content with that of the project at hand.

````markdown
# Configuration management

Approved by Olga Smirnova, maintainer, on 2026-11-02; earlier versions in the history of this file.

## Scope

The plan covers the repository `booking`: code, tests, build files, documents.
Build outputs, local settings and credentials are kept out by `.gitignore`.

## Responsibility

- Someone other than the author approves each change of `main`.
- A maintainer approves each release.
- A maintainer grants write access to the repository.
- Olga Smirnova sees that this section is followed.

## Identification

A release is the tag `v<major>.<minor>.<patch>` on `main`, by semantic versioning.

## Lines of development

| Line | Purpose | Starts from | Enters |
|---|---|---|---|
| `main` | the line releases are made from | - | - |
| `<author>/<goal>`, such as `ivanov/free-slot-after-timeout` | the work on an issue | `main` | `main` |

A line of work is deleted once it is merged and no open request targets it.

## Dependent lines

- A line may start from the line of an open merge request; its own request then targets that line.
- When the lower line is rewritten, the upper is moved onto its new version, without the changes replaced.
- The lower line is merged first; the upper is then rebased onto `main` and its request targets `main`.

## Rewriting

- The author may rewrite a line of work until its merge, and tells its reviewers so.
- `main` and the tags are never rewritten; the host refuses it.

## Baselines

`main` after each merge, and each release tag.
The host tells everyone who follows the repository of each of them.

## Change control

1. The change has an issue with the criteria it is to meet and the parts of the service it affects.
2. A merge request carries the change; the pipeline builds and tests it.
3. Someone other than the author approves it.
4. It is merged by a merge commit.
5. The issue shows the state of the change, and is closed once its criteria are met on the test server.

## Urgent changes

A fault that stops booking in production may be merged on the word of a maintainer once the pipeline passes; the review follows the next working day.

## Failed changes

A change that fails after its merge is reverted by a merge request of its own, on the word of a maintainer.
A release that fails is taken back as its release plan says.

## Change records

A commit message has a subject of at most 72 characters, a body with the reason, and the line `issue: <key>`.
The history of `main` is the record of the changes; the merge itself brings it up to date.

## Releases

1. The maintainer opens a merge request that sets the version and dates the section of `CHANGELOG.md`.
2. Every issue of the release is closed, and the pipeline of `main` passes.
3. The maintainer sets the tag; the pipeline builds the release from it.

`CHANGELOG.md` tells the users what each release changes for them.

## Activities

| Activity | When | Starts from | Leaves |
|---|---|---|---|
| change control | at each merge request | the issue | the merge commit |
| release control | at each tag | the merge request of the release, merged | the release page |
| audit | before each release | the changelog and the merge requests | a comment in the merge request of the release |

## Status accounting

The issues and the merge requests hold the status of the changes, the tags the released versions.
The release page lists the merge requests of each release.

## Audits

Before a release, a maintainer checks that each entry of the changelog has its merge request; what is missing is noted in the merge request of the release and added before the tag.

## Storage

The host keeps the repository; it is mirrored every night to the backup server, from which a maintainer restores it.
Tags and `main` are kept for the life of the product; the builds of a release are deleted 2 years after it.
````
