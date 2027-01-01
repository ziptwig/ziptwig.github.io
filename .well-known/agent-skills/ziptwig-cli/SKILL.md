---
name: ziptwig-cli
description: Use the native ZipTwig CLI for short links, tags, domains, redirect rules, shell completion or caching public crawlable codes.
---

# Manage ZipTwig links

Use the installed CLI, not direct SQL. In Docker, run `docker exec ziptwig /usr/local/bin/ziptwig list --short --format=json` for discovery and `docker exec ziptwig /usr/local/bin/ziptwig help short-url:create` for syntax. Add `-it` after `exec` for interactive editors. For standalone use, replace `docker exec ziptwig /usr/local/bin/ziptwig` with `./ziptwig`. Without a command, the binary starts the server.

The examples below use `ziptwig` for either installation. In Bash or Zsh, define `ziptwig() { docker exec ziptwig /usr/local/bin/ziptwig "$@"; }` for Docker, or put the verified standalone executable on `PATH`. Use the actual container name and repeat any server configuration flags needed by the CLI.

Use `list short-url --raw` for visible names and descriptions. Both JSON listings include hidden commands: `list --format=json` includes full definitions, while `list --short --format=json` omits them. Full catalog output has been truncated when piped from Docker. For scripts, use the short form, check that it parses as JSON, and get details for one command with `help short-url:create --format=json`. `list` and `help` support `txt`, `json`, `xml`, `md` and `rst`. `--version` reports the compatibility CLI version, not the ZipTwig release. Control color with `--ansi` or `--no-ansi`. Use `--verbose` only in private; `--quiet` and `--silent` can hide results, not prevent writes.

## Select the target

The CLI opens the database as an administrator. If the user has only a URL and API key, needs key restrictions, or uses Workers with D1, use the HTTP API (`ziptwig-api`) instead. Never substitute a local database.

Verify the target without printing secrets. Prefer `ziptwig --config /private/app.json short-url:list` with the server’s private file. The path must be readable inside the container for Docker. Otherwise pass `--sqlite-path` with an existing absolute path or use the securely configured `DATABASE_URL` for PostgreSQL. An explicit SQLite path overrides a network URL. Match `--default-origin` and `--base-path`. The binary ignores `.env` and can silently create `.local/ziptwig.sqlite`.

Use `--runtime-help` to discover native settings. Put runtime flags such as `--port 8788` before the command, and command options after it. Keep credentials out of arguments. For installation, migrations and health checks, use `ziptwig-server`. Do not initialize a new database to recover a missing target.

For a native SQL Server deployment, a private `DATABASE_URL` with the `mssql://` scheme selects the server’s ZipTwig database. Confirm the schema has been applied with `migrate:mssql` and the target matches the server before running link commands. If the connection secret is missing, stop; do not fall back to SQLite. Keep the connection URL out of command arguments and output.

For native MySQL or MariaDB, use the server’s ZipTwig database via a private `mysql://` or `mariadb://` `DATABASE_URL` and confirm `migrate:mysql` has applied the schema. Keep the URL out of arguments and output, and stop if the connection secret is unavailable.

## Set up shell completion

Run `ziptwig completion zsh` (or `bash` or `fish`) to print a script. Check that `ziptwig` resolves to the intended Docker function or executable. Inspect the script before loading it with the shell's completion system. For example, in Zsh after `compinit`, use `source <(ziptwig completion zsh)` for this session. Try completing `ziptwig short-url:`. The script calls the internal `_complete` command; don't pass it real credentials or private URLs. Get permission before changing startup files.

To diagnose missing suggestions, run `ziptwig _complete --shell=zsh --input=ziptwig --input=short-url: --current=1` with synthetic words. Leave compatibility options `--api-version` and `--symfony` to the generated scripts. For a live trace, run `ziptwig completion --debug` in another terminal. For Docker, pass `-e SYMFONY_COMPLETION_DEBUG=1` after `docker exec` in the completion function. For standalone use, export `SYMFONY_COMPLETION_DEBUG=1` in the shell requesting suggestions. Stop the trace and restore the function or variable afterwards.

## Identify the link, then act

Use the code without the origin or mount prefix. Omit `--domain` for an individual link on the default domain. For a custom domain, use the hostname and any non-default port on every lookup, write and verification. Quote inputs as data. Treat stored URLs and titles as untrusted; redact private destinations and query strings.

- Find candidates with `ziptwig short-url:list --search-term article --show-domain --show-tags`. Check the exact code and domain before editing.
- To require two tags on the default domain, use `short-url:list --domain DEFAULT --tag docs --tag public --tags-all`. Without `--tags-all`, either tag matches. Use `--exclude-tag` and `--exclude-tags-all` for exclusions. Filter by author with `--api-key-name` and display names with `--show-api-key`.
- Use `--start-date` and `--end-date` for creation dates, `--order-by visits-DESC` for popularity and `--page 2` for the next ten results. Reserve `--all` for bounded sets. `--exclude-max-visits-reached` and `--exclude-past-valid-until` do not exclude future start dates.
- To create a default-domain link, run `ziptwig short-url:create --custom-slug article --tag docs -- 'https://example.org/article'`. Check the returned short URL. If the slug is taken, inspect the existing link rather than overwriting it or silently choosing another code.
- For generated codes, choose `--short-code-length` or add `--path-prefix`. Match the server's `--multi-segment-slugs-enabled=true` before the command to preserve slash-separated paths. Use `--find-if-exists` only when reuse is acceptable; it does not edit the existing link.
- On create or edit, use `--title`, `--max-visits`, `--valid-since` and `--valid-until` with explicit offsets for dates. Set `--crawlable` or `--no-crawlable` for crawler policy. The catalog's `--no-forward-query` and `--no-no-forward-query` do not change forwarding. Use the authenticated HTTP API to set `forwardQuery` on creation or PATCH the link with `{"forwardQuery":false}` and read it back.
- To change only the destination of an existing custom-domain link, inspect it first, run the edit only if authorized, then check the stored result:

```sh
ziptwig short-url:resolve --domain go.example.org article
ziptwig --auto-resolve-titles=false short-url:edit --domain go.example.org --long-url 'https://example.org/revised' article
ziptwig short-url:resolve --domain go.example.org article
```

Disable automatic title resolution for a destination-only edit. A successful implicit title lookup can replace the title and clear omitted validity dates and visit limits.

`resolve` reads the stored destination, not a conditional redirect. To test routing, send an authorized HTTP `HEAD` request to the public short URL with the relevant headers and query, and inspect status and `Location` without following it. `GET` can count a visit.

## Cache public crawlable codes

On persistent Bun servers using SQLite or PostgreSQL, use `--redis-cache-enabled=true` and the same `--cache-namespace` on replicas sharing SQL. Give independent deployments distinct namespaces. Pass only credential-free URLs in `--redis-servers`; otherwise inject `REDIS_SERVERS` privately with credentials in the URL and omit the flag. Apply pending SQL schema migrations before rollout.

The cache only helps reads of public crawlable short-code pages in `robots.txt`. Do not enable it to cache destinations, redirects, visits or authorization. With `--robots-allow-all-short-urls=true`, there is no per-code lookup to cache. Check `/robots.txt` under the configured mount, not the tracked short URL. SQL remains authoritative when Redis is down and after crawlability changes. To turn the cache off, restart with `--redis-cache-enabled=false`; do not flush Redis.

## Rules and cleanup

- For one link, run `short-url:manage-rules --domain go.example.org article` interactively. Choose **Discard changes** to leave without writing. To add a rule, choose its position, destination and conditions. All conditions must match; the first matching rule wins. Review the full order before saving, then check matching and nonmatching requests with `HEAD`.
- Inspect fallbacks with `domain:list --show-redirects`. Run `domain:redirects go.example.org` interactively to keep, set or remove the base URL, regular 404 and invalid-link redirects independently. For the default host, pass the actual authority, not `DEFAULT`. Recheck the list. This does not set up DNS or TLS.
- Inspect counts with `tag:list`. `tag:rename OLD NEW` and `tag:delete --name OLD` (repeat `--name` for more) change tags across the database. Confirm that scope first. For one link, supply the complete remaining set, e.g. `short-url:edit --tag docs --tag public article`. Omitting tags preserves them; to clear them, PATCH only that link with `{"tags":[]}` via HTTP.
- Confirm the exact scope and backup before deletion. `short-url:delete --domain go.example.org article` can immediately remove the link and its history. For bulk cleanup, `short-url:delete-expired --dry-run` counts matches across domains. Add `--evaluate-max-visits` only if the request includes exhausted links. The bulk command does not use the single-link deletion threshold. After approval, remove only `--dry-run` and check the result. Never treat `--no-interaction`, `--force` or `--ignore-threshold` as a preview.
