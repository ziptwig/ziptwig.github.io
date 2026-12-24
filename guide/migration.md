# Migrate from Shlink

Use the [ZipTwig CLI](https://ziptwig.github.io/cli/) in Docker or with the standalone binary to copy data into a separate ZipTwig database on SQLite, PostgreSQL, SQL Server, MySQL or MariaDB. The basic import reads Shlink’s HTTP API. The optional credential transfer also reads the Shlink database and expects the **Shlink 5.2.1** schema. The CLI cannot write directly to a Workers D1 binding.

## Prepare a destination

1. Back up both installations. Rehearse on an empty ZipTwig database before routing traffic to it. Use one Shlink source per destination: the importer identifies links by source type, original code and domain, not by server URL.
2. Set `DEFAULT_ORIGIN` to the public short-link origin. Match `BASE_PATH`, `TIMEZONE` and [redirect settings](https://ziptwig.github.io/deploy/configuration#short-codes-and-redirects) to your deployment. The importer keeps `/` in Shlink short codes. Set `MULTI_SEGMENT_SLUGS_ENABLED=true` on the **ZipTwig server** before testing any imported multi-segment links; setting it only in the importer's shell does not change the running server.
3. Keep the ZipTwig destination private. For [PostgreSQL](https://ziptwig.github.io/deploy/#postgresql-migrations), [SQL Server](https://ziptwig.github.io/deploy/#sql-server-migrations) or [MySQL and MariaDB](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations), apply the schema before starting ZipTwig. Then start a [Docker container](https://ziptwig.github.io/deploy/containers) named `ziptwig` with the destination volume or database connection and the settings above. If you use standalone, run the CLI with the destination’s settings and working directory; pass `--sqlite-path` before the command to select a specific SQLite file. Keep the destination `DATABASE_URL` in the private environment or a protected environment file, never on the command line. The Shlink source credentials are separate.
4. Pause writes and traffic to Shlink during the final copy. Keep the destination private until you verify permissions. Don’t change keys, redirects or links on either side while the import runs.

## Import links and visits

Run this in a private terminal. The importer asks for the source URL and what to copy.

**Docker**

```sh
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:import shlink
```

**Standalone**

```sh
./ziptwig short-url:import shlink
```

Choose whether to import each link’s visits and orphan visits. Enter the source HTTPS base URL, including any mount path but **without** `/rest/v3`, then a Shlink API key that can see the data you intend to copy. A `NO_ORPHAN_VISITS` key cannot copy orphan history, even if you answer yes to that prompt. Use the final source URL; the importer does not follow HTTP redirects. If the public hostname already points to ZipTwig, use a private HTTPS address for Shlink. Plain HTTP is allowed for `localhost`, `127.0.0.1` and `[::1]` only. In Docker, those addresses point back to the ZipTwig container. Protect the terminal and logs: prompts and output can contain credentials and destination URLs.

The importer copies visible links with their codes, domains, tags, titles, creation and validity dates, visit limits, crawlability, query forwarding and redirect rules. Import linked visits to preserve progress toward visit limits. Visit history comes from the source reports; it does not include stored IP addresses for later geolocation. For a conflicting code, the CLI offers to generate a new one or skip the link. A new code changes the public URL.

Rerunning can add new links, replace redirect rules on previously imported links and resume visit history from the import's last saved timestamp. It does not update other link fields, backfill visits older than that checkpoint or propagate deletions. If visit counts change during the copy, pause traffic and retry. Review every skipped link before switching DNS.

## Include redirects, keys or ownership

Use `--extended` for extra questions after the usual prompts. Each extra choice defaults to **no**. Domain redirects come from the HTTP API and need no database access. For keys or ownership, use an active administrator API key from the same Shlink installation and provide a fresh, consistent database snapshot or read-only connection.

If you’re importing keys in Docker, mount the source snapshot or protected connection file read-only when creating the container. For example, add `--mount "type=bind,source=$SHLINK_BACKUP_DIR,target=/backups,readonly"` to `docker run`, with `SHLINK_BACKUP_DIR` set to the absolute path of a private directory on the Docker host. Ensure the container user can read the files. If using a source database connection, ensure the database is reachable from the container.

**Docker**

```sh
docker exec -it ziptwig /usr/local/bin/ziptwig short-url:import shlink --extended
```

**Standalone**

```sh
./ziptwig short-url:import shlink --extended
```

If you choose to import keys, the CLI asks for the source database after the ownership question. In Docker, enter a path inside the container. Enter one of:

- A SQLite snapshot path, such as `/backups/shlink.sqlite`. Use a consistent backup that includes pending WAL changes, not a copy of the active main file alone.
- `@` followed by the path to a protected file, such as `@/backups/shlink-db`. The file must contain a `postgres://`, `postgresql://` or `mysql://` URL. Give the source account only read access. Don’t paste credentials into the path prompt.

Use TLS for remote database connections. Match `TIMEZONE` to Shlink’s setting (default `UTC`): Shlink stores expiration dates without an offset. A different time zone can make a key expire too early or too late.

### Domain-level redirects

The importer reads [domains](https://ziptwig.github.io/api/domains) through the Shlink API. It can copy overrides even for a domain with no short links. It fills unset destinations for the site root, invalid short links and other missing pages. It maps the source default domain to the destination default and keeps existing redirects on conflict, with a warning.

Global defaults are not domain overrides. Review the reported values and set `DEFAULT_BASE_URL_REDIRECT`, `DEFAULT_INVALID_SHORT_URL_REDIRECT` and `DEFAULT_REGULAR_404_REDIRECT` separately if needed. DNS, TLS and server configuration are not copied.

### API keys and permissions

Only use a trusted source. **Active source administrators also become destination administrators.** Key transfer imports all stored source keys, not a selection. The importer copies stored SHA-256 digests, not plaintext secrets. Existing clients can keep their keys. Names, expiry and disabled status are preserved. A missing name or a name equal to an API key is replaced with `shlink-key-<id>` to avoid exposing a secret through the CLI.

| Source role           | Access after migration                                                                                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AUTHORED_SHORT_URLS` | Only links owned by the key. Choose ownership transfer to include its existing links.                                                                                  |
| `DOMAIN_SPECIFIC`     | Only the assigned custom domain. The importer looks up the numeric domain ID on the source. It rejects a scoped domain if it maps to the destination's default domain. |
| `NO_ORPHAN_VISITS`    | No orphan visit data, even when other visits are visible.                                                                                                              |

Restrictions combine. The importer refuses unsupported roles and conflicts with environment credentials. A rerun reuses a stored key only if its name, digest, status, expiry and permissions match exactly. It does not synchronize revocations or overwrite local changes. If source permissions change, reconcile them before cutover.

### Link ownership

This question appears only when importing keys. Choose **yes** to associate imported links with their original managed keys. Owned links in the snapshot must match the HTTP catalog. The destination link must have been imported from Shlink with the same original code, domain and destination URL, even if it received a new local code. A skipped link, changed destination, stale snapshot or different destination owner can abort the entire key and ownership transfer.

Keys and ownership are committed together. Earlier link, visit and domain writes are separate: they can remain after a failure. Resolve the conflict and retry, or restore the destination backup before starting again.

## Verify before switching traffic

If you imported keys, list them and compare key names, roles and expiry dates.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig api-key:list
```

**Standalone**

```sh
./ziptwig api-key:list
```

With existing client credentials, check that an owner can read an owned link but not someone else’s, a domain key cannot read a different domain, and disabled or expired keys return `401`. For custom-domain links, include `?domain=go.example.org` with the actual domain on individual API requests. Compare visit totals, test all three fallback URLs, and check a link with a redirect rule. If you imported multi-segment codes, test their original public paths, including any mount prefix. See [Shlink compatibility](https://ziptwig.github.io/guide/compatibility) for differences that can affect clients.

Keep the original database and routing available for rollback. Remove the source connection secret and protect or discard the temporary snapshot after verification. If you mounted either in Docker, recreate the container without that mount, keeping the destination database and settings.

[Source](https://ziptwig.github.io/guide/migration)
