# Development

How to run, check and deploy [lucasbozzo.com](https://lucasbozzo.com), built with TanStack Start and served by Cloudflare Workers. [AGENTS.md](../AGENTS.md) explains how the code is organised.

## Getting started

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs behind [portless](https://portless.sh) at `https://lucasbozzo.localhost`. Use `PORTLESS=0 pnpm dev` to run Vite directly.

This project only supports pnpm. The pnpm and Node.js versions are pinned under `devEngines` in `package.json`, and pnpm downloads both.

## Tooling

| Command                | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `pnpm lint`            | Lint with oxlint (`pnpm lint:fix` applies fixes)          |
| `pnpm format`          | Format with oxfmt, sorting imports and Tailwind classes   |
| `pnpm typecheck`       | Type-check with TypeScript                                |
| `pnpm knip`            | Find unused files, exports and dependencies (build first) |
| `pnpm build`           | Build for production                                      |
| `pnpm test`            | Check the build for search engines and AI agents          |
| `pnpm test:lighthouse` | Score the build with Lighthouse                           |
| `pnpm commit`          | Write a Conventional Commit with commitizen               |

Both tests run against the last `pnpm build`. Lighthouse needs Chrome; set `CHROME_PATH` if it is not in the usual place. Low accessibility, best practices or SEO scores fail the check, and a low performance score only warns, because timings vary on shared machines.

Lefthook lints and formats staged files on commit, and checks the message with commitlint.

## Languages

The text is in `messages/`, one file per language. [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) turns it into `src/paraglide` when the dev server or a build runs, and gives each language its own URLs.

## Deployment

GitHub Actions deploys the site to Cloudflare Workers ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)):

- Pull requests run lint, format check, build, typecheck, knip, both tests and a deploy dry run. They never receive secrets.
- Pushes to `main` run the same checks, then deploy the build that passed them.

### First deploy

The site is served at `https://lucasbozzo.com`, set under `worker.domains` in `cloudflare.config.ts`. The first deploy creates the Worker and points the domain at it, so run it by hand:

1. Check that `lucasbozzo.com` is an active domain in the Cloudflare account that will hold the Worker. The deploy fails if it is in another account.
2. In the dashboard, under the domain's **DNS** > **Records**, check that nothing else uses `lucasbozzo.com`. The deploy cannot replace a record that Cloudflare Pages manages: delete it, then remove the domain from the Pages project. The previous site is offline until the deploy finishes.
3. Fill in `.env` as [`.env.example`](../.env.example) explains. The first deploy fails without the secrets that `worker.env` declares.
4. In a terminal, run `pnpm exec cf auth login`, `pnpm build`, then `pnpm exec cf deploy --prebuilt --secrets-file .env`.
5. Open `https://lucasbozzo.com` and check the site.

To send `http://` visitors to `https://`, turn on **Always Use HTTPS** in the dashboard, under **SSL/TLS** > **Edge Certificates**.

To send `www.lucasbozzo.com` to the main address, in the dashboard:

1. Under **DNS** > **Records**, add a proxied `A` record named `www` that points to `192.0.2.0`, a placeholder address.
2. Under **Rules**, create the redirect rule [Redirect from WWW to root](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/), with the request URL `http*://www.lucasbozzo.com/*`, the target URL `https://lucasbozzo.com/${2}`, status code 301 and the query string preserved.

### Deploys from GitHub

The deploy job reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from the secrets of the `production` environment on GitHub. The token needs the Workers `Editor` role on the `lucasbozzo` Worker. According to Cloudflare, that is enough while `worker.domains` stays the same. If a deploy fails on the custom domain, or to change `worker.domains`, add `Zone` > `Workers Routes` > `Write` for `lucasbozzo.com` only.

### Worker secrets

Secrets the site reads at runtime live on the Worker, not on GitHub. Deploys keep them.

1. Declare the name in `cloudflare.config.ts`, under `worker.env`: `MY_SECRET: bindings.secret()`, with `bindings` imported from `cf/config`.
2. For local development, put the value in `.env`, which Git ignores.
3. Before pushing the code that needs it, set the value on the Worker. The command asks for it without showing it:

```bash
pnpm exec cf workers secrets update MY_SECRET --type secret_text --worker lucasbozzo
```

If the Worker does not exist yet, build it and upload the secrets with the first deploy: `pnpm build`, then `pnpm exec cf deploy --prebuilt --secrets-file <file>`. Use a file that holds only Worker secrets.

Public values also go under `worker.env`. For other bindings, see the [Cloudflare config reference](https://developers.cloudflare.com/cf/projects/cloudflare-config/).
