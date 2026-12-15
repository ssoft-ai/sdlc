# ADR-0002: A bare imperative binds; only a weaker rule names its force

Status: accepted

## Context

A skill is read by agents built on models of different vendors and sizes, so its text has to
be followed correctly by each of them and fit their context. The project has carried
competing forms of writing the force of a rule: a force verb inside the sentence, a force
word opening every rule, a force column beside imperative steps, and a force taken over from
the wording of the standard a rule comes from. Skills written under different forms read
differently, and reviews disputed the form instead of the substance.

## Decision

A rule of a skill is an imperative sentence, its condition first, carrying no other rule. A
bare imperative binds; a weaker rule names its force:

| Form | Force | Chosen where |
|---|---|---|
| "Where X, do Y." | binding | the work is wrong or harmful without the rule |
| "Where X, you should Y." | recommended | the agent may depart from the rule, stating the reason |
| "Where X, you may Y." | permitted | the rule permits an option and imposes no duty |

Every skill states this convention before its rules, even where a skill above it states it,
and nowhere else. The force is chosen by what the rule protects; the verbal form of the
standard a rule comes from is a hint, never the deciding ground, and a rule is never weaker
than a clear requirement it carries.

## Alternatives

Runs of the same rules in each form, on scenarios turning on the force of a rule, on small,
mid-size and large models of a vendor, found no form followed more correctly than another.
The choice falls to size and to how the force travels with the rule.

- **A force verb in every sentence ("the agent shall Y").** Followed as correctly, and
  larger, since the most frequent force is spelled out in every binding rule.
- **Imperative steps with a force column.** Followed as correctly, larger still, and the
  force stays behind in the table when a step is quoted or moved to a reference file.
- **A binding rule giving the reason it protects.** Followed no better under pressure, and
  larger.
- **A force word opening every rule.** Puts the force before the condition it depends on.
- **The force of the source's wording.** Ties the force to how a standard happened to be
  phrased rather than to what the rule protects.

## Consequences

- Every level of the catalog uses the same form, so a narrower skill refines its parent's
  rules without changing how their force reads.
- Skills written with a force verb in every sentence are rewritten to this form.
- Small and mid-size models in every form tested turned a binding rule into advice under
  pressure from the user, and which rule yielded depended on the scenario, not the form. The
  wording of the force does not cure that weakness.
- A run on other vendors' models that shows a form followed more correctly reopens the
  decision through a superseding record.
