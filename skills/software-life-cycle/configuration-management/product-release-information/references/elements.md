# Elements of product release information

An element belongs in the information where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Conversion, Requirements, Data protection and Installation stand under Upgrade; Deprecations, Security, Support and Licence are changes, each under its kind.
Components and Authenticity and check stand below the changes, or where the host of the release shows them.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the information, report an element as missing only by these rules, and hold the information against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the release by its identifier, with its date and, where the identifier does not show it, its kind, such as a major, a feature, a corrective or a trial release, with the iteration of a trial one; for changes not released yet, a part of its own that says so |
| Changes | always | each change that matters to a reader, in a function, a parameter, a command or anything else they use, such as one that lets them do something new, alters or ends what they rely on, or corrects a fault they could meet; with its kind, such as added, changed, deprecated, removed or corrected |
| Breaking changes | a change makes a reader act or stops something they rely on | each such change, marked as one: what stops working, whom it concerns, and what to do instead |
| Conversion | stored data, a configuration or a program of the reader has to take another form | what is converted, by which steps, and whether the earlier release can still be returned to |
| Deprecations | something will be removed or no longer supported | what, from when, and what replaces it |
| Security | the release corrects a vulnerability | the vulnerability by its public identifier where it has one, its severity, the releases it affects, and what a reader does who cannot take the release |
| Requirements | the release sets or changes what the product needs, such as a platform, a version of a dependency or hardware | each requirement, as it holds from this release on |
| Components | the reader receives or relies on parts versioned apart, such as libraries, a data model or documents | each part with its version, or a reference to the list delivered with the release |
| Installation | the release is installed, upgraded or started in another way than the one before it, or it is the first | the steps, or a reference to them |
| Data protection | taking the release can lose or damage data of the reader | what to back up before, and how to recover it |
| Known problems | a problem, a fault or a warning known in the release concerns a reader | each, with its effect and its workaround where there is one |
| Authenticity and check | the reader has to establish that the release is genuine, complete or working | how, such as by a digest, a signature or a diagnostic command |
| Support | the project has set terms of support, and the release changes them or the reader has no other place to find them | where help is found, and which releases are supported until when, as the maintenance strategy sets where there is one |
| Licence | the licence or the copyright changes, or the release is delivered without the text of its licence | the terms that hold from this release on, or where they stand |
