# Environment inspection

Inspect values recognized by the Shlink-compatible console. Use the [ZipTwig configuration reference](https://ziptwig.github.io/deploy/configuration) to set up the server.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `env-var:read`

Display current value for an env var

Hidden from the default text listing. Included in JSON listings.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig env-var:read <env-var>
```

**Standalone**

```text
./ziptwig env-var:read <env-var>
```

The recognized names and defaults follow the pinned Shlink console, not all ZipTwig runtime settings. The command can print secrets. Do not copy its output into logs or support requests.

| Argument  | Description         | Required in usage | Default |
| --------- | ------------------- | ----------------- | ------- |
| `env-var` | The env var to read | Yes               | None    |

[Source](https://ziptwig.github.io/cli/env-var)
