---
name: ziptwig-keys
description: Use ZipTwig to bootstrap admin access, configure environment credentials, or list, generate, scope, rename, disable and delete managed API keys.
---

# Manage ZipTwig API keys

Identify the credential source before changing access. Do not request or print secrets, connection strings or environment dumps.

- `API_KEY` and `API_KEYS` are deployment secrets. The CLI neither lists nor changes them. Use the deployment's secret manager and restart or redeploy only when authorized. Workers with D1 use environment bindings, not the native CLI.
- For managed keys, verify the target and credential source. Before the command, pass the server’s `--config` file or existing absolute `--sqlite-path` and matching `--default-origin`. For PostgreSQL use the securely configured `DATABASE_URL`. The binary ignores `.env`; a new working directory can silently select a new SQLite database. The CLI acts as an administrator.

On native SQL Server, confirm the private `mssql://` `DATABASE_URL` targets the same migrated ZipTwig database as the server before listing or changing managed keys. If the connection secret is missing, stop rather than opening SQLite. Keep it out of command arguments and output.

On native MySQL or MariaDB, verify the private `mysql://` or `mariadb://` `DATABASE_URL` selects the same migrated ZipTwig database as the server. Without the expected connection secret, stop; keep the URL out of command arguments and output.

## Bootstrap or rotate credentials

For a deployment administrator, store `API_KEY` privately. Use at least 32 random printable ASCII characters without spaces per key. To add scoped credentials, preserve the existing `API_KEYS` JSON array and add an object with unique `name` and `key` values. Keep names distinct from `API_KEY_NAME`. Set `authorOnly`, `noOrphanVisits` and `enabled` as booleans, `domain` to a non-default host and `expiresAt` to an ISO timestamp with an offset as needed. Omitted restrictions grant broad access.

For an environment author, rotate the secret without changing the name: ownership follows that name. Never reassign it to someone else. Set `enabled` to `false` to revoke an array entry. Verify replacement access before retiring the last administrator.

For a new managed administrator on a migrated native database, confirm the grant first. Have the operator privately run `docker exec ziptwig /usr/local/bin/ziptwig api-key:generate --name bootstrap-admin` or, for standalone use, `./ziptwig api-key:generate --name bootstrap-admin`. The hidden `api-key:initial` command takes a secret as a positional argument and can silently skip creation when managed keys exist. Do not use it to provision or rotate real secrets.

## Inspect and scope

Run `docker exec ziptwig /usr/local/bin/ziptwig api-key:list` or `./ziptwig api-key:list` to inspect managed key names, roles, status and expiry. `api-key:list --enabled-only` hides disabled keys but can include expired ones. Replace `api-key:list` with `help api-key:generate` for syntax. Confirm the requested identity, permissions and expiry before issuing a key.

For a writer that manages only its own links and cannot see orphan visits, have the operator choose one command and run it in a private terminal, outside the agent transcript.

Docker:

```sh
docker exec ziptwig /usr/local/bin/ziptwig api-key:generate --name report-writer --author-only --no-orphan-visits
```

Standalone:

```sh
./ziptwig api-key:generate --name report-writer --author-only --no-orphan-visits
```

The command displays the secret once. Save it directly to a secret manager. Do not put it in chat, logs or command arguments. Check the metadata with `api-key:list`.

- `--author-only` restricts which links the key can manage. `--domain-only go.example.org` restricts it to a non-default host and puts new links on that host. These roles still permit edits and deletion, including deletion of visible links' visits. An author can change fallback redirects for custom domains where it owns links, subject to any domain restriction. A domain-scoped key can change fallbacks for its assigned domain. Add `--no-orphan-visits` to block orphan reports and deletion across the instance. Any restriction blocks access to the all-topic Mercure credential.
- Combine restrictions as needed. Use `--expiration-date` with an explicit timezone. Do not issue an unrestricted key as a substitute for an unsupported permission.
- Check permissions through the HTTP API with the scoped credential, not through the admin CLI. Verify an allowed and a denied case without disclosing the key.

## Change or revoke access

Use the managed **name**, never the secret. `api-key:rename OLD NEW` preserves the secret and link ownership; it does not rotate credentials. `api-key:disable NAME` revokes access. `api-key:delete NAME` permanently removes the key but not its links. Recreating the name does not restore ownership.

Confirm the exact key and impact before revocation or deletion. Do not use `--no-interaction` to bypass confirmation. Verify status with `api-key:list` and check that the retired credential is rejected by the API.
