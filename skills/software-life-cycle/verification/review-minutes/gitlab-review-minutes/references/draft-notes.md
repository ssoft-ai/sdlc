# Draft notes by command

## Before the first note

List the draft notes the user already has on the merge request:

```sh
glab api projects/:id/merge_requests/<iid>/draft_notes --paginate
```

Read the hashes a finding on a line needs from the last version, as `diff_refs` of a new merge request can be empty for a while:

```sh
glab api projects/:id/merge_requests/<iid>/versions
```

Take `base_commit_sha`, `start_commit_sha` and `head_commit_sha` of its first entry, and read them again after each push, as GitLab accepts outdated ones without a word.

## A finding on a line

Write the note into a file; for a removed line, give `old_line` in place of `new_line`, and for an unchanged line, both.

```json
{
  "note": "<finding>",
  "position": {
    "position_type": "text",
    "base_sha": "<base>", "start_sha": "<start>", "head_sha": "<head>",
    "old_path": "<file>", "new_path": "<file>", "new_line": 12
  }
}
```

```sh
glab api projects/:id/merge_requests/<iid>/draft_notes -X POST -H 'Content-Type: application/json' --input <file>
```

The header is needed, as `--input` sets none.
The command passes where `line_code` of the answer is not `null`: otherwise GitLab has taken the note as one on no line, so delete it and place it anew.
Fields given by `-f 'position[new_line]=12'` lead to such a note.

## A finding on no line, and a reply

```sh
glab api projects/:id/merge_requests/<iid>/draft_notes -X POST -F note=@<file>
glab api projects/:id/merge_requests/<iid>/discussions --paginate
glab api projects/:id/merge_requests/<iid>/draft_notes -X POST -F note=@<file> -f in_reply_to_discussion_id=<id of the discussion>
```

A discussion GitLab opened itself, such as on a push, takes no reply.

## Publishing, discarding, resolving

```sh
glab api projects/:id/merge_requests/<iid>/draft_notes/<id>/publish -X PUT
glab api projects/:id/merge_requests/<iid>/draft_notes/<id> -X DELETE
glab api projects/:id/merge_requests/<iid>/discussions/<id of the discussion> -X PUT -F resolved=true
```

Discard only the notes you created.
Tell the user which draft notes wait on the merge request, and that they are not sent.
Outside a checkout of the project, give `--hostname <host>` and, in place of `:id`, the number of the project or its path with `%2F` for each `/`.
