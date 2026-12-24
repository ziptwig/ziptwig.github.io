# Internal Server Error

**Type:** `https://ziptwig.org/api/error/internal-server-error`

**HTTP status:** `500` Internal Server Error

ZipTwig could not finish processing the request. This includes unexpected storage or server failures and some request shapes that the Shlink-compatible API treats as internal errors.

## What to do

Check the operation’s request format and the instance’s [readiness](https://ziptwig.github.io/api/health). If the error persists, share the method, redacted path and `X-Request-Id` with the operator. Before retrying a write, check whether it already took effect.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/internal-server-error)
