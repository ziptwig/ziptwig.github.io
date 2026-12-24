# Invalid data

**Type:** `https://ziptwig.org/api/error/invalid-data`

**HTTP status:** `400` Bad Request

ZipTwig rejected a path, query parameter or request field. The `invalidElements` array identifies the rejected input; its entries can include indexes or names of nested fields.

## What to do

Compare those entries against the relevant [operation](https://ziptwig.github.io/api/#operations), correct the values and retry. If `invalidElements` contains `path`, check that the path is correctly percent-encoded as UTF-8.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/invalid-data)
