---
name: gitlab-product-release-information
description: Publishes, corrects and withdraws releases on GitLab with their descriptions and files, by `glab release` - the tag a release stands on, links to files, milestones, the date and the permanent link to the latest release -, with the traps of the commands. Use when a release or its description is made, published, edited or deleted on GitLab; when a file is attached to a release; when a release shows the wrong commit, is gone, was changed unasked, or an older one is shown as the latest. Not for writing a changelog without GitLab, for setting tags in git, nor for a pipeline that publishes.
metadata:
  sdlc-refines: product-release-information
  sdlc-level: language-or-tool
---

# Product release information on GitLab

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `product-release-information` for the information GitLab shows as a release, worked on by the command `glab`.

## Before the work

Where the rules of `product-release-information` are not in the conversation, load that skill first.

## Content

| Element | Carried by |
|---|---|
| Identification | the tag, the name and the date `released_at` of the release |
| Kind | the name and the description, as GitLab has no mark for a trial release |
| Not released yet | a part of the changelog, or a file outside GitLab, as GitLab keeps no draft |
| Components | the links of the release to files, and the archives of the source GitLab adds, which hold no submodules |
| Authenticity and check | where the readers have to check the files, their digests, written into the description, as GitLab shows none of a linked file |
| The parts of the form below the heading | the description of the release, in Markdown |

## States

| State | How GitLab shows it |
|---|---|
| Draft | not at all: the text stands in the changelog or in a file |
| Published | `glab release view <tag>` shows the release, also where its date lies ahead |
| Withdrawn | not at all: the notice at the start of the description says it |
| Dropped | not at all: no release has the tag |

## Transitions

The commands are written for a POSIX shell.

| Transition | Command | Completed when |
|---|---|---|
| Collect | an edit of the changelog or of the file | the entry stands there |
| Publish | `glab release create <tag> --no-update --name '<title>' --notes-file <file> <attached files>` | `glab release view <tag>` shows it |
| Correct | `glab release create <tag> --name '<title>' --notes-file <file>`, which changes the release that is there | `glab release view <tag>` shows the corrected description and the former name |
| Withdraw | the same command with the notice at the start of the description | the notice is shown |
| Drop | none, as nothing stands on GitLab yet | the entries are moved as the transition Drop of `product-release-information` states |

## Work

| Step | What the agent does |
|---|---|
| Tag first | Push the tag and check by `git ls-remote --exit-code origin refs/tags/<tag>` that it is there before the release is made, as `glab` otherwise sets it on whatever the default branch holds |
| Seen at once | Have the text and the files checked before the command, as readers see the release at once, a date that lies ahead notwithstanding |
| New release | Give `--no-update` for a new release, as the command otherwise changes the release the tag already has |
| Milestone | Give `--no-close-milestone` beside `--milestone` where the milestone has work left, as the command closes it |
| Latest | Tell the user, before a release is published or withdrawn, where GitLab will then show one as the latest that readers should not take, such as a trial one, one of an older line or a withdrawn one, as it goes by the date alone |
| Link to the latest | Where readers follow the permanent link to the latest release and it can lead to such a release, give them the address of the version to take instead |
| Linked files | Link no file that ends or changes, such as an artifact of a job that expires, as a release holds the link and not the file |
| Names of files | Attach files whose names hold only letters, digits, `_`, `-` and `.`, as GitLab refuses the link to any other and the release then stands without it |
| Missing file | Add a file to a release that is there by `glab release upload <tag> <file>` |
| File exchanged | Where a wrong file is replaced, remove its link and the file where it is stored too, such as in the package registry, on a decision, as the link and the file are kept apart |
| Name and description | Read both by `glab release view <tag> -F json` before a correction and give both, as `--notes-file` replaces the whole description and some versions of `glab` put the tag in place of a name not given |
| Date | Leave out `--released-at` for a new release made on its day, as a past date marks it as historical and GitLab records no evidence of it |
| Tag of a published release | Do not delete the tag of a release, as GitLab deletes the release with it |
| Tag gone | Where the tag of a release is gone, push it again on its commit and make the release anew with its former date by `--released-at` |
| Deleted release | Delete a published release only on a decision; its tag stays unless `--with-tag` is given |

## Checks

| Criterion | What the agent does |
|---|---|
| Commit | Compare the commit of the tag on the server, by `git ls-remote origin refs/tags/<tag> 'refs/tags/<tag>^{}'`, with the commit the release is made from; passed where they are the same, for an annotated tag in the line that ends with `^{}` |
| Files | Download the files by `glab release download <tag> --dir <empty folder>` and compare them with those built, apart from the archives of the source; passed where all are there and the same |
| Latest | Run `glab release view` without a tag; passed where it shows the release readers should take, or the user knows that it does not |
| Milestones | Look at the milestones given to the command; passed where only those are closed whose work is done |
