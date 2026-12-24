# CLI reference

The [Docker image and standalone binary](https://ziptwig.github.io/guide/getting-started) include the same CLI. With no arguments, ZipTwig **starts the HTTP server**. Use `list` to discover commands and `help` to inspect one of them:

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig list
docker exec ziptwig /usr/local/bin/ziptwig help short-url:create
docker exec ziptwig /usr/local/bin/ziptwig list --short --format=json
```

**Standalone**

```sh
./ziptwig list
./ziptwig help short-url:create
./ziptwig list --short --format=json
```

The Docker examples use the running `ziptwig` container from [Getting started](https://ziptwig.github.io/guide/getting-started#docker). Substitute your container name if it differs. Use `docker exec -it` for prompts, but omit `-it` when piping or redirecting output. The image has no shell or Bun CLI, so invoke `/usr/local/bin/ziptwig` directly. For standalone examples, substitute the path to your [verified binary](https://ziptwig.github.io/guide/getting-started#standalone-binary) for `./ziptwig`.

For `docker run` examples, set `image` to the [image you built or pulled](https://ziptwig.github.io/guide/getting-started#docker), for example `image=ziptwig:local`.

The reference uses the pinned [Shlink 5.2.1](https://github.com/getshlink/shlink/releases/tag/v5.2.1) command catalog. Check the installed executable’s `help` for the syntax supported by your build. `list` shows visible commands; `list short-url` shows one group. In JSON, both `list --format=json` and `list --short --format=json` include hidden commands. The full form includes usage, help, arguments and options. The short form gives each command’s name, description and `hidden` flag, with an empty `usage` array and no argument or option definitions. Neither includes the [native operations](https://ziptwig.github.io/cli/#native-executable-operations).

Full catalog output has been truncated when piped from Docker. For scripts, use `list --short --format=json` for discovery, then `help COMMAND --format=json` for details. Check that the output parses as JSON before using it.

## Use an AI agent

See [Use an AI agent](https://ziptwig.github.io/guide/agents) to choose between scoped HTTP access and direct database access, download the [Shlink command catalog](https://ziptwig.github.io/cli.json) or install a skill from a checkout.

## Native runtime flags

Put settings **before** the command. Keep command options after it. Use `--name value` or `--name=value`, with explicit `true` or `false` for switches. Omit the command to start the server.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig --runtime-help
docker exec ziptwig /usr/local/bin/ziptwig \
  --default-origin https://go.example.test short-url:list --show-tags
```

**Standalone**

```sh
./ziptwig --runtime-help
./ziptwig --default-origin https://go.example.test short-url:list --show-tags
```

Flags take precedence over environment variables, then the [private installer file](https://ziptwig.github.io/cli/#interactive-setup), then built-in defaults. An explicit `--sqlite-path` selects SQLite even when a network database is configured. Keep passwords, API keys and credential-bearing URLs out of arguments: other processes can see them. The Shlink command catalog does not list these native flags. For a permanent setting, update the server configuration and restart or recreate the server; a CLI invocation only changes its own process.

## Choose the database first

The CLI opens **ZipTwig's own database directly**. It does not connect through the HTTP API, and it does not use HTTP key scopes. Give shell and database access only to trusted operators. Never point it at a Shlink database; use the [migration guide](https://ziptwig.github.io/guide/migration) instead.

- **SQLite:** `docker exec` uses the image’s `/var/lib/ziptwig/ziptwig.sqlite` by default, on the mounted data volume. For standalone, run in the same working directory as the server or pass the same absolute `--sqlite-path`. Without an explicit path or `DATABASE_URL`, the standalone CLI opens or creates `.local/ziptwig.sqlite` in the current directory.
- **PostgreSQL, SQL Server, MySQL or MariaDB:** Apply the [schema migrations](https://ziptwig.github.io/deploy/#postgresql-migrations) first. Use the same database as the server. `docker exec` inherits the environment configured when the container was created, not variables exported later on the host. For standalone or a separate migration container, inject `DATABASE_URL` with a secret manager or protected environment file, never as an argument. For Lambda or Vercel deployments, run the CLI from a trusted host or container that can reach the PostgreSQL database.
- **Docker Compose:** Run `docker compose exec app /usr/local/bin/ziptwig list` with the same project name and Compose files used to start the stack. For scripts and file exports, use `docker compose exec -T` to disable the default terminal.
- **Cloudflare Workers and D1:** Neither the Docker CLI nor the standalone CLI can open a D1 binding. Use the [HTTP API](https://ziptwig.github.io/api/) for supported remote operations and the [D1 tooling](https://ziptwig.github.io/deploy/cloud#cloudflare-workers-and-d1) for schema changes. The HTTP API does not expose every management command.

Match the server’s `DEFAULT_ORIGIN` and `BASE_PATH` so displayed URLs and default-domain handling agree. If you run a one-off Docker container with no server running, reuse the deployed image, database settings and SQLite volume or network connection; otherwise it may open an empty database. See [one-off container commands](https://ziptwig.github.io/deploy/containers#run-cli-commands) and the [configuration reference](https://ziptwig.github.io/deploy/configuration). ZipTwig does not read `.env` automatically.

## Commands by task

| Task                                                                                                            | Reference                                                           |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Discover commands, format help or configure shell completion                                                    | [Console and global options](https://ziptwig.github.io/cli/console) |
| Generate, list, rename, disable or delete database-managed credentials                                          | [API keys](https://ziptwig.github.io/cli/api-key)                   |
| Create, list, edit, resolve, import or delete links; manage redirect rules; report on or delete a link’s visits | [Short URLs](https://ziptwig.github.io/cli/short-url)               |
| List domains, set fallback redirects or report on a domain’s visits                                             | [Domains](https://ziptwig.github.io/cli/domain)                     |
| List, rename or delete tags; report on visits by tag                                                            | [Tags](https://ziptwig.github.io/cli/tag)                           |
| Report on orphan and non-orphan visits, delete orphan visits, download GeoLite2 or geolocate stored visits      | [Visits](https://ziptwig.github.io/cli/visit)                       |
| Send historical visits to Matomo                                                                                | [Integrations](https://ziptwig.github.io/cli/integration)           |
| Initialize or migrate the database schema                                                                       | [Database maintenance](https://ziptwig.github.io/cli/db)            |
| Inspect supported Shlink environment variables locally; output may contain secrets                              | [Environment inspection](https://ziptwig.github.io/cli/env-var)     |

For scripts, use complete command names and `--no-interaction` (`-n`) where supported. This flag can skip confirmation for **destructive commands**; it is not a dry run. Prefer JSON for command discovery and CSV for visit reports rather than parsing tables. Imports, the redirect-rule editor and domain fallback settings need interactive input.

Use `api-key:generate` for a new database-managed key rather than passing a credential to `api-key:initial`. Keep generated keys and `env-var:read` output out of logs.

### Create a link and edit its redirect rules

This example creates the `article` short code in the default domain. If that code already exists, choose another code and use it in the following command.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig \
  short-url:create https://example.org/article --custom-slug article --tag docs
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:manage-rules article
```

**Standalone**

```sh
./ziptwig short-url:create https://example.org/article --custom-slug article --tag docs
./ziptwig short-url:manage-rules article
```

### Read and write files

Docker commands read file paths **inside the container**. ZipTwig runs there as UID/GID `65532:65532`; make inputs readable and their directories traversable by that user. For working files the command must write, use a writable mount. Keep imports, configuration, backups and visit reports private.

For a CSV import into a separate SQLite database, put `links.csv` in an `imports` directory. Docker mounts the directory read-only; use a fresh volume named `ziptwig-import-data`. For standalone, use a new `import-target.sqlite` file. At the prompt, enter `/imports/links.csv` for Docker or the absolute host path to `imports/links.csv` for standalone. See the [CSV format and other import sources](https://ziptwig.github.io/cli/short-url#command-short-url-import) before importing.

**Docker**

```sh
docker run --rm -it \
  --mount "type=bind,source=$PWD/imports,target=/imports,readonly" \
  -v ziptwig-import-data:/var/lib/ziptwig \
  "$image" short-url:import csv
```

**Standalone**

```sh
./ziptwig --sqlite-path "$PWD/import-target.sqlite" short-url:import csv
```

To export the `article` visits from your server’s database, run this in a private host directory with `article-visits.csv` unused. The host shell writes the redirected output, so Docker does not need an output mount or a terminal.

**Docker**

```sh
(umask 077; docker exec ziptwig /usr/local/bin/ziptwig \
  short-url:visits article --format=csv > article-visits.csv)
```

**Standalone**

```sh
(umask 077; ./ziptwig short-url:visits article --format=csv > article-visits.csv)
```

### Enable shell completion

Generate and load the script in your **host shell**. For Docker, define a host function named `ziptwig` that forwards calls to the running container without a terminal, so the script can fetch completion suggestions. For standalone, put the executable on your `PATH` as `ziptwig`.

The Bash script requires `bash-completion` to be installed and loaded. Run:

**Docker**

```sh
ziptwig() { docker exec ziptwig /usr/local/bin/ziptwig "$@"; }
ziptwig completion bash > "$HOME/.ziptwig-completion.bash" &&
  source "$HOME/.ziptwig-completion.bash"
```

**Standalone**

```sh
ziptwig completion bash > "$HOME/.ziptwig-completion.bash" &&
  source "$HOME/.ziptwig-completion.bash"
```

Type `ziptwig short-url:` and press Tab. The Docker function is for completion and non-interactive commands; use explicit `docker exec -it` for prompts. For Zsh, use the same function if needed, generate `completion zsh` and source the result after `compinit`.

Fish needs a `ziptwig` executable on the host’s `PATH`, not a shell function. For Docker, create an executable `ziptwig` script with `#!/bin/sh` followed by `exec docker exec ziptwig /usr/local/bin/ziptwig "$@"` on its own line. Generate `completion fish` and source the result in Fish. Pass the shell name explicitly, especially in Docker. The scripts call the hidden `_complete` command; you don’t need to invoke it yourself.

## Native executable operations

These operations are not part of the Shlink command catalog and do not appear in `list`. Run them through the same executable in Docker or standalone.

| Operation       | Behavior                                                                                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No command      | [Start the HTTP server](https://ziptwig.github.io/guide/getting-started#start-a-local-server). Don’t run this via `docker exec` in an already running server container.    |
| `health`        | Check the local listener at `127.0.0.1` using `PORT` and `BASE_PATH`. Exits successfully only for a successful health response. Run it in the server container for Docker. |
| `migrate:pg`    | [Apply schema migrations](https://ziptwig.github.io/deploy/#postgresql-migrations) to the PostgreSQL database selected by `DATABASE_URL`.                                  |
| `migrate:mssql` | [Apply schema migrations](https://ziptwig.github.io/deploy/#sql-server-migrations) to the SQL Server database selected by `DATABASE_URL`.                                  |
| `migrate:mysql` | [Apply schema migrations](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations) to the MySQL or MariaDB database selected by `DATABASE_URL`.                     |
| `installer`     | Show the native installation and configuration subcommands.                                                                                                                |

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig health
docker exec ziptwig /usr/local/bin/ziptwig installer
```

**Standalone**

```sh
./ziptwig health
./ziptwig installer
```

Migrations update the schema; they don’t copy records or provision the database server. Use a migration role, not the running app’s credentials. For example, prepare PostgreSQL before starting or upgrading the server:

**Docker**

```sh
docker run --rm --env-file "$HOME/.config/ziptwig/migration.env" \
  "$image" migrate:pg
```

**Standalone**

```sh
./ziptwig migrate:pg
```

Use the image version you intend to deploy and a network that can reach the database. Put `DATABASE_URL` in the private Docker environment file or inject it into the standalone process environment. Substitute `migrate:mssql` or `migrate:mysql` and the matching database configuration for those engines. The bundled PostgreSQL Compose stack runs its own [migration service](https://ziptwig.github.io/deploy/containers#docker-compose).

### Interactive setup

The installer supports SQLite and PostgreSQL only. Use `migrate:mssql` for SQL Server or `migrate:mysql` for MySQL and MariaDB.

For a fresh SQLite setup, use a new Docker volume named `ziptwig-wizard-data` and an unused container name and host port, or a new private host directory for standalone. The wizard asks for the public origin, database, visit tracking preference and time zone. For these local examples, use `http://127.0.0.1:8787` as the origin and choose `sqlite`. At the SQLite file prompt, use `/var/lib/ziptwig/ziptwig.sqlite` for Docker (the image’s default) or `$HOME/.ziptwig/ziptwig.sqlite` with `$HOME` expanded to your actual home path for standalone.

**Docker**

```sh
docker run --rm -it -v ziptwig-wizard-data:/var/lib/ziptwig "$image" \
  --config /var/lib/ziptwig/config.json installer install
```

**Standalone**

```sh
mkdir -m 700 "$HOME/.ziptwig"
./ziptwig --config "$HOME/.ziptwig/config.json" installer install
```

After you confirm, the installer initializes the schema and writes a private JSON file (mode `0600`) containing a generated administrator `API_KEY`. If you choose PostgreSQL instead, provision an empty database and securely supply `DATABASE_URL` to the process before running the wizard (for Docker, use a private `--env-file`); the file then also contains the connection string. Never paste secrets into command arguments. Protect the file, its volume and any backups.

Once the wizard reports that it saved the configuration, start the server with the same file and, in Docker, the same volume:

**Docker**

```sh
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -v ziptwig-wizard-data:/var/lib/ziptwig \
  -e ZIPTWIG_CONFIG=/var/lib/ziptwig/config.json "$image"
```

**Standalone**

```sh
./ziptwig --config "$HOME/.ziptwig/config.json"
```

ZipTwig does not search for the file. Set `ZIPTWIG_CONFIG` as in the Docker example or pass `--config` to the server and each CLI invocation. Environment variables override saved settings, including `DATABASE_URL` over a saved SQLite path. Clear any old environment overrides before starting the new setup.

- `installer update` imports a previous private ZipTwig JSON file, not a PHP configuration. It preserves the key and database location in that file and does not copy data. For Docker, supply a path inside the container.
- `installer set-option` lists editable names. To change a secret, supply the variable privately in the installer process environment and select its name; don’t type the value at a prompt. Restart the server after saving. Remove or update any environment override for that setting.
- `installer init` initializes or migrates storage from environment variables or the selected file without a terminal. Add `--skip-download-geolite` to omit the configured download. Add `--initial-api-key` only when you want a **new** database-managed administrator key printed once. Keep that output out of logs.

For example, to open the option editor for the SQLite setup above:

**Docker**

```sh
docker exec -it ziptwig /usr/local/bin/ziptwig installer set-option
```

**Standalone**

```sh
./ziptwig --config "$HOME/.ziptwig/config.json" installer set-option
```

**Command catalog license**

```text
The MIT License (MIT)

Copyright (c) 2016-2026 Alejandro Celaya

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

[Source](https://ziptwig.github.io/cli/)
