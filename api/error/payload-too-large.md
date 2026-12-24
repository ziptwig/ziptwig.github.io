# Payload Too Large

**Type:** `https://ziptwig.org/api/error/payload-too-large`

**HTTP status:** `413` Payload Too Large

The request body passed to the API body parser exceeds 2,000,000 bytes.

## What to do

Reduce the encoded body before retrying. Omit unnecessary data or split independent operations into separate requests. Do not split a [redirect-rule replacement](https://ziptwig.github.io/api/rules#operation-setShortUrlRedirectRules) into batches: each replacement overwrites the entire rule list.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/payload-too-large)
