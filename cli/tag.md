# Tags

Manage tags across the database or include tags when creating and editing an individual link.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `tag:delete`

Deletes one or more tags.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig tag:delete [-t|--name NAME]
```

**Standalone**

```text
./ziptwig tag:delete [-t|--name NAME]
```

| Option         | Description                    | Default | Repeatable |
| -------------- | ------------------------------ | ------- | ---------- |
| `-t`, `--name` | The name of the tags to delete | `[]`    | Yes        |

## `tag:list`

Lists existing tags.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig tag:list
```

**Standalone**

```text
./ziptwig tag:list
```

## `tag:rename`

Renames one existing tag.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig tag:rename <old-name> <new-name>
```

**Standalone**

```text
./ziptwig tag:rename <old-name> <new-name>
```

| Argument   | Description              | Required in usage | Default |
| ---------- | ------------------------ | ----------------- | ------- |
| `old-name` | Current name of the tag. | Yes               | None    |
| `new-name` | New name of the tag.     | Yes               | None    |

## `tag:visits`

Returns the list of visits for provided tag

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig tag:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [--] <tag>
```

**Standalone**

```text
./ziptwig tag:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [--] <tag>
```

| Argument | Description                         | Required in usage | Default |
| -------- | ----------------------------------- | ----------------- | ------- |
| `tag`    | The tag which visits we want to get | Yes               | None    |

| Option               | Description                                                                                     | Default  | Repeatable |
| -------------------- | ----------------------------------------------------------------------------------------------- | -------- | ---------- |
| `-s`, `--start-date` | Only return visits older than this date                                                         | None     | No         |
| `-e`, `--end-date`   | Only return visits newer than this date                                                         | None     | No         |
| `-f`, `--format`     | Output format ("full", "paginated" or "csv") \[possible values: full, paginated, csv\]          | `"full"` | No         |
| `-d`, `--domain`     | Return visits that belong to this domain only. Use DEFAULT keyword for visits in default domain | None     | No         |

[Source](https://ziptwig.github.io/cli/tag)
