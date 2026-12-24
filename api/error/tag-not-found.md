# Tag not found

**Type:** `https://ziptwig.org/api/error/tag-not-found`

**HTTP status:** `404` Not Found

The tag named by a report or rename request does not exist or is not visible to the key. The `tag` field identifies the requested name.

## What to do

Check [List tags](https://ziptwig.github.io/api/tags#operation-listTags) for the exact tag name. URL-encode the name in a visit-report path, or send it as `oldName` in the rename body.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/tag-not-found)
