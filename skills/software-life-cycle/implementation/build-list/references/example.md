# Typical build list

The example below is the list a pipeline writes with the build of a release of a small web service, kept with the release.
Follow its form: which build it is, then what went in and from where, then the order, then what came out.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# booking-api 1.5.0: what it was built from

Written by the pipeline, run 5138, on 2026-12-16 from 10:08 to 10:20 (UTC+2). Belongs to the image `sha256:9b1f64c0...`, and to no other.
Kept with the release 1.5.0. The log of the run, `build.log`, is deleted after a year; this list stays as long as the image.

## Taken in

| What | Version | From |
|---|---|---|
| the program, the booking pages, the texts of the mails | tag `v1.5.0`, commit `4be19c7` | `git.example.com/booking/api` |
| the changes of the database, up to `0012_moved_from` | the same commit, `db/migrations` | the same |
| 41 libraries | `requirements.txt` at `4be19c7`, each with its version and its hash | `packages.example.com`, our mirror of the package registry |
| the base image, with Python 3.13 | `python:3.13-slim`, `sha256:c27e05ab...` | `registry.example.com/base` |
| the recipe and the script | `Dockerfile` and `build.sh` at `4be19c7` | `git.example.com/booking/api` |

Not in it: the settings of a server, `booking.env`, which each installation has of its own; the debugger; the tests.

## Settings and tools

| | |
|---|---|
| `VERSION` | `1.5.0`, set by the pipeline from the tag |
| `DEBUG` | off |
| platform | `linux/amd64` |
| built with | Docker 27.3 on the build server of the company |
| signed with | cosign 2.4 and the key `booking`, from the secret store of the pipeline |

## In this order

1. The base image, by its hash.
2. The libraries. They come before the program, so that a change of the program does not fetch them anew. A hash that does not match ends the build.
3. The booking pages, put together from their templates.
4. The program, the pages and the changes of the database, copied into the image.
5. `VERSION` written into it. Last, since everything after a changed value is built anew.
6. The image published, then signed by its digest. Signed before it is published, there is no digest to sign.

Steps 1 to 5 are those of `Dockerfile`.

## Given

| What | Where |
|---|---|
| `booking-api:1.5.0`, `sha256:9b1f64c0...`, 164 MB | `registry.example.com/booking-api` |
| its signature | beside it |
| this list, `build-list.md`, and `packages.txt`, the packages found in the finished image | the release page of 1.5.0 |

`packages.txt` was compared with `requirements.txt` by the pipeline: the same 41.

## Otherwise than in 1.4.2

Apart from the program: the base image, `sha256:77d0e1f3...` before. The libraries, Docker and the settings are the same.
````
