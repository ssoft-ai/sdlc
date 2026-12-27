# Typical commit messages

The messages below belong to a small web service that names the type and the part changed in the first line.
Follow their form: what the change does; the reason and what the difference does not show; the request in a trailer.
Take the types, the scopes and the trailers from the project at hand.

A correction:

```text
fix(booking): keep a slot that crosses midnight

A slot from 23:30 to 00:30 is refused with INVALID_SLOT: its length is
computed from the times of the day, so it comes out negative.
Compute the length from the full timestamps. The limits of 15 and
480 minutes stay as they are.

issue: 214
```

A new behaviour:

```text
feat(booking): offer the next free slot when a room is taken

The office asks for it because half of the refused requests are sent
again by hand for a later time. The search stops after 7 days, as the
index of slots does not reach further.

issue: 231
```

A change that needs no body:

```text
docs(readme): correct the name of the health endpoint
```

| Not written | Why | Written |
|---|---|---|
| `fix: fix bug` | says nothing of the behaviour | `fix(booking): keep a slot that crosses midnight` |
| `fix(booking): add a check for a negative length` | names the code, not the behaviour | the same |
| `feat: add search and update dependencies` | holds changes that can be reverted apart | a commit for each |
| `refactor: apply the comments of the review` | tells the course of the work | the correction folded into the commit it corrects |
