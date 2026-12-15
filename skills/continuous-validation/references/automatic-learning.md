# A model that learns automatically

These rules add to `SKILL.md` where the system learns continuously and automatically, without
human involvement, so that the model changes in use with no decision taken on each change.

## Preventing undesired changes of the model

Outcomes served: maintenance decision enabled.

| Step | What the agent does |
|---|---|
| Rollback | Include in the system an automatic rollback of the model to its earlier version, triggered where a monitored indicator crosses a threshold defined for it, so that no undesired change of the model stays in use |
| Thresholds | Define the thresholds that trigger the rollback |

The rollback reverts the model through the automated process for reverting it to an earlier version
that the configuration management process implements.
