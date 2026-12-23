# Typical implementation procedure

The example below is the build section of the readme of a small web service and the script it calls.
Follow its form: what is needed first, then the commands, then how one tells that the build is good.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
## Build

Builds the container image of the Booking API for `linux/amd64`. The pipeline calls the same script. To install an image already published, follow the installation guide.

You need:

- Git and Docker 27 or later
- access to `registry.example.com` for the base image: `docker login registry.example.com` with your own account

```sh
git clone https://git.example.com/booking/api.git
cd api
./build.sh
```

The build is good when the script ends with `built booking-api:<version>` and this prints the same version, `dev` unless you set another:

```sh
docker run --rm booking-api:dev --version
```

| Value | Changes | Default |
|---|---|---|
| `VERSION` | the version the image states | `dev`; the pipeline sets it from the tag |
| `DEBUG=1` | adds the debugger, for local work only | off |

The pipeline alone publishes: on a tag `v*` it builds, tags the image for `registry.example.com/booking-api`, pushes it and signs it with the key held in its secret store. The log and the build list are kept with the pipeline run.

The pipeline runs on the company's build server, which reads the repository and writes to the registry. Petr Ivanov alone may change its settings, and only the pipeline may push to `registry.example.com/booking-api`. The secret store passes the key to the signing step as a variable.

**`pip install` fails with `DO NOT MATCH THE HASHES`:** the package fetched is not the one the lock file names. Leave the lock file as it is, run `docker builder prune` and build again. Where it fails again, report it: the package may have been replaced.
````

The script holds the steps:

```sh
#!/bin/sh
set -eu
VERSION="${VERSION:-dev}"
docker build --platform linux/amd64 --build-arg VERSION="$VERSION" --build-arg DEBUG="${DEBUG:-}" -t "booking-api:$VERSION" .
echo "built booking-api:$VERSION"
```

The recipe of the image, `Dockerfile`, names the base image by its digest and installs the dependencies by the lock file.
