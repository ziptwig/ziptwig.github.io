# Containers

The [Docker quick start](https://ziptwig.github.io/guide/getting-started#docker) shows how to set `image` for GHCR or a local build. Pin a version or digest for production.

## Run CLI commands

Use the running container to inherit its environment and mounts. If the server was started with runtime flags, repeat any flags the command needs before the command name. Add `-it` after `docker exec` for interactive commands.

```sh
docker exec ziptwig /usr/local/bin/ziptwig list
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:import shlink
```

For a one-off command without a running server, use the same image and volume as the quick start:

```sh
docker run --rm -e API_KEY -e DEFAULT_ORIGIN \
  -v ziptwig-data:/var/lib/ziptwig "$image" short-url:list
```

Use the same database settings for [other deployments](https://ziptwig.github.io/cli/#choose-the-database-first). Without the volume or a database connection, a new container can’t see your links.

## Docker Compose

Use Compose v2.24.4 or newer and run these commands from a checkout with the supplied Compose files. Export `API_KEY` from your secret manager. Set `DEFAULT_ORIGIN` to your public HTTPS origin without a path; it defaults to `http://127.0.0.1:8787`. Put optional settings such as `BASE_PATH` in `.env.runtime`. Both configurations publish the app on `127.0.0.1:8787`; set up [HTTPS ingress](https://ziptwig.github.io/deploy/#configure-ingress-and-check-readiness) for public links.

Build the image first, then choose one storage configuration below. The base file and the PostgreSQL override both use the same `ZIPTWIG_IMAGE`:

```sh
export ZIPTWIG_IMAGE=ziptwig:local
docker build -t "$ZIPTWIG_IMAGE" .
```

If you have access to an already published image, set `ZIPTWIG_IMAGE` to its pinned reference and pull it before running `up --no-build`.

**SQLite** starts one application instance with a named volume, `sqlite_data`, mounted at `/var/lib/ziptwig`:

```sh
docker compose up --no-build -d --wait
```

**PostgreSQL 19** uses the override. If you have an existing PostgreSQL 18 volume, [upgrade it first](https://ziptwig.github.io/deploy/containers#upgrade-from-postgresql-18). For a new installation, generate `POSTGRES_PASSWORD` once with `export POSTGRES_PASSWORD="$(openssl rand -hex 32)"`. Save it in your secret manager and inject the same value on subsequent runs.

```sh
docker compose -f compose.yaml -f compose.postgres.yaml up --no-build -d --wait
```

The override removes the SQLite mount. It provides the password to PostgreSQL, the app, and the one-shot `migrate` service through a Compose secret file. Migration waits for PostgreSQL, and the app waits for successful migration. PostgreSQL uses the `postgres_data` named volume and does not publish a host port. Changing the environment secret alone does not rotate the password of a database already initialized on that volume.

The base Compose file explicitly clears `DATABASE_URL`; setting it in `.env.runtime` does not select an external database. The supplied PostgreSQL override selects its own `postgres` service. To use external PostgreSQL with containers, configure a `DATABASE_URL` for the HTTP image in your own container configuration and [run the migration](https://ziptwig.github.io/deploy/#postgresql-migrations) from a trusted host first.

For [SQL Server](https://ziptwig.github.io/deploy/#sql-server-migrations) or [MySQL or MariaDB](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations), use your own container configuration rather than either supplied Compose setup. Inject `DATABASE_URL` as a secret in the container environment and apply the matching schema migration before starting the app.

## Upgrade from PostgreSQL 18

Changing the image tag is not a [PostgreSQL major upgrade](https://www.postgresql.org/docs/19/upgrading.html). The PostgreSQL 19 image refuses to start on the old volume. ZipTwig’s `migrate:pg` updates the application schema, not the database engine.

These steps assume the supplied single-database stack. Keep the old checkout, project name, image and credentials for rollback. Use the same `API_KEY`, `POSTGRES_PASSWORD` and `DEFAULT_ORIGIN` throughout. Copy `.env.runtime` if present and reproduce any other runtime settings in the new checkout, including `BASE_PATH`. Run each step separately and stop on any error.

Before downtime, run `docker build -t ziptwig:pg19 .` in the **new checkout**, using an unused tag. If you have access to a newer published image, set `image` to its pinned reference and use `docker pull "$image"` instead. Keep the old image intact. Set `BACKUP_DIR` to an absolute path on encrypted storage outside both checkouts.

1. Pause traffic and stop all other writers. Record an existing link’s destination and visit count through the management API. In the **old checkout**, with the original project name, stop the app and dump the running PostgreSQL 18 database.

```sh
umask 077
backup=$(mktemp -d "${BACKUP_DIR:?Set BACKUP_DIR}/ziptwig-backup.XXXXXXXX")
echo "$backup"
docker compose -f compose.yaml -f compose.postgres.yaml stop app
docker compose -f compose.yaml -f compose.postgres.yaml exec -T postgres \
  pg_dump -U ziptwig -d ziptwig -Fc > "$backup/ziptwig.dump"
docker compose -f compose.yaml -f compose.postgres.yaml stop postgres
```
2. In the **new checkout**, in the same shell, set `export ZIPTWIG_IMAGE="$image"` for the release or `export ZIPTWIG_IMAGE=ziptwig:pg19` for the local build. Choose an unused project name to create a separate volume. Start only PostgreSQL, then restore the dump **before** starting ZipTwig.

```sh
export COMPOSE_PROJECT_NAME=ziptwig-pg19
docker compose -f compose.yaml -f compose.postgres.yaml up -d --wait postgres
docker compose -f compose.yaml -f compose.postgres.yaml exec -T postgres \
  pg_restore -U ziptwig -d ziptwig --single-transaction < "$backup/ziptwig.dump"
docker compose -f compose.yaml -f compose.postgres.yaml up --no-build -d --wait
```
3. Check health and compare the destination and visit count through the management API. Don’t follow the short link: a redirect can consume a limited visit. Keep using the new project name after cutover. Retain the encrypted dump and the old volume until you have verified your backups.

To roll back **before reopening traffic**, stop the new stack with `docker compose -f compose.yaml -f compose.postgres.yaml down` (no `-v`). Return to the old checkout, restore the original project name and `ZIPTWIG_IMAGE`, and start the old stack. After traffic resumes, reconcile any new writes before switching back.

## Podman

Use Podman on Linux or a running Podman machine. From the project root, build in Docker image format to preserve the health check:

```sh
image=localhost/ziptwig:local
podman build --format docker -t "$image" .
```

If you have access to a published image, set `image` to its pinned reference and run `podman pull "$image"` instead. Export `API_KEY` and `DEFAULT_ORIGIN` as for [Docker](https://ziptwig.github.io/deploy/#run-the-standalone-server), then start one SQLite instance:

```sh
podman run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig "$image"
podman healthcheck run ziptwig
```

Run the health check after the server starts. Supply any additional runtime settings when creating the container; `podman run` does not read `.env.runtime` unless you pass it with `--env-file`. Keep the `ziptwig-data` volume when replacing the container.

## Health, logs, and volumes

The HTTP image runs as `65532:65532` and contains the compiled server and CLI, but no shell or Bun CLI. Its health check runs `ziptwig health` against container loopback. It reads `PORT` and `BASE_PATH` from the environment, with `PORT=8080` set in the image. Give the container user write access when replacing the SQLite named volume with a bind mount, accounting for user-namespace mapping on rootless engines.

Use `docker compose ps -a` and `docker compose logs app` to inspect startup. For the PostgreSQL stack, use the same two `-f` options and inspect the `postgres` and `migrate` logs if the app has not started. A migration container that exits successfully is expected. Review logs privately and redact credentials and visitor data before sharing them.

Keep the same Compose project name and `-f` options when stopping, upgrading, or restoring the stack. `docker compose down` preserves volumes; **`docker compose down -v` deletes them**. A checkout under a different Compose project name can create fresh volumes and make existing data appear missing.

## Back up and replace containers

- **SQLite:** Stop the app (`docker compose stop app` or `podman stop ziptwig`) and close all other database connections before archiving the entire volume, including any remaining WAL file. Use the [Docker volume backup workflow](https://docs.docker.com/engine/storage/volumes/#back-up-restore-or-migrate-data-volumes) or [podman volume export](https://docs.podman.io/en/latest/markdown/podman-volume-export.1.html), not an archive of the container's writable layer. Restore into a fresh volume and verify ownership before starting a test container against it.
- **PostgreSQL:** Use a database-aware backup rather than archiving a live data directory. With the supplied Compose stack, the database container includes `pg_dump`. Run the following in a private directory, use a new filename for each backup, and check the command succeeded before retaining the dump:

```sh
umask 077
docker compose -f compose.yaml -f compose.postgres.yaml exec -T postgres \
  pg_dump -U ziptwig -d ziptwig -Fc > ziptwig-postgres.dump
```

Restore with [pg\_restore](https://www.postgresql.org/docs/19/app-pgrestore.html) into a separate empty database before testing.

Keep SQLite archives and PostgreSQL dumps encrypted and off the container host.

For a local update, build with a new image tag and set `ZIPTWIG_IMAGE` to that tag. If you have access to a published update, set `ZIPTWIG_IMAGE` to its full pinned reference and run the relevant `pull app` command below. For either update, run the corresponding `up --no-build` command:

```sh
# SQLite
docker compose pull app
docker compose up --no-build -d --wait

# PostgreSQL, using the same image for app and migrate
docker compose -f compose.yaml -f compose.postgres.yaml pull app
docker compose -f compose.yaml -f compose.postgres.yaml up --no-build -d --wait
```

Check health, a disposable redirect, and visit persistence before routing traffic. Keep the previous image. If the schema is compatible, set `ZIPTWIG_IMAGE` to the old reference and run the matching `up --no-build` command, or recreate the Podman container with the old image and the same volume. Pull the old image first if it was published and is no longer available locally. If the schema is incompatible, follow [database recovery](https://ziptwig.github.io/deploy/#back-up-and-roll-back) instead of starting the old image on the upgraded data.

[Source](https://ziptwig.github.io/deploy/containers)
