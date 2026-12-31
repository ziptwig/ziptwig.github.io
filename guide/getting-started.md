# Getting started

Run ZipTwig locally with Docker or a [standalone binary](https://ziptwig.github.io/guide/getting-started#standalone-binary). You can also [browse the API](https://ziptwig.github.io/api/) and [download the contracts](https://ziptwig.github.io/guide/agents#read-the-documentation) without installing anything.

The Docker image and the standalone binary both include the server and CLI. You don’t need Bun on the host.

Use one Bash or Zsh session with [curl 7.82 or newer](https://curl.se/docs/manpage.html#--json). The examples create a local SQLite database. If you already have a test server, set `DEFAULT_ORIGIN` and `API_KEY` for that installation and [skip to link creation](https://ziptwig.github.io/guide/getting-started#create-a-short-link). The examples assume the default settings and no URL path prefix.

## Start a local server

Generate a private administrator key for this installation. Keep it across restarts. Don’t use a shell with production database settings.

```sh
export API_KEY="$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')"
export DEFAULT_ORIGIN=http://127.0.0.1:8787
```

### Docker

Start Docker and [set the administrator key and origin](https://ziptwig.github.io/guide/getting-started#start-a-local-server) first. For Linux AMD64 or ARM64, pull the pinned release image. No registry login or source checkout is needed.

```sh
image=ghcr.io/ziptwig/ziptwig:v1.0.0
docker pull "$image"
```

If the release isn’t available yet or you’re testing local changes, build from the root of your ZipTwig checkout **instead of pulling**:

```sh
image=ziptwig:local
docker build -t "$image" .
```

Start the server:

```sh
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig "$image"
```

The named volume keeps your links when you replace the container. Continue to [check the server](https://ziptwig.github.io/guide/getting-started#check-the-server). For production, pin a version or digest. The `latest` tag moves with each stable release.

### Standalone binary

Choose an archive from [GitHub Releases](https://github.com/ziptwig/ziptwig/releases). If you don’t have access to a release, [build the Docker image](https://ziptwig.github.io/guide/getting-started#docker) from a checkout.

Run `uname -sm` and choose the matching archive:

| System                | Archive                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Linux x86\_64 (glibc) | [ziptwig-linux-amd64.tar.gz](https://github.com/ziptwig/ziptwig/releases/latest/download/ziptwig-linux-amd64.tar.gz)   |
| Linux aarch64 (glibc) | [ziptwig-linux-arm64.tar.gz](https://github.com/ziptwig/ziptwig/releases/latest/download/ziptwig-linux-arm64.tar.gz)   |
| macOS Apple silicon   | [ziptwig-darwin-arm64.tar.gz](https://github.com/ziptwig/ziptwig/releases/latest/download/ziptwig-darwin-arm64.tar.gz) |
| macOS Intel           | [ziptwig-darwin-amd64.tar.gz](https://github.com/ziptwig/ziptwig/releases/latest/download/ziptwig-darwin-amd64.tar.gz) |

Download one archive and [SHA256SUMS](https://github.com/ziptwig/ziptwig/releases/latest/download/SHA256SUMS) from the same release into an empty directory. Set `archive` to the filename for your platform. This example uses Linux AMD64:

```sh
base=https://github.com/ziptwig/ziptwig/releases/latest/download
archive=ziptwig-linux-amd64.tar.gz
curl -fLO "$base/$archive" && curl -fLO "$base/SHA256SUMS"
```

Verify the archive before extracting it:

```sh
if command -v sha256sum >/dev/null; then
  sha256sum --check --ignore-missing SHA256SUMS
else
  grep -F "  $archive" SHA256SUMS | shasum -a 256 -c -
fi
```

Continue only if your archive shows `OK`. Mac builds aren’t notarized. If local policy requires notarization, use Docker.

```sh
tar -xzf "$archive"
```

Start the server:

```sh
./ziptwig --default-origin "$DEFAULT_ORIGIN" &
ziptwig_pid=$!
```

The server creates `.local/ziptwig.sqlite` in the current directory. It reads exported settings, not `.env`.

## Check the server

```sh
curl "$DEFAULT_ORIGIN/rest/health"
```

Look for `"status":"pass"`. If the connection fails or you see `503`, [check the listener and database](https://ziptwig.github.io/guide/troubleshooting#server-startup).

## Create a short link

In `http://127.0.0.1:8787/article`, the short code is `article`. Set `customSlug` to choose that part of the link, or omit it to let ZipTwig generate a short code.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls" \
  --json '{
    "longUrl": "https://example.org/article",
    "customSlug": "article",
    "tags": ["docs"]
  }'
```

Expect `200 OK`. Use these fields in the next step:

```json
{
  "shortUrl": "http://127.0.0.1:8787/article",
  "shortCode": "article",
  "longUrl": "https://example.org/article",
  "tags": ["docs"]
}
```

Use `shortCode` in API paths. The loopback `shortUrl` in this example works only on your machine. To share links with visitors, [configure a public domain](https://ziptwig.github.io/guide/security#put-the-server-behind-a-reverse-proxy).

If you get [non-unique-slug](https://ziptwig.github.io/api/error/non-unique-slug), another link on this domain already uses `article`. If it’s the link you created earlier, continue below. Otherwise, change `customSlug`, retry the request and replace `article` in the following commands with the returned `shortCode`.

## Check the redirect

```sh
curl -i "$DEFAULT_ORIGIN/article"
```

```http
HTTP/1.1 302 Found
Location: https://example.org/article
```

Lowercase `-i` shows the headers. This `GET` counts one visit but doesn’t follow the redirect. To check a destination **without** counting a visit, use uppercase `-I` instead. It sends `HEAD`.

## Read the report

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls/article/visits"
```

On a fresh database, `visits.pagination.totalItems` is `1`. Each additional tracked `GET` adds another visit. If the count is off, [check tracking and report filters](https://ziptwig.github.io/guide/troubleshooting#visit-count).

Keep the server running to [edit a link and add rules](https://ziptwig.github.io/guide/links) or [filter visit reports](https://ziptwig.github.io/guide/analytics).

## Inspect the link with the CLI

Expect `article` and its `docs` tag. The [CLI](https://ziptwig.github.io/cli/) opens the database directly. In Docker, run it inside the `ziptwig` container. With the standalone binary, run it from the directory where you started the server.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig short-url:list --show-tags
```

**Standalone**

```sh
./ziptwig --default-origin "$DEFAULT_ORIGIN" short-url:list --show-tags
```

## Stop or restart

**Docker**

```sh
docker stop ziptwig
docker start ziptwig
```

**Standalone**

```sh
kill "$ziptwig_pid"
./ziptwig --default-origin "$DEFAULT_ORIGIN" &
ziptwig_pid=$!
```

The first command stops the server without deleting your data. Run the remaining commands to restart. For a permanent installation, store the key in a secret manager, [choose a deployment](https://ziptwig.github.io/deploy/) and [secure the public endpoint](https://ziptwig.github.io/guide/security).

[Source](https://ziptwig.github.io/guide/getting-started)
