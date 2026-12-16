# Requirements: the catalog

The requirements the catalog as a whole meets. The requirements of each skill stand in
`skill.md`, the decisions behind them in `docs/adr/`. A statement below is a requirement, except
under Goal and user, which states the purpose the requirements serve; a statement saying
"should" is a recommendation, and a statement saying "may" a permission. Where they disagree,
the accepted records stand above this file.

## Goal and user

- The catalog serves any user of an agent reading the open Agent Skills format, in any project
  of that user.
- Its goal is that an agent with the catalog does the work of software development better than
  the same agent without it, as shown on real tasks.
- The life cycle standards are the reference documents the catalog is built on: neither a
  benchmark the agent's work is measured against nor a compliance target.

## Standards

- The life cycle standards are ISO/IEC/IEEE 12207 and ISO/IEC/IEEE 15288, with the process
  assessment model ISO/IEC 33061 for the base practices and the work products of their
  processes. ISO/IEC 5338 joins them for a system being developed that has an AI function, and
  never because the agent doing the work is an AI.
- The items of a process are its purpose, outcomes, activities, tasks, base practices and work
  products in the life cycle standards.
- The skeleton of the catalog is the root and the process skills; it is complete once every
  process of the life cycle standards, ISO/IEC 5338 included, has its skill and every such skill
  holds the items of its process.

## Levels and naming

| Level | Covers | Refines | Name | `sdlc-level` |
|---|---|---|---|---|
| Life cycle | the life cycle model, its stages, the processes each stage draws on, and the decision gates that open and close the work of each stage | - | `software-life-cycle` | `life-cycle` |
| Process | a life cycle process, in the parts `skill.md` states | the life cycle | the name of the process in ISO/IEC/IEEE 12207, or where it has none, in ISO/IEC 5338, without the word "process" and the qualifier "System/Software" | `process` |
| Practice | a way of working with the work products of a process, with no particular language or tool, after the standard refining the process where such a standard exists: the outcomes of the process it achieves, named, and what it does with those work products, when and how | the process whose outcome it achieves: where several processes do work of the same kind, the outcome the practice achieves decides, and where that leaves the choice open, the issue of the skill; it may read the work products of any process | the name of the practice in ISO/IEC/IEEE 24765, or where it has none, in the standard refining the process, or where neither names it, the name agreed in the issue of the skill; except that a practice whose work is to produce and keep a work product of its process is named after that work product, as `skill.md` names it | `practice` |
| Language or tool | what a language or a tool changes in how a practice achieves its outcomes: a command, a construct, a limit | a practice | `<language-or-tool>-<practice>`, the name of the language or the tool in `a-z` and `0-9` | `language-or-tool` |

- A concern an existing skill covers should become a rule of that skill, not a new skill.

## Refinement chain

- The root carries no metadata key `sdlc-refines`. Any other skill carries `sdlc-refines` naming
  the skill it refines, the skill whose folder holds its own.
- Following `sdlc-refines` from any skill reaches the root, with no cycle.
- `sdlc-level` names the level the chain of `sdlc-refines` places the skill at.
- A narrower skill refers to the skill it refines by its name in backticks. It takes that
  skill's purpose, outcomes, activities, tasks, inputs, outputs and names as given, contradicts
  none of them and refers to them by name rather than restating them.
- No skill names a skill below it, so adding a skill changes no other skill.
- The root tells the agent, where the work at hand may be covered by a narrower skill, to find
  that skill and load it, naming no tool and no skill. The catalog adapts to no particular tool
  that provides skills to an agent.

## Parts read by a particular agent

| Part | Read by | Holds |
|---|---|---|
| `skills/` | every agent reading the Agent Skills format | the skills of the catalog, and their index `skills/INDEX.md` |
| `evals/` | an evaluation tool | the eval cases of the skills |
| a directory named after an agent's convention | that agent alone | a manifest, a hook or a setting of that agent |

- A skill holds its rules whole in its folder, so that every agent applies it alike.
- A part read by a particular agent holds nothing a skill needs, changes none of the skills'
  rules, and carries no rule of its own.

## Invariants

A property below is held by a check of `scripts/tools/` that the pipeline runs over the catalog on
every pull request, and tests cover the code of the check. A property without such a check binds
only as a review remark until a check holds it.

- Every skill meets the Agent Skills specification.
- The refinement chain meets the requirements of its section: `sdlc-refines` names a skill of
  the catalog, the chain reaches the root, `sdlc-level` agrees with the chain, a skill refers to
  the skill it refines, and refers to no skill outside its chain.
- Every file a skill names under its own folder exists, in a directory directly inside the
  skill's folder.
- Every skill stands where `skill.md` places it, and no skill carries the name of another skill.
- No tracked path of the repository is longer than 150 characters.
- `skills/INDEX.md` is what the index script generates from the skills as they stand.
- Every process skill lays out its Inputs and Outputs as `skill.md` states.
- A work product passed between processes appears under the same name on the side of each: an
  output naming a process as its receiver is an input of that process naming the producing
  process as its source, and the converse. A table names each process apart, as "the <title>
  process", and each work product apart, products sharing a cell separated by a semicolon or by
  a comma before "the", a name ending before the first colon or comma.

## Eval cases

- The cases of a skill stand in `evals/<name>/`.
- A case is judged by the result a response leaves, never by the way it reached that result.
- Beside every case stand a response known to pass and a response known to fail.
- A case may carry an indicator that the skill was loaded; the indicator reports and is no part
  of the verdict.
- A case stays in the suite even where a response without the skill passes it.
- The results of a run are not committed.
