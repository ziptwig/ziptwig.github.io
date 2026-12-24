# Malformed request body

**Type:** `https://ziptwig.org/api/error/malformed-request-body`

**HTTP status:** `400` Bad Request

ZipTwig could not parse the request as UTF-8 JSON or as the form encoding declared in `Content-Type`.

## What to do

Send a valid UTF-8 JSON object with `Content-Type: application/json`, without a byte-order mark. Reduce deeply nested JSON or correct invalid Unicode escapes. If you send form data, use a client that sets the correct encoding and, for multipart requests, generates the matching boundary.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/malformed-request-body)
