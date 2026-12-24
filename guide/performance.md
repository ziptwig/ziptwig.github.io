# Redirect performance

How quickly can visitors open the same short link while the server records each visit? In this local test, ZipTwig handled **2.4 times as many tracked redirects per second** as YOURLS with eight clients. All four servers recorded all 2,080 visits, including warm-ups.

## Eight concurrent visitors

Each client requested the same link again as soon as it received a response. Higher throughput is better. The p95 column shows how long it took to complete 95% of requests. Lower is better.

| Server        | Redirects/s | p95 (ms) |
| ------------- | ----------- | -------- |
| ZipTwig       | 3,935       | 2.90     |
| YOURLS 1.10.6 | 1,648       | 7.11     |
| Kutt 3.2.7    | 173         | 54.17    |
| Shlink 5.2.1  | 169         | 52.67    |

ZipTwig can commit concurrent SQLite visits together. It still checks each link’s visit limit before recording the visit and waits for the commit before sending the redirect.

## One visitor at a time

With one client, the next request starts only after the previous response arrives. ZipTwig can’t share a commit across those visits.

| Server        | Redirects/s | p95 (ms) |
| ------------- | ----------- | -------- |
| **ZipTwig**   | **977**     | **1.48** |
| YOURLS 1.10.6 | 304         | 3.98     |
| Shlink 5.2.1  | 153         | 8.00     |
| Kutt 3.2.7    | 132         | 11.13    |

## Reading the visit count

One authenticated client then looked up the same link’s visit total. ZipTwig and Shlink returned the v3 short link, YOURLS returned `url-stats`, and Kutt returned the owner’s one-link list. The response sizes and fields differ.

| Server        | Lookups/s | p95 (ms) |
| ------------- | --------- | -------- |
| **ZipTwig**   | **5,160** | **0.24** |
| Kutt 3.2.7    | 1,380     | 1.15     |
| YOURLS 1.10.6 | 973       | 1.25     |
| Shlink 5.2.1  | 458       | 2.34     |

## Test setup

The test ran on an Apple M2 Pro with eight virtual CPUs available to Docker through OrbStack. A Bun 1.5.0 client connected over loopback. Each server started with a fresh database and one synthetic link.

- ZipTwig and Shlink used SQLite with automatic title resolution off. Shlink ran one web worker and one task worker.
- YOURLS ran on Apache with MariaDB 11.4.14 and detailed click logging. Kutt used SQLite without Redis.
- The client sent the same browser user agent to each server. It checked the status and destination without following the redirect. YOURLS returned `301`; the other servers returned `302`.
- Each workload started with 40 warm-up requests per server, followed by five rounds of 200 requests. Servers took turns, with the starting order rotating each round. The tables show the median throughput and median p95 across rounds.
- Timing included response validation. After each round the client checked the stored visit count separately, allowing up to five seconds for asynchronous writes to finish.

These results compare the configurations above, not identical storage or durability settings. They don’t measure the destination page, an internet connection, PostgreSQL or Cloudflare D1\. Test your own [deployment](https://ziptwig.github.io/deploy/) and check [Shlink compatibility](https://ziptwig.github.io/guide/compatibility) before switching.

[Source](https://ziptwig.github.io/guide/performance)
