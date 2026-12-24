# Visits

Work with stored visit history. The `visit:orphan` and `visit:non-orphan` reports accept `--format=csv`, `paginated` (tables of up to 1,000 rows), or `full` (one table; the default). Prefer CSV or a paginated report for large datasets.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `visit:download-db`

Checks if the GeoLite2 db file is too old or it does not exist, and tries to download an up-to-date copy if so

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig visit:download-db
```

**Standalone**

```text
./ziptwig visit:download-db
```

Downloads or refreshes the local GeoLite2 City database. See [the GeoLite settings](https://ziptwig.github.io/deploy/configuration#maintenance-commands). This command does not change visit records.

## `visit:locate`

Resolves visits origin locations. It implicitly downloads/updates the GeoLite2 db file if needed

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig visit:locate [-r|--retry] [-a|--all]
```

**Standalone**

```text
./ziptwig visit:locate [-r|--retry] [-a|--all]
```

Updates stored locations. `--retry` includes visits whose previous lookup yielded no location; add `--all` to also recalculate existing locations. Output may include stored IP addresses.

| Option          | Description                                                              | Default | Repeatable |
| --------------- | ------------------------------------------------------------------------ | ------- | ---------- |
| `-r`, `--retry` | Retry visits for which the previous location lookup found no match.      | `false` | No         |
| `-a`, `--all`   | With --retry, look up all visits, including those with a known location. | `false` | No         |

## `visit:non-orphan`

Returns the list of non-orphan visits

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig visit:non-orphan [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN]
```

**Standalone**

```text
./ziptwig visit:non-orphan [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN]
```

| Option               | Description                                                                                     | Default  | Repeatable |
| -------------------- | ----------------------------------------------------------------------------------------------- | -------- | ---------- |
| `-s`, `--start-date` | Only return visits older than this date                                                         | None     | No         |
| `-e`, `--end-date`   | Only return visits newer than this date                                                         | None     | No         |
| `-f`, `--format`     | Output format ("full", "paginated" or "csv") \[possible values: full, paginated, csv\]          | `"full"` | No         |
| `-d`, `--domain`     | Return visits that belong to this domain only. Use DEFAULT keyword for visits in default domain | None     | No         |

## `visit:orphan`

Returns the list of orphan visits

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig visit:orphan [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [-t|--type TYPE]
```

**Standalone**

```text
./ziptwig visit:orphan [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [-t|--type TYPE]
```

| Option               | Description                                                                                         | Default  | Repeatable |
| -------------------- | --------------------------------------------------------------------------------------------------- | -------- | ---------- |
| `-s`, `--start-date` | Only return visits older than this date                                                             | None     | No         |
| `-e`, `--end-date`   | Only return visits newer than this date                                                             | None     | No         |
| `-f`, `--format`     | Output format ("full", "paginated" or "csv") \[possible values: full, paginated, csv\]              | `"full"` | No         |
| `-d`, `--domain`     | Return visits that belong to this domain only. Use DEFAULT keyword for visits in default domain     | None     | No         |
| `-t`, `--type`       | Return visits only with this type \[possible values: invalid\_short\_url, base\_url, regular\_404\] | None     | No         |

## `visit:orphan-delete`

Deletes all orphan visits

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig visit:orphan-delete
```

**Standalone**

```text
./ziptwig visit:orphan-delete
```

Permanently deletes all orphan visit records for the selected database.

[Source](https://ziptwig.github.io/cli/visit)
