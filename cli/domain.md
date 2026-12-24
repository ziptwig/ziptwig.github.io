# Domains

Inspect short domains, configure fallback destinations and report on visits. Manage DNS, TLS and ingress independently.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `domain:list`

List all domains that have been ever used for some short URL

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig domain:list [-r|--show-redirects]
```

**Standalone**

```text
./ziptwig domain:list [-r|--show-redirects]
```

| Option                   | Description                                     | Default | Repeatable |
| ------------------------ | ----------------------------------------------- | ------- | ---------- |
| `-r`, `--show-redirects` | Show the “not found” redirects for each domain. | `false` | No         |

## `domain:redirects`

Set specific "not found" redirects for individual domains.

**Docker**

```text
docker exec -it ziptwig /usr/local/bin/ziptwig domain:redirects <domain>
```

**Standalone**

```text
./ziptwig domain:redirects <domain>
```

This is an interactive editor. For automation, use the [domain redirect API](https://ziptwig.github.io/api/domains#operation-setDomainRedirects). Supply the actual hostname and any non-default port, not `DEFAULT` or a URL.

| Argument | Description                                                          | Required in usage | Default |
| -------- | -------------------------------------------------------------------- | ----------------- | ------- |
| `domain` | The domain authority to which you want to set the specific redirects | Yes               | None    |

## `domain:visits`

Returns the list of visits for provided domain

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig domain:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [--] <domain>
```

**Standalone**

```text
./ziptwig domain:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [--] <domain>
```

| Argument | Description                            | Required in usage | Default |
| -------- | -------------------------------------- | ----------------- | ------- |
| `domain` | The domain which visits we want to get | Yes               | None    |

| Option               | Description                                                                            | Default  | Repeatable |
| -------------------- | -------------------------------------------------------------------------------------- | -------- | ---------- |
| `-s`, `--start-date` | Only return visits older than this date                                                | None     | No         |
| `-e`, `--end-date`   | Only return visits newer than this date                                                | None     | No         |
| `-f`, `--format`     | Output format ("full", "paginated" or "csv") \[possible values: full, paginated, csv\] | `"full"` | No         |

[Source](https://ziptwig.github.io/cli/domain)
