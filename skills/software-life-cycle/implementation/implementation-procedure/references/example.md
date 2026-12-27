# Typical implementation procedure

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
The section of the readme:

## Build

Builds the container image of the Booking API for `linux/amd64`. To run a published one, follow the installation guide.

You need Git, Docker 27 or later, and access to `registry.example.com` for the base image: `docker login registry.example.com` with your own account.

```sh
git clone https://git.example.com/booking/api.git
cd api
./build.sh
```

The build is good when its last line is `built booking-api:dev` and this prints `dev`:

```sh
docker run --rm booking-api:dev --version
```

| Set | It changes | Default |
|---|---|---|
| `VERSION` | the version the image states and is tagged with | `dev` |
| `DEBUG=1` | adds the debugger, for local work only | off |

Only the pipeline publishes. On a tag such as `v1.4.2` it runs the same script with `VERSION=1.4.2`, tests the image, pushes it to `registry.example.com/booking-api` and signs it. The key lies in its secret store.

**`pip` ends with `DO NOT MATCH THE HASHES`:** the package fetched is not the one the lock file names. Leave the lock file as it is and build again. Where that fails too, report it: the package may have been replaced.

The script, `build.sh`:

```sh
#!/bin/sh
set -eu
cd "$(dirname "$0")"
VERSION="${VERSION:-dev}"
docker build --platform linux/amd64 \
  --build-arg VERSION="$VERSION" --build-arg DEBUG="${DEBUG:-}" \
  -t "booking-api:$VERSION" .
echo "built booking-api:$VERSION"
```

The recipe, `Dockerfile`, names the base image by its digest and installs by the lock file, with `pip install --require-hashes -r requirements.lock`.
````
