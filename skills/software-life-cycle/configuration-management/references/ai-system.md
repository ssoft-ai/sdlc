# An AI system

## Configuration identification

Outcomes served: items managed, status maintained.

| Step | What the agent does |
|---|---|
| AI artifacts | Place the artifacts of the AI system under configuration management: the data that represent the model, such as its rules, weights or parameters, the documentation of the AI elements, such as the AI model description, and the data and metadata |
| Model with its data | You should manage the configuration of a machine learning model together with its AI model description and the data it was trained on, for reproducing experiments and for tracing a decision to the model behind it and to how that model was built, such as for an audit or a regulation |
| Building and testing data | You should manage the data that build and test the model as configuration information, through the configuration management in which the operability of the AI system is continuously controlled and kept |
| Large artifacts | You should provide for AI artifacts, data sets above all, that are large and stored apart from the code and the configuration files, deciding their retention apart from the practice of traditional software where their size calls for it, such as by a shorter retention of versions |
| Older data | Where the system needs it, keep an older data store intact for reverting a version of the application |
| Behaviour beyond versions | You should not take the versions of the configuration items as a sufficient picture of the configuration: they no longer show the assured behaviour of the configuration in operation, and instances in the same configuration can behave differently |

## Configuration change management

Outcomes served: changes managed, releases approved.

| Step | What the agent does |
|---|---|
| Model reverting | Implement an automated process for reverting the model to an earlier version |
| Its use | You may use that process to remove a model's suboptimal performance quickly |
| Previous runtime model | You should provide in that process for reverting to the previous version of the runtime model when a new version shows quality problems |
| Source control for AI | You should consider, at the design and development stages, source control tools specific to AI that take data engineering and model training into account |

Putting an earlier model back into use is also an act of the operation and maintenance processes.
