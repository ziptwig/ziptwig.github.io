# Short URLs

Manage short links in the selected database. When addressing an individual link, omit `--domain` for the default domain or supply its custom hostname and any non-default port.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `short-url:create`

Generates a short URL for provided long URL and returns it

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:create [-t|--tag TAG] [-s|--valid-since VALID-SINCE] [-u|--valid-until VALID-UNTIL] [-m|--max-visits MAX-VISITS] [--title TITLE] [-r|--crawlable|--no-crawlable] [-w|--no-forward-query|--no-no-forward-query] [-d|--domain DOMAIN] [-c|--custom-slug CUSTOM-SLUG] [-l|--short-code-length SHORT-CODE-LENGTH] [-p|--path-prefix PATH-PREFIX] [-f|--find-if-exists] [--] <long-url>
```

**Standalone**

```text
./ziptwig short-url:create [-t|--tag TAG] [-s|--valid-since VALID-SINCE] [-u|--valid-until VALID-UNTIL] [-m|--max-visits MAX-VISITS] [--title TITLE] [-r|--crawlable|--no-crawlable] [-w|--no-forward-query|--no-no-forward-query] [-d|--domain DOMAIN] [-c|--custom-slug CUSTOM-SLUG] [-l|--short-code-length SHORT-CODE-LENGTH] [-p|--path-prefix PATH-PREFIX] [-f|--find-if-exists] [--] <long-url>
```

Use `--find-if-exists` only if you are willing to reuse an existing link without changing it. The catalog’s `--no-forward-query` and `--no-no-forward-query` flags do not set query forwarding. Use the [create API](https://ziptwig.github.io/api/links#operation-createShortUrl) to set `forwardQuery`.

| Argument   | Description         | Required in usage | Default |
| ---------- | ------------------- | ----------------- | ------- |
| `long-url` | The long URL to set | Yes               | None    |

| Option                      | Description                                                                                | Default | Repeatable |
| --------------------------- | ------------------------------------------------------------------------------------------ | ------- | ---------- |
| `-t`, `--tag`               | Tags to apply to the short URL                                                             | `[]`    | Yes        |
| `-s`, `--valid-since`       | Start of the validity period. Earlier requests return not found.                           | None    | No         |
| `-u`, `--valid-until`       | End of the validity period. Later requests return not found.                               | None    | No         |
| `-m`, `--max-visits`        | Maximum number of visits for this link.                                                    | None    | No         |
| `--title`                   | A descriptive title for the short URL                                                      | None    | No         |
| `-r`, `--crawlable`         | Include this short URL in robots.txt as an Allow entry.                                    | None    | No         |
| `--no-crawlable`            | Negate the "--crawlable" option                                                            | None    | No         |
| `-w`, `--no-forward-query`  | Disables the forwarding of the query string to the long URL, when the short URL is visited | None    | No         |
| `--no-no-forward-query`     | Negate the "--no-forward-query" option                                                     | None    | No         |
| `-d`, `--domain`            | Domain for this short URL.                                                                 | None    | No         |
| `-c`, `--custom-slug`       | Use this slug instead of a generated short code.                                           | None    | No         |
| `-l`, `--short-code-length` | Length of the generated short code. Ignored with --custom-slug.                            | None    | No         |
| `-p`, `--path-prefix`       | Prefix to prepend before the generated short code or provided custom slug                  | None    | No         |
| `-f`, `--find-if-exists`    | Return a matching link if one exists instead of creating a new one.                        | `false` | No         |

## `short-url:delete`

Deletes a short URL

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:delete [-d|--domain DOMAIN] [-i|--ignore-threshold] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:delete [-d|--domain DOMAIN] [-i|--ignore-threshold] [--] <short-code>
```

Deletion removes the link and its history. At or above the configured visit threshold, the CLI requires interactive confirmation. A non-interactive run leaves a protected link in place unless you pass `--ignore-threshold`.

| Argument     | Description                                    | Required in usage | Default |
| ------------ | ---------------------------------------------- | ----------------- | ------- |
| `short-code` | The short code for the short URL to be deleted | Yes               | None    |

| Option                     | Description                                                                                                        | Default | Repeatable |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------- | ---------- |
| `-d`, `--domain`           | The domain if the short code does not belong to the default one                                                    | None    | No         |
| `-i`, `--ignore-threshold` | Ignores the safety visits threshold check, which could make short URLs with many visits to be accidentally deleted | `false` | No         |

## `short-url:delete-expired`

Deletes all short URLs that are considered expired, because they have a validUntil date in the past

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:delete-expired [--evaluate-max-visits] [-f|--force] [--dry-run]
```

**Standalone**

```text
./ziptwig short-url:delete-expired [--evaluate-max-visits] [-f|--force] [--dry-run]
```

`--dry-run` counts matches across all domains without deleting anything. `--evaluate-max-visits` also selects links that have reached their visit limit. This bulk command does not use the single-link deletion threshold. `--force` and `--no-interaction` skip the confirmation, not the deletion.

| Option                  | Description                                                                            | Default | Repeatable |
| ----------------------- | -------------------------------------------------------------------------------------- | ------- | ---------- |
| `--evaluate-max-visits` | Also take into consideration short URLs which have reached their max amount of visits. | `false` | No         |
| `-f`, `--force`         | Delete short URLs with no confirmation                                                 | `false` | No         |
| `--dry-run`             | Only check how many short URLs would be affected, without actually deleting them       | `false` | No         |

## `short-url:edit`

Edit an existing short URL

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:edit [-t|--tag TAG] [-s|--valid-since VALID-SINCE] [-u|--valid-until VALID-UNTIL] [-m|--max-visits MAX-VISITS] [--title TITLE] [-r|--crawlable|--no-crawlable] [-w|--no-forward-query|--no-no-forward-query] [-d|--domain DOMAIN] [-l|--long-url LONG-URL] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:edit [-t|--tag TAG] [-s|--valid-since VALID-SINCE] [-u|--valid-until VALID-UNTIL] [-m|--max-visits MAX-VISITS] [--title TITLE] [-r|--crawlable|--no-crawlable] [-w|--no-forward-query|--no-no-forward-query] [-d|--domain DOMAIN] [-l|--long-url LONG-URL] [--] <short-code>
```

Repeat `--tag` to replace the entire tag list. To remove all tags or set `forwardQuery`, use the [edit API](https://ziptwig.github.io/api/links#operation-editShortUrl). For a destination-only edit, put `--auto-resolve-titles=false` before the command to prevent an implicit title lookup from updating the title and clearing omitted limits.

| Argument     | Description            | Required in usage | Default |
| ------------ | ---------------------- | ----------------- | ------- |
| `short-code` | The short code to edit | Yes               | None    |

| Option                     | Description                                                                                | Default | Repeatable |
| -------------------------- | ------------------------------------------------------------------------------------------ | ------- | ---------- |
| `-t`, `--tag`              | Tags to apply to the short URL                                                             | `[]`    | Yes        |
| `-s`, `--valid-since`      | Start of the validity period. Earlier requests return not found.                           | None    | No         |
| `-u`, `--valid-until`      | End of the validity period. Later requests return not found.                               | None    | No         |
| `-m`, `--max-visits`       | Maximum number of visits for this link.                                                    | None    | No         |
| `--title`                  | A descriptive title for the short URL                                                      | None    | No         |
| `-r`, `--crawlable`        | Include this short URL in robots.txt as an Allow entry.                                    | None    | No         |
| `--no-crawlable`           | Negate the "--crawlable" option                                                            | None    | No         |
| `-w`, `--no-forward-query` | Disables the forwarding of the query string to the long URL, when the short URL is visited | None    | No         |
| `--no-no-forward-query`    | Negate the "--no-forward-query" option                                                     | None    | No         |
| `-d`, `--domain`           | The domain to which the short URL is attached                                              | None    | No         |
| `-l`, `--long-url`         | The long URL to set                                                                        | None    | No         |

## `short-url:import`

Allows to import short URLs from third party sources

**Docker**

```text
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:import <source>
```

**Standalone**

```text
./ziptwig short-url:import <source>
```

Supported sources are `bitly`, `yourls`, `csv`, `shlink` and `kutt`. The importer asks for source-specific settings. Use a separate target database: a later error can leave earlier imports in place. Use HTTPS for remote sources; plain HTTP is accepted only on loopback.

For CSV, include a `Long URL` column and identify each link with `Short code` or `Short URL`. `Title`, `Domain` and `Tags` are optional. Separate tags with `|`. Choose comma or semicolon at the prompt. CSV imports do not include visit history.

For YOURLS, install the [Shlink import plugin](https://getshlink.org/documentation/advanced/import-short-urls/#yourls) on the source first. The standard YOURLS API does not expose the actions needed by the importer. The supplied username and password are sent in the query string; protect access logs.

For Shlink, add `shlink --extended` after `short-url:import` for extra prompts about fallback redirects, API keys and link ownership. For keys, enter a SQLite snapshot path or `@/path/to/file` containing a read-only database connection URL. In Docker, the file must be readable inside the container. This ZipTwig-only flag is not part of the pinned catalog below. See [Migrate from Shlink](https://ziptwig.github.io/guide/migration) for both commands and what transfers.

| Argument | Description                                                                                    | Required in usage | Default |
| -------- | ---------------------------------------------------------------------------------------------- | ----------------- | ------- |
| `source` | The source from which you want to import \[possible values: bitly, yourls, csv, shlink, kutt\] | Yes               | None    |

## `short-url:list`

List all short URLs

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:list [-p|--page PAGE] [--all] [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-st|--search-term SEARCH-TERM] [-d|--domain DOMAIN] [-t|--tag TAG] [--tags-all] [-et|--exclude-tag EXCLUDE-TAG] [--exclude-tags-all] [--exclude-max-visits-reached] [--exclude-past-valid-until] [-o|--order-by ORDER-BY] [-kn|--api-key-name API-KEY-NAME] [--show-tags] [--show-domain] [-k|--show-api-key]
```

**Standalone**

```text
./ziptwig short-url:list [-p|--page PAGE] [--all] [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-st|--search-term SEARCH-TERM] [-d|--domain DOMAIN] [-t|--tag TAG] [--tags-all] [-et|--exclude-tag EXCLUDE-TAG] [--exclude-tags-all] [--exclude-max-visits-reached] [--exclude-past-valid-until] [-o|--order-by ORDER-BY] [-kn|--api-key-name API-KEY-NAME] [--show-tags] [--show-domain] [-k|--show-api-key]
```

| Option                         | Description                                                                                                                                       | Default | Repeatable |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- |
| `-p`, `--page`                 | The first page to list (10 items per page unless "--all" is provided).                                                                            | `1`     | No         |
| `--all`                        | Disables pagination and just displays all existing URLs. Caution! If the amount of short URLs is big,this may end up failing due to memory usage. | `false` | No         |
| `-s`, `--start-date`           | Only return short URLs older than this date                                                                                                       | None    | No         |
| `-e`, `--end-date`             | Only return short URLs newer than this date                                                                                                       | None    | No         |
| `-st`, `--search-term`         | A query used to filter results by searching for it on the longUrl and shortCode fields                                                            | None    | No         |
| `-d`, `--domain`               | Used to filter results by domain. Use DEFAULT keyword to filter by default domain                                                                 | None    | No         |
| `-t`, `--tag`                  | A list of tags that short URLs need to include                                                                                                    | `[]`    | Yes        |
| `--tags-all`                   | If --tag is provided, returns only short URLs including ALL of them                                                                               | `false` | No         |
| `-et`, `--exclude-tag`         | A list of tags that short URLs should NOT include                                                                                                 | `[]`    | Yes        |
| `--exclude-tags-all`           | If --exclude-tag is provided, returns only short URLs not including ANY of them                                                                   | `false` | No         |
| `--exclude-max-visits-reached` | Excludes short URLs which reached their max amount of visits                                                                                      | `false` | No         |
| `--exclude-past-valid-until`   | Excludes short URLs which have a "validUntil" date in the past                                                                                    | `false` | No         |
| `-o`, `--order-by`             | Field name to order the list by. Set the dir by optionally passing ASC or DESC after "-": --orderBy=tags-ASC                                      | None    | No         |
| `-kn`, `--api-key-name`        | List only short URLs created by the API key matching provided name                                                                                | None    | No         |
| `--show-tags`                  | Whether to display the tags or not                                                                                                                | `false` | No         |
| `--show-domain`                | Show each domain. DEFAULT denotes the default domain.                                                                                             | `false` | No         |
| `-k`, `--show-api-key`         | Whether to display the API key name from which the URL was generated or not                                                                       | `false` | No         |

## `short-url:manage-rules`

Set redirect rules for a short URL

**Docker**

```text
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:manage-rules [-d|--domain DOMAIN] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:manage-rules [-d|--domain DOMAIN] [--] <short-code>
```

Use the interactive editor to add, remove or reorder rules. For scripted changes, the [redirect-rule API](https://ziptwig.github.io/api/rules#operation-setShortUrlRedirectRules) replaces the entire rule list.

| Argument     | Description                               | Required in usage | Default |
| ------------ | ----------------------------------------- | ----------------- | ------- |
| `short-code` | The short code which rules we want to set | Yes               | None    |

| Option           | Description                  | Default | Repeatable |
| ---------------- | ---------------------------- | ------- | ---------- |
| `-d`, `--domain` | The domain of the short code | None    | No         |

## `short-url:resolve`

Returns the long URL behind a short code

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:resolve [-d|--domain DOMAIN] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:resolve [-d|--domain DOMAIN] [--] <short-code>
```

Reads the stored destination without following the short link or recording a visit. To test a conditional redirect, make an HTTP `HEAD` request with the relevant headers and query parameters.

| Argument     | Description               | Required in usage | Default |
| ------------ | ------------------------- | ----------------- | ------- |
| `short-code` | The short code to resolve | Yes               | None    |

| Option           | Description                                   | Default | Repeatable |
| ---------------- | --------------------------------------------- | ------- | ---------- |
| `-d`, `--domain` | The domain to which the short URL is attached | None    | No         |

## `short-url:visits`

Returns the detailed visits information for provided short code

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:visits [-s|--start-date START-DATE] [-e|--end-date END-DATE] [-f|--format FORMAT] [-d|--domain DOMAIN] [--] <short-code>
```

Use `--format=csv` for a file export or `--format=paginated` for tables of up to 1,000 rows. The default `full` renders a single table.

| Argument     | Description                                | Required in usage | Default |
| ------------ | ------------------------------------------ | ----------------- | ------- |
| `short-code` | The short code which visits we want to get | Yes               | None    |

| Option               | Description                                                                            | Default  | Repeatable |
| -------------------- | -------------------------------------------------------------------------------------- | -------- | ---------- |
| `-s`, `--start-date` | Only return visits older than this date                                                | None     | No         |
| `-e`, `--end-date`   | Only return visits newer than this date                                                | None     | No         |
| `-f`, `--format`     | Output format ("full", "paginated" or "csv") \[possible values: full, paginated, csv\] | `"full"` | No         |
| `-d`, `--domain`     | The domain for the short code                                                          | None     | No         |

## `short-url:visits-delete`

Deletes visits from a short URL

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig short-url:visits-delete [-d|--domain DOMAIN] [--] <short-code>
```

**Standalone**

```text
./ziptwig short-url:visits-delete [-d|--domain DOMAIN] [--] <short-code>
```

Permanently deletes the selected link’s visit history, not the link itself.

| Argument     | Description                                             | Required in usage | Default |
| ------------ | ------------------------------------------------------- | ----------------- | ------- |
| `short-code` | Short code of the link whose visits you want to delete. | Yes               | None    |

| Option           | Description                                                     | Default | Repeatable |
| ---------------- | --------------------------------------------------------------- | ------- | ---------- |
| `-d`, `--domain` | The domain if the short code does not belong to the default one | None    | No         |

[Source](https://ziptwig.github.io/cli/short-url)
