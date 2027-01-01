# Use an AI agent

You can read the documentation and inspect the contracts without an account. To run the examples, [start a local server](https://ziptwig.github.io/guide/getting-started) or use a ZipTwig installation you control. Send API requests to that installation, not to this documentation site.

## Read the documentation

Start with the [task index](https://ziptwig.github.io/llms.txt) to find individual Markdown pages. For example, open [Short links API in Markdown](https://ziptwig.github.io/api/links.md) to check `customSlug` and the response fields. For offline use, download [all pages in one file](https://ziptwig.github.io/llms-full.txt).

These downloads describe **Shlink 5.2.1**, not a separate ZipTwig specification:

- [OpenAPI JSON](https://ziptwig.github.io/openapi.json) and its [license](https://ziptwig.github.io/openapi-license.txt)
- [CLI command catalog](https://ziptwig.github.io/cli.json) and its [license](https://ziptwig.github.io/cli-license.txt)

The [API catalog](https://ziptwig.github.io/.well-known/api-catalog) links to the OpenAPI document, [base URL instructions](https://ziptwig.github.io/api/#base-url) and [ZipTwig compatibility notes](https://ziptwig.github.io/guide/compatibility). Check the differences before generating a client. The CLI catalog does not cover [native executable operations](https://ziptwig.github.io/cli/#native-executable-operations). For installed commands, use `list --short --format=json` followed by `help COMMAND --format=json`.

## Look up a command or API operation

In a browser with WebMCP enabled, an agent can use three tools on any page of the published site. Each takes a single `query` string.

- `search_docs` finds up to five sections. Try `{"query":"customSlug"}`.
- `lookup_cli` shows Docker and standalone usage, arguments and options. Use the exact command name, such as `short-url:create`.
- `lookup_api` shows the HTTP method, path, access requirements and fields. Use the OpenAPI operation ID, such as `createShortUrl`.

The tools search public documentation in your browser. They don’t send your query to a server, run commands or call your installation. Without WebMCP, use the site search or the Markdown downloads.

## Choose access

Prefer the [HTTP API](https://ziptwig.github.io/api/) with a [scoped key](https://ziptwig.github.io/guide/security#use-scoped-api-keys) for routine work or D1\. Keep secrets out of prompts and logs. Start with `GET /rest/health` to check the target. Don’t probe arbitrary URLs: [single-step shortening](https://ziptwig.github.io/api/links#operation-shortenUrl) can create links on both `GET` and `HEAD`.

Use the [CLI](https://ziptwig.github.io/cli/#choose-the-database-first) only if the agent needs direct database access. Verify the database and confirm changes before running them. `--no-interaction` skips prompts; it isn’t a dry run.

## Install a skill

The [discovery catalog](https://ziptwig.github.io/.well-known/ai-catalog.json) links to the documentation, the upstream OpenAPI contract and the [skills index](https://ziptwig.github.io/.well-known/agent-skills/index.json). To use a skill without cloning the repository, download its `SKILL.md` from the index and compare the file’s SHA-256 hash with `digest` before following the instructions.

Skills supply instructions, not a binary or credentials. If you have a trusted ZipTwig checkout and Bun, run this from the project where you use Codex. Replace `/path/to/ziptwig` with the checkout path.

```sh
bunx skills add /path/to/ziptwig --skill ziptwig-cli --agent codex
```

Choose `ziptwig-api` for HTTP access, `ziptwig-server` for setup and maintenance, `ziptwig-visits` for reports and live updates, `ziptwig-keys` for credentials or `ziptwig-import` for migrations from other shorteners.

[Source](https://ziptwig.github.io/guide/agents)
