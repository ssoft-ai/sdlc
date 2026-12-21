# A model of an AI system

| Term | Stands for |
|---|---|
| model engineering | building the model: for a machine learning model, selecting its algorithm, training it and tuning it; for a heuristic model, specifying the knowledge it encodes |
| hyperparameter | a parameter of a machine learning model set before its training rather than learnt from the data, such as the learning rate |
| overfitting | a model performing well on its training data and poorly on operational data |

## Preparing for implementation

Outcomes served: model working.

| Step | What the agent does |
|---|---|
| Practices | Implement the model by the tasks of `SKILL.md` as any other element, with the particulars below, and the rest of the application that contains it, developed without machine learning or knowledge engineering, by those tasks alone |
| Backlog | You should keep the work on the model in the backlog the project maintains for the rest of its work, so that the disciplines coordinate, plan and estimate it together |
| Data engineering | You should coordinate the model engineering with the AI data engineering process, which prepares the data the model is built from, and carry out together with it the activities that combine model engineering and data engineering |
| Computing | You should count among the enabling systems and in the plans the computing capacity and the time that training and optimisation can take |
| Architecture | You should have a combined architecture, weighing cloud and edge computing, that manages the emergent behaviour of the AI system, such as in an industrial application, defined and prescribed through the architecture definition process |

## Performing implementation

Outcomes served: model working, model building documented.

| Step | What the agent does |
|---|---|
| Algorithm | For a machine learning model, select the algorithm by the type of task the model performs, such as clustering, time-series forecasting or classification, and the method best suited to the task |
| Experiment | You may determine the method by experiment |
| Interpretability | You should weigh, in selecting and tuning the algorithm, how interpretable or explainable the model can be: an effective model is usually less interpretable, and an interpretable one supports trust, transparency, accountability and the understanding of the domain and of the data |
| Training | Train a machine learning model by running its algorithm iteratively on the training data, forming its internal representation, such as its weights, and, in supervised learning, using the examples to estimate the function that maps the inputs to the desired output |
| Generalisation | You should have the model generalise from the examples without overfitting |
| Tuning | Tune a machine learning model by optimisation methods that search for the hyperparameter values giving the best performance on the validation data |
| Iteration | You should repeat the selection of the model type and the tuning and change of its hyperparameters until the model performs adequately on the training data |
| Experts | You should have the model engineering, which depends on the experience of experts, carried out or guided by experts whose experience in it a record shows |
| Automation | You may automate the selection and the tuning of a machine learning model in part or in whole by automated machine learning |
| Parallel experiments | You should distribute the experiments among the experts and the computing resources, so that they run in parallel |
| Further tuning | Where a model works to specifications of exceptions or to specifications set beforehand, you may tune it further on the validation data and then test it on the test data |
| Transfer learning | You may start the training from an existing machine learning model built for a slightly different use, to make the training more efficient |
| Frameworks | You may build on existing software frameworks with built-in models and with solutions for data processing, training, testing and orchestration |
| Knowledge | For a heuristic model, take the knowledge from the knowledge acquisition process, acquired from experts, by the analysis of data, or by these together |
| Formalisation | For a heuristic model, formalise the acquired knowledge in the model, explicitly by a procedural approach, or implicitly by a declarative approach with rules, with probabilities, or with rules and probabilities together |
| Model record | Record how the model was built, such as the algorithm and the method selected with the reasons, the data it was trained and tuned on, the hyperparameter values, the experiments and their results, or, for a heuristic model, the knowledge formalised and its sources, and keep the record with the model |
