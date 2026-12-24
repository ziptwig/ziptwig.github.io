# Tag conflict

**Type:** `https://ziptwig.org/api/error/tag-conflict`

**HTTP status:** `409` Conflict

The requested tag rename would use a tag name that already exists. The response identifies `oldName` and `newName`.

## What to do

Choose an unused `newName`. To combine tags, update the affected links’ tag lists explicitly; [Rename tag](https://ziptwig.github.io/api/tags#operation-renameTag) does not merge them.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/tag-conflict)
