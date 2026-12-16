# ADR-0001: Decisions and requirements live in the repository

Status: accepted

## Context

The work on the catalog follows decisions taken in conversation with the owner. They have
been kept in an agent's working notes, in untracked working files beside the repository and,
in part, in `CONTRIBUTING.md`. A contributor, a reviewer or another agent reading the
repository cannot learn them or why they were taken. Reviews reopened settled points, passes
over the skills applied different sets of rules, rule files kept outside the repository
cited sections that no longer existed, and a check kept outside it stopped working
unnoticed.

## Decision

A decision binds the work on the catalog only once it stands in the repository:

| What | Where |
|---|---|
| a decision with alternatives worth keeping | a record in `docs/adr/` |
| a requirement a skill or the catalog as a whole meets | the requirements in `docs/requirements/` |
| a rule every contribution meets | `CONTRIBUTING.md` |

A record is named `NNNN-<subject>.md` and holds the sections Context, Decision, Alternatives
and Consequences, under a status: proposed, accepted, or superseded by a later record that takes
over its subject. A proposed record binds nothing. An accepted record is changed in place when its
decision changes.

Working material, such as source lists, case tables, translations and run results, stays
outside the repository as evidence and states no rule. An agent's notes keep how that agent
works and are no source of a project decision.

An accepted record stands above the requirements and `CONTRIBUTING.md`, and the
requirements above `CONTRIBUTING.md`, wherever they disagree. A rule applied in the work
before these records that neither they, the requirements nor `CONTRIBUTING.md` carry is
dropped: it is work procedure, the content of a skill, a particular case under ADR-0008, or
it contradicts an accepted record.

## Alternatives

- **Everything in `CONTRIBUTING.md`, no records.** Shorter, but the reasons and the
  alternatives weighed are lost, so every decision gets reopened, and the file grows past
  what a contributor reads for a change.
- **Records in the repository, the requirements in the working folder.** Keeps the
  requirements beside their sources, but leaves them out of sight of anyone
  outside the workspace and lets them drift from the records again.
- **The wiki.** The project keeps its wiki for knowledge, outside its tasks and its review.
- **A later record superseding the old one for each change.** Leaves a reader to follow a chain
  of records to the decision in force.

## Consequences

- A reviewer and an agent read the same rules, and a check can cite the requirements.
- A decision is disputed by a change to its record, not by a remark in a review.
- A decision costs a written record and a review before it binds, and stays proposed while
  it is under discussion.
- The decisions applied before this record are recorded or dropped before the work on the
  skills goes on.
