# A release that changes what is in use

## Content

Hold in the plan, in the part of its form whose question it answers, each element below whose condition holds.
Where two parts go out apart, such as a program people install and the service it talks to, settle whether the old program works with the new service, and the new program with the old one.
Where only the old program fails with the new service, send the program out first, by as long as it takes to reach people.
Where the new program fails with the old service, have the service serve both before the program goes out.

| Element | Required where | Complete when it holds |
|---|---|---|
| Expected environment | the release is brought into an environment in operation | the configuration of the target environment before, during and after the release: the versions running side by side, what each reads and writes, and what is unavailable and how long |
| Backup and recovery | the release changes stored data, or could damage them | what is backed up, when and to where, and how the state before the release is restored, with the time it takes and the data entered since the backup that are lost |
| Conversion | stored data, a configuration or an interface takes another form | what is converted, by what means, how the result is checked against the source, and what is done with an entry that does not convert |
| Dependents | others rely on what the release changes, such as a client, a report, an integration or another team | each of them, what changes for it, and what has been agreed with it |
| Withdrawal | those who rely on a version, a system or a service have to leave it because of the release | when the replaced one is withdrawn, until when it is supported, and what becomes of its data |

## Work

| Step | What the agent does |
|---|---|
| Who relies on it | Search for everyone and everything that reads or writes what the release changes, in the code, the documents and the operation of the product, not only in the item changed |
| Versions side by side | Establish whether the version in use and the new version run on the same data or interface at any time |
| Reading each other | Where both versions run on the same data or interface, plan the release so that each can read what the other writes |
| Versions supported | Establish which earlier versions are still supported |
| Change for them | State for each supported version whether it receives the change |
| Conversion tried | Try the conversion on a copy of data like those in use, the oldest kept among them |
| Result compared | Compare the result of the trial with the source |
| Taking back after a conversion | State whether the earlier version can read the data after the conversion |
| Data returned | Where the earlier version cannot read the converted data, state how they are returned to its form |

## Checks

| Criterion | What the agent does |
|---|---|
| Nothing lost | Check that the plan leaves no entry, value or precision of the stored data lost without a decision that accepts it |
| Interruption | Check that each step can be interrupted and resumed or taken back, or that the plan states what is done where it is interrupted |
