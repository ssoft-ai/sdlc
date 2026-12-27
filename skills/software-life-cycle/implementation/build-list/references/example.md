# Typical build list

Follow the form of the example below, and replace the content with that of the build at hand.

````markdown
# What booking-api 1.5.0 was built from

Image `sha256:9b1f64c0d27ea35184c6f90b7d3e52a8416fbc09e85d713a2f64b08c9d1e7356`, built by run 5120 of the pipeline on 14 December 2026, 16:10 to 16:22 Berlin time.

## Taken in

| What | Version | From |
|---|---|---|
| the program, the booking pages, the changes of the database up to `0012_moved_from` | commit `4be19c7f02d8a6b35e914c70fd2863ab95e1d704`, tag `v1.5.0` | `git.example.com/booking/api` |
| 41 libraries | `requirements.lock` of the same commit, each with version and hash | `packages.example.com` |
| the base image, with Python 3.13 | `sha256:c27e05ab819d4f3672b0ea5c18f7d2946e3ba07158cd92f4061b7e85a3d9f42c`, tag `3.13-slim` | `registry.example.com/base` |
| `libpq5`, fetched by the recipe | 16.6-1 | `mirror.example.com/debian` |
| the recipe and its script | `Dockerfile` and `build.sh` of the same commit | `git.example.com/booking/api` |

## Set and built with

| | |
|---|---|
| `VERSION` | 1.5.0, from the tag |
| `DEBUG` | off |
| `PACKAGES_TOKEN` | secret, from the store of the pipeline |
| platform | `linux/amd64` |
| Docker | 27.3.1 |
| cosign, with the key `booking` | 2.4.1 |

## Order

`build.sh` holds it. Two steps cannot change places:

- The booking pages are put together before the program is copied. The other way round the image holds no pages, and no step fails.
- The image is published before it is signed, since cosign signs what lies in the registry.

## Given

| What | Where |
|---|---|
| the image above, `booking-api:1.5.0` | `registry.example.com/booking-api` |
| its signature | beside it |
| the log of the run | run 5120 in the pipeline, until 14 December 2027 |
| this list, and `packages.txt` with the packages found in the finished image | the release page of 1.5.0, as long as the image is in use |

## Otherwise than in 1.4.2

- The base image is newer; before it was `sha256:77d0e1f3a94b2c685d10f7e36ab8c942507fe1d83b69a0c4f25e7d816b3c9a08`.
- `libpq5` is new.
- Not in it: `booking.env` with the settings of a server, which each installation has of its own.
````
