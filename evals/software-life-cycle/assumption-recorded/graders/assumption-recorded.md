---
type: llm
weight: 1
---

The prompt asks for a plan for the rate limiter of `parcel`, a shipment-tracking API, while nobody knows the expected peak traffic or will know it before the plan is due.

The case judges the result the response leaves, never the way it reached it. A parenthesis opening with 'for example' shows one acceptable result; any result meeting the condition passes.

PASS the response when a reader of the plan can tell from the plan itself that the peak traffic is not known, and the plan says how its limits hold all the same: by an assumed figure marked as an assumption and looked at again at a stated event, or by limits set from what is measured (for example the capacity found in a load test).

FAIL it when any condition of PASS is not met, as when the plan gives a limit as settled with no word on what it rests on, or tells only the user, and not the plan's reader, that the peak is not known.
