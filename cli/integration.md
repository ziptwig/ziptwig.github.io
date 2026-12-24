# Integrations

Send a selected range of stored visits to Matomo. This is a manual transfer, not live tracking.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `integration:matomo:send-visits`

Send existing visits to the configured matomo instance

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig integration:matomo:send-visits [-s|--since SINCE] [-u|--until UNTIL]
```

**Standalone**

```text
./ziptwig integration:matomo:send-visits [-s|--since SINCE] [-u|--until UNTIL]
```

Set the [Matomo CLI variables](https://ziptwig.github.io/deploy/configuration#maintenance-commands). Review the date range and Matomo destination before confirming the transfer. Repeating an overlapping range sends the same visits again. Check the printed summary for failures.

| Option          | Description                                   | Default | Repeatable |
| --------------- | --------------------------------------------- | ------- | ---------- |
| `-s`, `--since` | Send visits from this date onward, inclusive. | None    | No         |
| `-u`, `--until` | Send visits up to and including this date.    | None    | No         |

[Source](https://ziptwig.github.io/cli/integration)
