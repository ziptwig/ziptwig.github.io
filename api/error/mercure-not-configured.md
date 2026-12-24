# Mercure integration not configured

**Type:** `https://ziptwig.org/api/error/mercure-not-configured`

**HTTP status:** `501` Not Implemented

The instance has no public Mercure hub URL configured, so it cannot issue a subscription token.

## What to do

Use the [visit endpoints](https://ziptwig.github.io/api/visits) without live updates, or have the operator [configure the hub and signing secret](https://ziptwig.github.io/deploy/configuration#visit-data-and-notifications) before requesting a subscription token.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/mercure-not-configured)
