# Database maintenance

These hidden commands initialize or migrate the ZipTwig schema. They do not provision a database service, import another shortener, or operate on D1\. See [deployment and migrations](https://ziptwig.github.io/deploy/).

The Docker examples use a running container named `ziptwig`. Use `docker exec -it` for interactive prompts and omit `-it` in scripts or when redirecting output.

[Run the CLI against the intended database](https://ziptwig.github.io/cli/#choose-the-database-first) and consult the [global options](https://ziptwig.github.io/cli/console#global-options) for flags shared by commands.

## `db:create`

Initialize the database schema.

Hidden from the default text listing. Included in JSON listings.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig db:create
```

**Standalone**

```text
./ziptwig db:create
```

Creates or initializes schema objects inside the selected ZipTwig database. For a database server, provision the database itself first.

## `db:migrate`

Apply database schema migrations.

Hidden from the default text listing. Included in JSON listings.

**Docker**

```text
docker exec ziptwig /usr/local/bin/ziptwig db:migrate
```

**Standalone**

```text
./ziptwig db:migrate
```

Use a migration role and follow the Docker or standalone instructions for [PostgreSQL](https://ziptwig.github.io/deploy/#postgresql-migrations), [SQL Server](https://ziptwig.github.io/deploy/#sql-server-migrations) or [MySQL and MariaDB](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations). SQLite also applies its migrations when opened.

[Source](https://ziptwig.github.io/cli/db)
