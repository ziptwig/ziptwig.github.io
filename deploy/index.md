# Deploy ZipTwig

Start with [Docker](https://ziptwig.github.io/deploy/containers). If you run ZipTwig without containers, the standalone binary includes the same server and CLI. Choose where to store the database before you start. It holds your links, domains, redirect rules, tags and visit history. See [Configuration](https://ziptwig.github.io/deploy/configuration) for settings and defaults.

| Target                                                                                                                     | Storage                                                                                     | When to choose it                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [Docker](https://ziptwig.github.io/deploy/containers) or standalone binary                                                 | SQLite on a named volume or persistent local disk                                           | One application instance on one host. No separate database server.                                                     |
| Docker or standalone binary                                                                                                | PostgreSQL                                                                                  | Multiple application instances need a shared database, or you already operate PostgreSQL.                              |
| Docker or standalone binary                                                                                                | [Microsoft SQL Server 2022](https://ziptwig.github.io/deploy/#sql-server-migrations)        | You already operate SQL Server and want the server and CLI to share a database.                                        |
| Docker or standalone binary                                                                                                | [MySQL 8.4 or MariaDB 11.8](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations) | You already operate one of these engines and want to share a database across instances.                                |
| [Cloudflare Workers](https://ziptwig.github.io/deploy/cloud#cloudflare-workers-and-d1)                                     | D1                                                                                          | You want a managed Worker and database without a separate application server.                                          |
| [AWS Lambda](https://ziptwig.github.io/deploy/cloud#aws-lambda) or [Vercel](https://ziptwig.github.io/deploy/cloud#vercel) | External PostgreSQL                                                                         | Hosted compute needs a database that persists across function instances. These deployments do not fall back to SQLite. |

## Start ZipTwig

These examples start an SQLite deployment. Use an environment without a network `DATABASE_URL` for the standalone example. Export a stable, random `API_KEY` from your secret manager and use your public HTTPS short-link origin without a path.

For Docker, [choose a versioned image](https://ziptwig.github.io/guide/getting-started#docker) or [build from source](https://ziptwig.github.io/deploy/#build-from-source). The standalone tab assumes you already have the [verified binary](https://ziptwig.github.io/guide/getting-started#standalone-binary).

**Docker**

```sh
export DEFAULT_ORIGIN=https://go.example.com
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig "$image"
```

**Standalone**

```sh
./ziptwig --default-origin https://go.example.com
```

The HTTP image listens on `0.0.0.0:8080` inside the container. The example publishes it only on `127.0.0.1:8787` on the host. The named volume stores `/var/lib/ziptwig/ziptwig.sqlite` and its journal files; reuse the volume when replacing the container. If you use a bind mount instead, make the database directory writable by the image's UID and GID (`65532:65532`, subject to user namespace mapping). For Compose, see [Containers](https://ziptwig.github.io/deploy/containers#docker-compose).

Run the standalone binary as an unprivileged user under a service manager with a fixed working directory. It listens on `127.0.0.1:8787` by default. Without `DATABASE_URL` or a custom SQLite path, it opens or creates `.local/ziptwig.sqlite`. If the working directory can change between releases, set `--sqlite-path` to an absolute path on persistent local storage. Create the parent directory and make it writable so SQLite can create journal files.

ZipTwig applies pending SQLite migrations when it opens the database, including when a CLI command opens it. [Back up the database](https://ziptwig.github.io/deploy/#back-up-and-roll-back) before starting a newer image or binary against it. To use an external database, run the matching migration below first, then inject the runtime role's `DATABASE_URL`. With `docker run`, pass the exported variable by name (`-e DATABASE_URL` before the image). The container must be able to reach the database; its loopback address is separate from the host's.

### Build the Docker image

From the project root, run:

```sh
image=ziptwig:local
docker build -t "$image" .
```

### PostgreSQL migrations

To use PostgreSQL, inject `DATABASE_URL` for a dedicated ZipTwig database. For remote databases, use a trusted CA and a hostname-verifying connection string (`sslmode=verify-full`); do not disable certificate checks. Run the migration from a trusted host with schema privileges **before** starting or upgrading application instances. For Docker, use the same image version as the app and attach the one-off container to the database's private network if needed. The [supplied Compose override](https://ziptwig.github.io/deploy/containers#docker-compose) runs this step for its bundled PostgreSQL service.

**Docker**

```sh
docker run --rm -e DATABASE_URL "$image" migrate:pg
```

**Standalone**

```sh
./ziptwig migrate:pg
```

The migration runs in a transaction. You can run it again without resetting data. It initializes or upgrades the ZipTwig schema; it does not transfer records from another database. Keep schema privileges with the migration role where possible and give the runtime role only the access it needs. `PG_POOL_SIZE` defaults to 8 per Docker or standalone server process and 2 per hosted server process. Budget for the maximum number of instances, leaving room for migrations and other clients.

A PostgreSQL major-version upgrade is a separate operation. For the bundled Compose setup, see [Upgrade from PostgreSQL 18](https://ziptwig.github.io/deploy/containers#upgrade-from-postgresql-18).

### SQL Server migrations

For Docker or standalone, provision a dedicated Microsoft SQL Server 2022 database with compatibility level 160\. Use SQL authentication and `dbo` as the users’ default schema. Inject `DATABASE_URL` from your secret manager or through a protected environment file. Do not pass its value on the command line. The URL has this format:

```text
mssql://USER:PASSWORD@db.example.org:1433/ziptwig
```

Percent-encode special characters in each credential. Port 1433 is the default. Connections use TLS and check the server certificate. Use a trusted certificate for the database hostname. Only a disposable server at `127.0.0.1` or `[::1]` can use `?trustServerCertificate=true` for a self-signed certificate. No other URL options are accepted.

Back up the database and run the migration with schema privileges before starting or upgrading the application. For Docker, run a one-off container with the app's image version and access to the database's private network.

**Docker**

```sh
docker run --rm -e DATABASE_URL "$image" migrate:mssql
```

**Standalone**

```sh
./ziptwig migrate:mssql
```

The command applies pending migrations in a transaction. You can run it again without resetting data. It does not create the database or copy an existing Shlink schema. For normal use, switch to a login with read and write access to the ZipTwig tables and `EXECUTE` permission on `dbo.ziptwig_long_match`. Leave permission to acquire transaction-owned application locks in place.

The server defaults to eight connections per process. To set a different maximum, put a flag such as `--mssql-pool-size=4` after the image reference or standalone executable when starting the server. Budget for each replica, concurrent CLI commands and migrations.

### MySQL and MariaDB migrations

For Docker or standalone, provision a dedicated database on MySQL 8.4 or MariaDB 11.8 with InnoDB. Inject `DATABASE_URL` from your secret manager or through a protected environment file. Do not pass its value on the command line. Use `mysql://USER:PASSWORD@db.example.org:3306/ziptwig?sslmode=verify-full` or the same URL with `mariadb://`. Percent-encode credentials, use a trusted CA and keep certificate verification enabled. For a trusted local MySQL test without TLS, `allowPublicKeyRetrieval=true` permits authentication on `127.0.0.1` or `[::1]` only. Do not use it over a network.

Before starting the server or upgrading, pause writers and take a consistent snapshot that includes triggers. Run the following command with a migration account that can create tables, indexes, foreign keys and triggers and read and write the schema. For Docker, run a one-off container with the app's image version and access to the database's private network.

**Docker**

```sh
docker run --rm -e DATABASE_URL "$image" migrate:mysql
```

**Standalone**

```sh
./ziptwig migrate:mysql
```

MySQL with binary logging may require a database administrator to install triggers. Keep the trigger definer account and its privileges in place. Do not give the running server administrative privileges. Use a separate account with `SELECT`, `INSERT`, `UPDATE` and `DELETE` on the ZipTwig database for the server and ordinary CLI commands.

The server defaults to eight connections per process. To set a different maximum, put a flag such as `--mysql-pool-size=4` after the image reference or standalone executable when starting the server. Budget for each replica, concurrent CLI commands and migrations.

Unlike PostgreSQL, these engines commit schema changes as they run. If installation stops, correct the error and rerun the same migration before serving traffic. To roll back, restore the snapshot and trigger definers to a separate database and use the matching application version. Verify `/rest/health` and a tracked redirect before switching traffic. The migration does not copy data or upgrade the database engine.

## Configure ingress and check readiness

Terminate HTTPS at the ingress and keep the origin listener private. Allowlist the short-link hostnames you serve and preserve the original host, path, and query string. `DEFAULT_ORIGIN` must not contain a path; use `BASE_PATH=/go` to mount the entire app at `/go` and forward that prefix unchanged. Route each additional short domain to the same deployment: setting a domain through the API does not provision DNS or TLS.

Do not cache tracked redirects at the ingress: a cached response skips ZipTwig's rules, visit limits, and counting. Strip untrusted `CF-Connecting-IP` headers. For Docker or standalone, enable `TRUST_CF_CONNECTING_IP=true` (or `--trust-cf-connecting-ip=true`) only if a trusted ingress overwrites the header and clients cannot bypass the ingress. See [Security](https://ziptwig.github.io/guide/security) for credentials and proxy trust.

Request `/rest/health` (or `/go/rest/health` with the mount). Expect HTTP `200` and `"status":"pass"`. A `503` means ZipTwig could not verify the default domain in the database. Health can also pass against a newly initialized SQLite database, so verify that the server opened the intended database. The image's built-in check uses the container's loopback listener. Run `health` to repeat that check with the configured `PORT` and `BASE_PATH`:

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig health
```

**Standalone**

```sh
./ziptwig health
```

Keep `PORT` and `BASE_PATH` in the container environment so the server and the separate health-check process see the same settings. For standalone, run the check with the same port and mount as the server. If it only binds to a non-loopback address, request the health URL at that address instead. In staging, follow the [getting-started flow](https://ziptwig.github.io/guide/getting-started) to create a disposable link, check its redirect without following it, and confirm the visit is recorded.

## Move existing links

Schema migrations change the tables, not where your data lives. Changing `DATABASE_URL`, the effective SQLite path, a Compose override, or a D1 binding selects different storage without copying anything. Never attach ZipTwig directly to a Shlink database.

For a same-backend move, restore a consistent database backup to separate storage. For a Shlink move, follow [Migrate from Shlink](https://ziptwig.github.io/guide/migration) to choose which data to copy into the new ZipTwig database. Without the CLI, you can recreate links through the [HTTP API](https://ziptwig.github.io/api/) with explicit slugs, domains, tags, and rules; link creation does not import historical visits or counters. Check author scopes, URL paths, and visit limits before switching traffic.

## Back up and roll back

1. Record the current image or binary version, database target, runtime settings, and ingress routes. Store secret references separately from that record. Before changing the schema, make a dated backup and protect it as sensitive data.
2. For SQLite, use the [online backup API](https://www.sqlite.org/backup.html), or close every database connection and copy the database together with any remaining `-wal` file. Do not copy only a running database's main file. For PostgreSQL, take a provider snapshot or use [pg\_dump](https://www.postgresql.org/docs/19/app-pgdump.html); keep cluster roles and grants in the recovery plan. For SQL Server, take a full database backup and retain the logins and grants needed to restore access. For MySQL or MariaDB, take a consistent snapshot that includes triggers and preserve the trigger definers. For D1, see [cloud recovery](https://ziptwig.github.io/deploy/cloud#d1-backup-and-rollback).
3. Restore into separate storage before cutover. Check health, representative links and rules, and report totals with restricted access. For a database move, quiesce writes before the final transfer: tracked redirects write too, so pausing only management API writes is not enough. Keep the source database intact and switch traffic only after validation.
4. If the schema is still compatible, roll back the application artifact and routing without reverting data. If it is not, restore the pre-change backup into separate storage and point the old application at that copy. Retain the post-change database and account for writes made after the backup before reopening traffic. Rolling back code does not rewind the database.

[Source](https://ziptwig.github.io/deploy/)
