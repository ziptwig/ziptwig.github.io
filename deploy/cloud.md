# Cloud deployment

The Worker uploader, Lambda image build and Vercel deployment all require a ZipTwig checkout. Use separate credentials and databases for test and production. Keep the short-link origin on HTTPS. For management requests, prefer endpoints that take the `X-Api-Key` header instead of a key in the query string. See [ingress and readiness](https://ziptwig.github.io/deploy/#configure-ingress-and-check-readiness) before routing traffic.

## Cloudflare Workers and D1

The Worker runs the `dist/worker.js` JavaScript module and connects to D1 through its `DB` binding. Drizzle manages schema migrations over the Cloudflare API. Neither migration nor deployment requires Wrangler or `cf`.

The commands below create or change resources in your Cloudflare account. Before running them, verify the account ID, database, and Worker name. Use separate resources for a rehearsal.

1. From the project root, run `bun install --frozen-lockfile` with Bun 1.5.0\. Inject `CLOUDFLARE_ACCOUNT_ID` and an account-scoped `CLOUDFLARE_API_TOKEN` with **D1: Edit** and **Workers Scripts: Edit** permissions. Set `WORKER_NAME` to an unused name for a new deployment; it defaults to `ziptwig`. Set `API_KEY` from your secret manager and `DEFAULT_ORIGIN` to an HTTPS origin without a path.
2. For a new database, run `bun run db:create`. It creates a D1 database named after `WORKER_NAME` and prints the UUID. Export that UUID as `D1_DATABASE_ID`. For an existing ZipTwig database, skip creation, verify its account and UUID, and back it up before changing its schema.
3. Run `bun run migrate` with that database ID. Use one migrator at a time. Then run `bun run deploy`. It builds the Worker, checks that the target schema is current, and replaces the named Worker and its bindings. It installs `API_KEY` as a secret and does not send the deployment token to the Worker. Set the supported runtime settings and secrets you want to keep in the uploader's environment; do not rely on dashboard-only binding changes surviving the upload.
4. The upload does not configure routes. In **Workers & Pages**, select the Worker, then **Settings → Domains & Routes → Add → Custom Domain**. Attach a [hostname in an active Cloudflare zone](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) that you control. Verify DNS and TLS before cutover. Use a disposable hostname and database to test first: redeploying a Worker already attached to a production hostname changes the code serving that traffic.

Each D1 database serializes writes, and ZipTwig saves a tracked visit before returning the redirect. Monitor [D1 limits](https://developers.cloudflare.com/d1/platform/limits/), especially database size, queries per Worker invocation, and maximum row size. Paginate visit reports with `itemsPerPage` so one request does not read the entire history. Disable any ingress rules that cache tracked redirects.

### D1 backup and rollback

Before a migration, record the D1 database ID and a [Time Travel bookmark](https://developers.cloudflare.com/d1/reference/time-travel/#bookmarks) where supported. Take a separate [SQL export](https://developers.cloudflare.com/d1/best-practices/import-export-data/) for longer retention or a restore drill. Keep it private and test importing it into a fresh D1 database, including the ZipTwig migration table.

If the schema is still compatible, use the Worker's **Deployments** tab to [roll back to the prior version](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). This does not restore D1 data. For an incompatible schema, stop writes, restore the export into a separate database, and redeploy the compatible release with that `D1_DATABASE_ID` before reopening traffic. A Time Travel restore overwrites the selected database in place and can cancel in-flight queries; it is not a way to clone a database.

## PostgreSQL for Lambda and Vercel

Both platforms require an external PostgreSQL `DATABASE_URL` and a public `DEFAULT_ORIGIN`. Set `API_KEY` for a new deployment; it can be omitted if the selected database already has an enabled, unexpired [managed key](https://ziptwig.github.io/guide/security#manage-keys-in-the-database) and `API_KEYS` is unset. Use TLS and run [the PostgreSQL migration](https://ziptwig.github.io/deploy/#postgresql-migrations) before creating or updating function instances. `PG_POOL_SIZE` defaults to 2 connections per server process. Budget for the peak number of instances across all deployments sharing the database, and consider a provider pooler.

Keep provider snapshots or PostgreSQL dumps and rehearse restoring into a separate database. A function version rollback only changes application code and configuration, not PostgreSQL. If a rollback requires a restored database, publish a compatible deployment with the restored connection string and validate it before moving the public hostname or alias.

## AWS Lambda

Build the Lambda target from the project root, not the regular HTTP image. Build a single Linux architecture matching the function:

```sh
docker buildx build --target lambda --platform linux/arm64 --provenance=false --load -t ziptwig:lambda .
```

Use `linux/amd64` for an `x86_64` function. Push the image [to private ECR in the function's region](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html), then create or update a Lambda container-image function with that image. Record its digest and keep the previous image available in ECR.

The image includes the [Lambda Web Adapter](https://github.com/awslabs/aws-lambda-web-adapter) and listens on port `8080`. Give the function private network access to the database through the relevant VPC routes and security groups. Set the database URL, public origin and any environment API key through your deployment's secret and configuration mechanism. For `BASE_PATH=/go`, also set `AWS_LWA_READINESS_CHECK_PATH=/go/rest/health` and preserve `/go` through the gateway and adapter. The image otherwise checks `/rest/health` and requires a `2xx` response.

Route the full HTTP path through a Function URL or API Gateway so short links and tracking pixels reach the function, not only `/rest/*`. Ensure visitors can use public redirect paths without management credentials. Do not forward the management key to redirect destinations or record it in ingress logs. To make application rollback explicit, publish function versions and target a [Lambda alias](https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html) from your ingress. If needed, point the alias back to the last compatible version rather than overwriting a mutable image tag.

## Vercel

Import the project root using the [Bun framework preset](https://vercel.com/docs/functions/runtimes/bun#deploy-with-the-bun-framework-preset). The supplied `vercel.json` selects managed Bun `1.4.x`, uses `bun install --frozen-lockfile`, and leaves the build command empty. Vercel runs `server.ts`; do not override the preset with a static output directory, the compiled `dist/ziptwig` binary, or a separate `/api` entry point.

Set `API_KEY`, `DEFAULT_ORIGIN`, and `DATABASE_URL` independently for **Production** and **Preview**. Use the intended public host for each environment's `DEFAULT_ORIGIN`; do not let previews connect to the production database. After migrating the environment's database, deploy and test before assigning the public short-link domain. Use [Instant Rollback](https://vercel.com/docs/instant-rollback) to return production domains to an eligible previous deployment. It retains that deployment's original environment settings, so check that its key and database credentials are still valid.

## Check the deployment

Before moving traffic, check `/rest/health` on a staging hostname, including any mount prefix. Follow the [first-link walkthrough](https://ziptwig.github.io/guide/getting-started#create-a-short-link) with that instance's origin and a dedicated test key. Confirm the redirect destination and visit count, then read the same link and count after a restart or a replacement instance starts. Local startup checks do not exercise provider routing or storage permissions.

[Source](https://ziptwig.github.io/deploy/cloud)
