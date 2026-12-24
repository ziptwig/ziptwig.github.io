# API keys

Manage credentials stored in SQLite, PostgreSQL, SQL Server, MySQL or MariaDB. These commands do not change environment keys. See [key roles and rotation](https://ziptwig.github.io/guide/security#use-scoped-api-keys).

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `api-key:delete`

Deletes an API key by name

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:delete [<name>]
```

**Standalone**

```text
./ziptwig api-key:delete [<name>]
```

Deletion revokes the key but does not delete its links. Reusing the deleted name does not give a new key access to its links.

| Argument | Description            | Required in usage | Default |
| -------- | ---------------------- | ----------------- | ------- |
| `name`   | The API key to delete. | No                | None    |

## `api-key:disable`

Disables an API key by name

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:disable [<name>]
```

**Standalone**

```text
./ziptwig api-key:disable [<name>]
```

Supply the managed key name, not the credential itself. An interactive run can prompt for the name.

| Argument | Description                         | Required in usage | Default |
| -------- | ----------------------------------- | ----------------- | ------- |
| `name`   | The name of the API key to disable. | No                | None    |

## `api-key:generate`

Generate a new valid API key

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:generate [-m|--name NAME] [-e|--expiration-date EXPIRATION-DATE] [-a|--author-only] [-d|--domain-only DOMAIN-ONLY] [-o|--no-orphan-visits]
```

**Standalone**

```text
./ziptwig api-key:generate [-m|--name NAME] [-e|--expiration-date EXPIRATION-DATE] [-a|--author-only] [-d|--domain-only DOMAIN-ONLY] [-o|--no-orphan-visits]
```

Copy the secret from the command output into a secret manager; listing keys does not reveal the secret. Specify `--name` to identify the key later. `--domain-only` accepts a non-default domain. Use ISO 8601 dates with an explicit offset.

| Option                     | Description                                                               | Default | Repeatable |
| -------------------------- | ------------------------------------------------------------------------- | ------- | ---------- |
| `-m`, `--name`             | Unique name for this API key.                                             | None    | No         |
| `-e`, `--expiration-date`  | The date in which the API key should expire. Use any valid PHP format     | None    | No         |
| `-a`, `--author-only`      | Adds the "AUTHORED\_SHORT\_URLS" role to the new API key                  | `false` | No         |
| `-d`, `--domain-only`      | Adds the "DOMAIN\_SPECIFIC" role to the new API key, with provided domain | None    | No         |
| `-o`, `--no-orphan-visits` | Adds the "NO\_ORPHAN\_VISITS" role to the new API key                     | `false` | No         |

## `api-key:initial`

Tries to create initial API key

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:initial <api-key>
```

**Standalone**

```text
./ziptwig api-key:initial <api-key>
```

Creates the first managed key if no managed key exists. Prefer `api-key:generate` for interactive setup: passing a secret as a positional argument can expose it in shell history or the process list.

| Argument  | Description               | Required in usage | Default |
| --------- | ------------------------- | ----------------- | ------- |
| `api-key` | The initial API to create | Yes               | None    |

## `api-key:list`

Lists all the available API keys.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:list [-e|--enabled-only]
```

**Standalone**

```text
./ziptwig api-key:list [-e|--enabled-only]
```

| Option                 | Description                                        | Default | Repeatable |
| ---------------------- | -------------------------------------------------- | ------- | ---------- |
| `-e`, `--enabled-only` | Tells if only enabled API keys should be returned. | `false` | No         |

## `api-key:rename`

Renames an API key by name

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig api-key:rename <old-name> <new-name>
```

**Standalone**

```text
./ziptwig api-key:rename <old-name> <new-name>
```

Renaming changes the display name but preserves the secret and ownership of existing links.

| Argument   | Description                           | Required in usage | Default |
| ---------- | ------------------------------------- | ----------------- | ------- |
| `old-name` | Current name of the API key to rename | Yes               | None    |
| `new-name` | New name to set to the API key        | Yes               | None    |

[Source](https://ziptwig.github.io/cli/api-key)
