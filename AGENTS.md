# AGENTS.md - SDLC

SDLC is a catalog of skills in the open Agent Skills format that carries an agent through
software development the way the industry standards describe it.

An agent working in this repository should follow `CONTRIBUTING.md`, the requirements in
`docs/requirements/` and the accepted decision records in `docs/adr/`.

## Map

| Path | Holds |
|---|---|
| `skills/software-life-cycle/` | the root of the catalog; every other skill stands inside the folder of the skill its `sdlc-refines` names |
| `skills/INDEX.md` | the index of the skills, generated from their own files |
| `evals/<name>/` | the eval cases of a skill |
| `scripts/ci/check.js` | runs the tests and every check of `scripts/tools/` |
| `scripts/lib/skills.js` | the reader every check finds the skills through |
| `docs/requirements/`, `docs/adr/` | the requirements and the decision records |

## Commands

| Command | Does |
|---|---|
| `node scripts/ci/check.js` | runs every check |
| `node scripts/tools/catalog-index.js --write` | regenerates `skills/INDEX.md` after a skill is added, moved or its name, description or `sdlc-level` changed |
