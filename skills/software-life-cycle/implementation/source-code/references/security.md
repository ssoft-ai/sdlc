# Code that protects data and access

These rules add to those of `SKILL.md` where the code takes data from outside the process, puts data into a text that is interpreted, such as a command, a query or markup, or protects something from those not entitled to it, such as by a secret, cryptography or a restriction of access.

| Step | What the agent does |
|---|---|
| Untrusted data | Take all data from outside the process as untrusted, such as from a user, a file, a device or the environment |
| Allowed values | Validate untrusted data against what is allowed, such as a list, a range or a format, rather than against what is forbidden |
| Data in code | Pass untrusted data into a command, a query, markup or another text that is interpreted only as a parameter, or, where the interpreter takes none, escaped by a tool made for that place |
| Data as code | Never have untrusted data interpreted as instructions, such as by executing it or by using it as a format string, unless running it is what the requirements ask for, and then within the limits they set |
| Deserialization | Deserialize untrusted data only into types fixed in advance |
| Paths | Where a path from untrusted data must stay inside a directory, check by the components of its canonical form that it does, not by comparing text |
| Logged data | Log untrusted data so that it cannot pass for another entry of the log |
| Limits | Where the program serves other users or clients, limit the resources untrusted data can make it spend, such as memory, time or disk space |
| Authorization | Where access to an operation is restricted, check on every call, where the operation runs, that the caller may perform it on that data |
| Denial | Deny an operation no access rule allows |
| Secrets | Keep secrets out of all that others can read, such as the code, the logs and the messages shown |
| Cryptography | Take cryptographic operations from a proven library rather than build them |
| Library defaults | You should use the interface of the library that chooses the parameters of the cryptography itself, such as the algorithm and the nonce |
| Nonces | Never use a nonce again with the same key |
| Random values | Generate each random value whose prediction or repetition would weaken a protection, such as a key, a token or a salt, by a cryptographically secure generator |
| Comparison | Compare secrets and authentication codes in constant time |
| Passwords | Where the program verifies a password, store only the hash a password hashing function gives |
| Secure connections | Keep on every check of who is at the other end of a connection, such as of the certificate, the host name or the host key |
