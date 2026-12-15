# Guardrails and a safe alternative model

These rules add to `SKILL.md` where guardrails bounding the outputs of the model, or a safe
alternative model the system can switch to, are defined for the model, such as in the system
requirements.

## Responding to a deviation

Outcomes served: maintenance decision enabled.

| Step | What the agent does |
|---|---|
| Guardrails | Where a validation finds a deviation and guardrails are defined, apply them, keeping the outputs of the model within the bounds they set |
| Safe model | Where a validation finds a deviation and no guardrails are defined, switch the system by default to the safe alternative model defined |
