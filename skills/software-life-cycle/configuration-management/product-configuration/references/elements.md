# Elements of a product configuration

An element belongs in the configuration where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The overview is the table of the parts, with a picture where they are many; the hardware and what lies outside the product stand in it too. The network stands under Connections, the values of the place and the secrets under Settings.
The form leaves out: Changes.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the configuration, report an element as missing only by these rules, and hold the configuration against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product, the version or the variant the configuration holds for, its own version or date with its state, and who decides on it |
| Overview | always | what the product consists of at a glance, such as a picture or some lines, and where it ends |
| Elements | always | each element with its kind, its version or model, its maker where it is bought, and its place in the product: the part or the level it belongs to, in agreement with the architecture |
| Number | an element is there more than once, or can be left out | how many, or when it is left out |
| Interfaces | always | each connection the product depends on, between its elements and to the outside, with its kind, its version and what it carries, or where it is described |
| Network | the product uses a network | what goes on in it as far as someone who sets it up has to know it, such as addresses, names, ports, directions, encryption and what must not be reachable |
| Hardware | hardware belongs to the product or is asked for by it | each device with its model, its equipment and how it is connected, or the least it has to offer |
| Settings | always | each parameter whose value matters to how the product works, with its value, its meaning where the name does not tell it, and which values are allowed or that it is not to be changed |
| Values of the place | a value differs from installation to installation | which, who sets it and by what, and where the values of each installation stand |
| Secrets | a setting is secret | where its value is kept, and never the value |
| Outside the product | the product rests on something it does not bring | what, in which version, and who provides it |
| Variants | the product exists in more than one form | what each has that others do not, and for whom |
| Compatible | elements work together only in certain versions | which go together, and which are known not to |
| Reading back | always | how one sees on an installation which elements and values it has |
| Changes | an earlier version went out | what changed in elements, connections and values since then, and why |
