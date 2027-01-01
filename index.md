# Short links on your own domain.

ZipTwig is a URL shortener you [host on your own server or Cloudflare Workers](https://ziptwig.github.io/deploy/). Change where a short link goes after you share it, and decide whether to record visits.

[Run locally](https://ziptwig.github.io/guide/getting-started) · [ API reference](https://ziptwig.github.io/api/)

[![ZipTwig on Product Hunt](https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1394476&theme=light)](https://www.producthunt.com/products/ziptwig?embed=true&utm%5Fsource=badge-featured&utm%5Fmedium=badge&utm%5Fcampaign=badge-ziptwig)

##  Example links with ZipTwig

- sip.test**/menu**
- amp.test**/tickets**
- trek.test**/map**

[Use your own domain ](https://ziptwig.github.io/guide/links#use-a-custom-domain)

## Keep redirects fast with tracking on

ZipTwig served **3,935 tracked redirects per second**, 2.4 times as many as YOURLS, the next fastest server in this test.

Eight clients opened the same link on one local Docker host. All four servers recorded every visit. The p95 time shows how quickly 95% of requests finished.

[See full results and methodology ](https://ziptwig.github.io/guide/performance#test-setup)

| Server        | Redirects/s | p95 (ms) |
| ------------- | ----------- | -------- |
| ZipTwig       | 3,935       | 2.90     |
| YOURLS 1.10.6 | 1,648       | 7.11     |
| Kutt 3.2.7    | 173         | 54.17    |
| Shlink 5.2.1  | 169         | 52.67    |

## After your first link

If you use Shlink, [check how ZipTwig differs from the Shlink 5.2.1 API](https://ziptwig.github.io/guide/compatibility) and test your client before switching. You can [import your links](https://ziptwig.github.io/guide/migration) into a separate database.

- [Route a campaign](https://ziptwig.github.io/guide/links#route-a-campaign-to-another-destination) Send email visitors to a different page using a query parameter.
- [Choose what to track](https://ziptwig.github.io/guide/analytics#control-what-you-collect) Count visits without storing referrers or user agents.
- [Go live on your domain](https://ziptwig.github.io/guide/security#put-the-server-behind-a-reverse-proxy) Set up HTTPS, trusted hosts and redirect caching.

[Source](https://ziptwig.github.io/)
