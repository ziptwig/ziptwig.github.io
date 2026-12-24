# Console and global options

Discover commands, inspect usage or generate Bash, Fish and Zsh completion scripts.

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## Global options

| Option                      | Description                                                                                        | Default | Repeatable |
| --------------------------- | -------------------------------------------------------------------------------------------------- | ------- | ---------- |
| `-h`, `--help`              | Display help for the given command. When no command is given display help for the list command     | `false` | No         |
| `--silent`                  | Do not output any message                                                                          | `false` | No         |
| `-q`, `--quiet`             | Only errors are displayed. All other output is suppressed                                          | `false` | No         |
| `-v\|-vv|-vvv`, `--verbose` | Increase the verbosity of messages: 1 for normal output, 2 for more verbose output and 3 for debug | `false` | No         |
| `-V`, `--version`           | Display this application version                                                                   | `false` | No         |
| `--ansi`                    | Force (or disable --no-ansi) ANSI output                                                           | None    | No         |
| `--no-ansi`                 | Negate the "--ansi" option                                                                         | None    | No         |
| `-n`, `--no-interaction`    | Do not ask any interactive question                                                                | `false` | No         |

`--version` reports the pinned Shlink console version. The readiness response reports ZipTwig’s own application version. Do not treat `--no-interaction` as a dry run.

## `_complete`

Internal command to provide shell completion suggestions

Hidden from the default text listing. Included in JSON listings.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig _complete [-s|--shell SHELL] [-i|--input INPUT] [-c|--current CURRENT] [-a|--api-version API-VERSION] [-S|--symfony SYMFONY]
```

**Standalone**

```text
./ziptwig _complete [-s|--shell SHELL] [-i|--input INPUT] [-c|--current CURRENT] [-a|--api-version API-VERSION] [-S|--symfony SYMFONY]
```

The generated shell scripts call this hidden command. Use `completion` to set up completion instead of calling `_complete` directly.

| Option                | Description                                                             | Default | Repeatable |
| --------------------- | ----------------------------------------------------------------------- | ------- | ---------- |
| `-s`, `--shell`       | The shell type ("bash", "fish", "zsh")                                  | None    | No         |
| `-i`, `--input`       | An array of input tokens (e.g. COMP\_WORDS or argv)                     | `[]`    | Yes        |
| `-c`, `--current`     | The index of the "input" array that the cursor is in (e.g. COMP\_CWORD) | None    | No         |
| `-a`, `--api-version` | The API version of the completion script                                | None    | No         |
| `-S`, `--symfony`     | deprecated                                                              | None    | No         |

## `completion`

Dump the shell completion script

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig completion [--debug] [--] [<shell>]
```

**Standalone**

```text
./ziptwig completion [--debug] [--] [<shell>]
```

Follow the [Docker or standalone shell setup](https://ziptwig.github.io/cli/#enable-shell-completion) so the generated script can call `ziptwig` on the host. Pass `bash`, `fish` or `zsh` explicitly.

| Argument | Description                                   | Required in usage | Default |
| -------- | --------------------------------------------- | ----------------- | ------- |
| `shell`  | Shell type, such as bash. Defaults to $SHELL. | No                | None    |

| Option    | Description                   | Default | Repeatable |
| --------- | ----------------------------- | ------- | ---------- |
| `--debug` | Tail the completion debug log | `false` | No         |

## `help`

Display help for a command

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig help [--format FORMAT] [--raw] [--] [<command_name>]
```

**Standalone**

```text
./ziptwig help [--format FORMAT] [--raw] [--] [<command_name>]
```

Use `--format=json`, `xml`, `md` or `rst` for a structured or document format. The default `txt` is for interactive reading.

| Argument       | Description      | Required in usage | Default  |
| -------------- | ---------------- | ----------------- | -------- |
| `command_name` | The command name | No                | `"help"` |

| Option     | Description                               | Default | Repeatable |
| ---------- | ----------------------------------------- | ------- | ---------- |
| `--format` | The output format (txt, xml, json, or md) | `"txt"` | No         |
| `--raw`    | To output raw command help                | `false` | No         |

## `list`

List commands

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig list [--raw] [--format FORMAT] [--short] [--] [<namespace>]
```

**Standalone**

```text
./ziptwig list [--raw] [--format FORMAT] [--short] [--] [<namespace>]
```

Use `list short-url` to see one group. The default text listing hides internal commands; both JSON forms include them. `--short --format=json` leaves each command’s `usage` array empty and omits its help and definitions. See [command discovery](https://ziptwig.github.io/cli/) for which output to pipe from Docker.

| Argument    | Description        | Required in usage | Default |
| ----------- | ------------------ | ----------------- | ------- |
| `namespace` | The namespace name | No                | None    |

| Option     | Description                               | Default | Repeatable |
| ---------- | ----------------------------------------- | ------- | ---------- |
| `--raw`    | To output raw command list                | `false` | No         |
| `--format` | The output format (txt, xml, json, or md) | `"txt"` | No         |
| `--short`  | To skip describing commands' arguments    | `false` | No         |

[Source](https://ziptwig.github.io/cli/console)
