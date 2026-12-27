---
name: github-product-release-information
description: Publishes, corrects and withdraws releases on GitHub with their notes and files, by `gh release` - drafts, the tag a release stands on, trial releases, the mark "Latest", attached files, immutable releases -, with the traps of the commands. Use when a release or its notes are made, published, edited or deleted on GitHub; when a file is attached to a release; when a release shows the wrong commit, is not found, or an older one is shown as the latest. Not for writing a changelog without GitHub, for setting tags in git, nor for a workflow that publishes.
metadata:
  sdlc-refines: product-release-information
  sdlc-level: language-or-tool
---

# Product release information on GitHub

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `product-release-information` for the information GitHub shows as a release, worked on by the command `gh`.

## Before the work

Where the rules of `product-release-information` are not in the conversation, load that skill first.

## Content

| Element | Carried by |
|---|---|
| Identification | the tag and the title of the release, the date GitHub sets at its publication, and for a trial release the mark `--prerelease` |
| Not released yet | a release saved as a draft, which only those see who may write to the repository, or a part of the changelog |
| Components | the files attached to the release, and the archives of the source GitHub adds, which hold no submodules |
| Security | the notes, and the security advisory of the repository, from which GitHub can warn the users of a public repository |
| Authenticity and check | the `digest` GitHub keeps of each attached file, and the attestation of an immutable release, read by `gh release verify <tag>` |
| The parts of the form below the heading | the notes of the release, in Markdown |

## States

| State | How GitHub shows it |
|---|---|
| Draft | `isDraft` is `true` |
| Published | `isDraft` is `false` |
| Withdrawn | not at all: the notice at the start of the notes says it |
| Dropped | the draft is gone |

Read them by `gh release view <tag> --json tagName,isDraft,isPrerelease,isImmutable,publishedAt,body,assets`.

## Transitions

The commands are written for a POSIX shell.

| Transition | Command | Completed when |
|---|---|---|
| Collect | `gh release create <tag> --draft --notes-file <file>` for the first entry, `gh release edit <tag> --notes-file <file>` for a further one; an edit of the changelog where the project keeps it there | the entry stands in the draft or in the changelog |
| Publish, first the draft | `gh release create <tag> --draft --verify-tag --title '<title>' --notes-file <file> <attached files>`, with `--prerelease` for a trial release | the draft passes the checks below that can be done before the publication |
| Publish, then the release | `gh release edit <tag> --tag <tag> --verify-tag --draft=false`, with `--latest=false` where a later version is out | `isDraft` is `false` |
| Correct | `gh release edit <tag> --notes-file <file>` | `body` holds the corrected notes |
| Withdraw | the same command with the notice at the start of the notes, and `gh release edit <other tag> --latest` where the withdrawn one was shown as the latest | the notice stands in `body`, and another release has `isLatest` |
| Drop | `gh release delete <tag> --yes` for the draft | the draft is not in `gh release list` |

## Work

| Step | What the agent does |
|---|---|
| Tag first | Push the tag before the release is published and give `--verify-tag`, beside `--tag` where the release is edited, as GitHub otherwise sets the missing tag itself, on whatever the default branch then holds |
| Release there already | Look by `gh release list` whether the tag has a release or a draft before you make one, as GitHub makes a draft beside it and says nothing; go on with a draft that is there by `gh release edit` and `gh release upload` |
| Several under a tag | Where a tag has more than a release or a draft, address each by its `id` from `gh api repos/{owner}/{repo}/releases`, such as by `gh api -X DELETE repos/{owner}/{repo}/releases/<id>`, as `gh release` takes any of them by the tag, the published one included |
| Address of a draft | Hand on the address of a release only after its publication, as that of the draft then ends |
| Told at once | Finish the checks of the draft before the publication, as GitHub then tells those who watch the repository at once |
| Trial release | Mark a trial release by `--prerelease`, as it otherwise becomes the latest one whatever its tag says |
| Trial release made final | Where a release loses the mark of a trial one, set `--latest` too, as it does not become the latest by itself |
| Release of an older line | Give `--latest=false` for a correction of an older version, as GitHub takes the release published last for the latest, not the highest number |
| Lines | Write each paragraph and each item of a list on a line of its own, as GitHub shows a line break inside it as a break |
| Links | You may link a file of the repository by its relative path, as GitHub leads the link to the file at the tag |
| Generated notes | Use what `gh api repos/{owner}/{repo}/releases/generate-notes -f tag_name=<tag> --jq .body` lists only to compare it with the entries, as it holds the titles of pull requests and not what changes for a reader |
| Names with `@` | Write `@` before a name only for a user of GitHub whom the release is to show as a contributor |
| Whole notes | Read the notes by `gh release view <tag> --json body --jq .body` before a correction, as `--notes-file` replaces all of them |
| Files before the publication | Attach every file to the draft, as readers otherwise find a release without them and an immutable release takes none later |
| Names of files | Attach files whose names hold no space, as GitHub puts a dot in its place |
| Replaced file | Replace a file of a published release by `gh release upload <tag> <file> --clobber` only on a decision, as readers can hold the former one under the same name |
| Tag of a published release | Leave the tag where it is, as GitHub turns a release whose tag is deleted into a draft that its readers no longer see |
| Tag gone | Where the tag of a published release is gone, push it again on its commit and publish the draft as above |
| Deleted release | Delete a published release only on a decision; the tag stays, as that of a dropped draft does, unless `--cleanup-tag` is given, and the tag of an immutable release cannot be used again |
| Vulnerability | You should publish the security advisory of the repository together with the release that corrects the vulnerability |

## Checks

| Criterion | What the agent does |
|---|---|
| Commit | Compare `gh api repos/{owner}/{repo}/commits/<tag> --jq .sha` with the commit the release is made from; passed where they are the same |
| Shown text | Read the notes of the draft as GitHub shows them by `gh api "$(gh release view <tag> --json apiUrl --jq .apiUrl)" -H 'Accept: application/vnd.github.html+json' --jq .body_html`; passed where headings, lists and links are what was meant |
| Files | Compare the names and the digests in `assets` with the files built; passed where all are there and the same |
| Latest | Read `gh release list --json tagName,isLatest,isPrerelease,isDraft`; passed where the latest is the one readers should take, and no draft of the tag is left |
