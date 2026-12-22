# Contributing to SDLC

The requirements a skill and the catalog meet stand in `docs/requirements/skill.md` and
`docs/requirements/catalog.md`; the decisions behind them stand in the records of `docs/adr/`. This
file holds the rules every contribution meets.

## Taking part

A person should report a defect or suggest an enhancement in an
[issue of the project](https://github.com/ssoft-ai/sdlc/issues): a defect in an issue of type
`Fix`, an enhancement in an issue of the type the table of the Issues section gives it. A pull
request should implement an enhancement only once the maintainers have agreed to it in the
issue.

## Conduct

Every participant of the project shall follow the
[Contributor Covenant 2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) in
issues, pull requests and every other space of the project. A participant should report a
violation in a private message on Telegram to [@te_ssoft](https://t.me/te_ssoft). The maintainers
shall enforce the Covenant as its Enforcement Guidelines state.

## Issues

A reporter should open an issue for a problem or a goal of its own, where no open issue carries
it already.

| Part | Force | Rule |
|---|---|---|
| Title | shall | `Type(scope): Subject`, the scope optional; the subject imperative, capitalised, with no final period; the whole title at most 80 characters |
| Type | should | a type of the table below |
| Body of a `Fix` | shall | the sections `Problem`, `Steps to reproduce`, `Expected behaviour`, `Actual behaviour`, `Acceptance criteria` and `Environment` |
| Body of any other type | shall | the sections `Goal` and `Acceptance criteria` |
| `Goal`, `Problem` | shall | the symptom or the missing capability, its cost and what triggers it; no history of the discovery, no alternative weighed |
| `Steps to reproduce` | shall | an action per step |
| Acceptance criterion | shall | a condition of its own, `Given ..., when ..., then ...`, ticked by an observation of what the work delivers by the time the issue closes |
| Plan of checks | shall | none in the body |

```
Feat(verification): Add the verification process skill
```

| Type | What the issue covers |
|---|---|
| `Feat` | a skill, an agent, a command or a hook a user does not have yet |
| `Fix` | behaviour that departs from what the catalog states it does |
| `Refactor` | the shape of a skill or of the code, with nothing a user sees changed |
| `Perf` | a measured cost - tokens, time, size - that the work brings down |
| `Docs` | what a reader is told, in the documentation or the wiki |
| `Test` | an eval case or a test where none reaches the behaviour yet |
| `Chore` | the plugin manifest, the tooling or a dependency |
| `Ci` | the pipeline running the checks |
| `Style` | formatting alone, with no rule and no wording changed |

## Branches

| Branch | Holds | Reached by |
|---|---|---|
| `main` | released versions; the default branch, from which the catalog is installed | a pull request from `dev` at a release |
| `dev` | everything done and not yet released | a pull request from a working branch |
| working branch | an issue | branched from `dev`, or from a working branch of the project with an open pull request the work builds on |

No commit shall land on `main` or `dev` directly.

## Workflow

| Step | Force | Rule |
|---|---|---|
| Issue | should | a change starts from an issue |
| Branch | shall | from `dev`, or from a working branch of the project with an open pull request the work builds on; named as the Commits and branches section states |
| Changelog | shall | a key change has an entry in `CHANGELOG.md`, new or corrected, as the Changelog section states |
| Pull request | shall | targets `dev`, or the working branch it was started from while the request of that branch is open; titled `SDLC-<n>: Subject`, where `<n>` is the number of the issue, or in the form of a commit subject where the request has no issue; the description carries the sections `Problem`, `Summary`, `Implementation` and `Test plan` |
| Merge | shall | the request is merged into `dev` once its checks have passed, its review is given and every acceptance criterion of its issue is checked; a maintainer gives the review of their own request as the comment `LGTM`; a request built on an open request merges after it |
| Close | shall | the issue is closed once its request merges into `dev`: GitHub closes an issue by itself only on a merge into the default branch, `main` |

### From a clone to a pull request

| Step | Force | Rule |
|---|---|---|
| Clone | shall | a member clones the project: `git clone https://github.com/ssoft-ai/sdlc.git`; a person who is not a member forks it on GitHub, clones the fork and adds the project as the remote `upstream`: `git remote add upstream https://github.com/ssoft-ai/sdlc.git` |
| Branch | shall | from the current branch `dev` of the project, or from the working branch the work builds on, named in place of `dev`: `git fetch origin` and `git switch -c <branch> --no-track origin/dev` in a clone of the project, `git fetch upstream` and `git switch -c <branch> --no-track upstream/dev` in a clone of a fork |
| Check | shall | the commands of the Checks section pass |
| Commits | shall | as the Commits and branches section states |
| Push | shall | `git push -u origin HEAD` |
| Pull request | shall | into the target the Workflow section states, in [ssoft-ai/sdlc](https://github.com/ssoft-ai/sdlc), also from a fork |

### Pull requests from a fork

The author of a pull request from a fork should allow edits by maintainers, so a maintainer
can rebase the branch.

## Licence

By opening a pull request, a contributor affirms the right to contribute the content of the
request and contributes it under the terms of `LICENSE.md`.

## Writing

| Subject | Force | Rule |
|---|---|---|
| Language | shall | English: skills, agents, commands, code, comments, commits, issues, pull requests |
| Punctuation | shall | keyboard characters in text for human readers: `-` for a dash, `"` and `'` for quotes, `...` for an ellipsis |
| Standards | shall | named by their ISO, IEC or IEEE designation, with no year, clause or edition, and never by a national adoption |
| Quantities | shall | no word or numeral counting the items of a set the text does not fix, such as "one", "two" or "single" |
| Life cycle model | shall | written in full, never shortened to "model" |
| Comments | shall | none in code, forms or templates; a name carries the meaning |

## Checks

```sh
node --test
node scripts/ci/check.js
```

- The tests, run by `node --test`, hold the behaviour of the checks over catalogs of their own;
  the checks, run by `node scripts/ci/check.js`, hold the properties of the catalog. A test
  comparing a text with another text shall not be written.
- A change that breaks a check shall fix, in the same pull request, every skill the check
  reports.

## Commits and branches

Commit messages shall follow
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). What the
specification leaves to the project:

| Part | Force | Rule |
|---|---|---|
| `<type>` | shall | `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, or another lowercase word for a recurring kind of work none of these names |
| `(scope)` | should | the skill or the part of the catalog the change touches |
| `!` | shall | marks a change that removes or renames a skill, an agent, a command or a hook, or changes a rule of a skill so that a response its cases passed before now fails; the body says what changes for a user |
| First line | shall | at most 72 characters |
| Body | shall | wrapped at 72: why the change was made and what it solves |
| Issue | should | named by the branch and the pull request title; a footer names it where the issue was opened after the branch, whose name therefore carries no issue number |

```
feat(verification): add the verification process skill
```

A contributor shall name a branch `<user>/<type>/SDLC-<n>/<subject>`, without `SDLC-<n>` where no
issue is linked. Every commit of the branch shall pass the commands of the Checks section.

## Changelog

`CHANGELOG.md` shall follow Keep a Changelog; `[Unreleased]` collects the release in progress. The
rules below bind every entry a change adds or corrects.

| Rule | Force |
|---|---|
| An entry records a key change a user notices: a new skill, agent, command or hook, a change of behaviour, a break, a fix of a visible defect | should |
| A refactoring, a test, a tooling or a pipeline change takes no entry | should |
| Subsections appear in the order `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, none repeated | shall |
| An entry is a sentence of at most 100 characters saying what changed, with no detail or retelling | shall |
| No entry of a release covers a change another entry covers: the entry already covering it is extended to the change, and no new entry is added | shall |
| An entry of the release in progress that a change makes untrue is corrected in place | shall |
| No entry contradicts the catalog | shall |

```
- [verification] Added `verification`, the skill of the verification process
- [test-report] Added `test-report`, the skill of the test report refining `verification`
```

## Release

| Step | Force | Rule |
|---|---|---|
| `[Unreleased]` | shall | its entries meet the rules of the Changelog section, and its heading is renamed to the version and date |
| Version | shall | `version` of `.claude-plugin/plugin.json` carries the new version |
| Merge | shall | a pull request from `dev` into `main`; the merge commit on `main` is tagged `v<version>` |
| Released heading | shall | a released heading of `CHANGELOG.md` stays as it is |
