# An AI system

These rules add to `SKILL.md` where the system is an AI system or includes one, as
`software-life-cycle` defines one.

## Configuration identification

Outcomes served: items managed, status maintained.

| Subject | What the agent does |
|---|---|
| AI artifacts | Place the artifacts of the AI system under configuration management: the data that represent the model - rules, weights, parameters -, the documentation of the AI elements, and the data and metadata |
| Model with its data | You should manage the configuration of a machine learning model together with the data it was trained on, for traceability - audit, regulation - and for reproducing experiments |
| Building and testing data | You should manage the data that build and test the model as configuration information, through the configuration management in which the operability of the AI system is continuously controlled and kept |
| Large artifacts | You should provide for AI artifacts, data sets above all, that are large and stored apart from the code and configuration files, deciding their retention apart from the practice of traditional software where their size calls for it, such as a shorter retention of versions |
| Older data | You should keep, where the system needs it, an older data store intact for reverting a version of the application |
| Behaviour beyond versions | You should not take the versions of the configuration items as a sufficient picture of the configuration: they no longer show the assured behaviour of the configuration in operation, and instances in the same configuration can behave differently |

## Configuration change management

Outcomes served: changes managed, releases approved.

| Subject | What the agent does |
|---|---|
| Model reverting | Implement, under the organization's policy and procedures, an automated process for reverting the model to an earlier version |
| Its use | You may use that process to remove a model's suboptimal performance quickly |
| Previous runtime model | You should provide in that process for reverting to the previous version of the runtime model when a new one shows quality problems |
| Source control for AI | You should consider, at the design and development stages, source control tools specific to AI that take data engineering and model training into account |

Putting an earlier model back into use is also an act of the operation and maintenance processes.
