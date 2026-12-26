# Lucas Bozzo

My personal site, built with TanStack Start and deployed to Cloudflare Workers.

# Getting Started

To run this application:

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs behind [portless](https://portless.sh) at `https://lucasbozzo.localhost`. Use `PORTLESS=0 pnpm dev` to run Vite directly.

This project only supports pnpm. The pnpm and Node.js versions are pinned under `devEngines` in `package.json`, and pnpm downloads both.

## Tooling

| Command          | What it does                                            |
| ---------------- | ------------------------------------------------------- |
| `pnpm lint`      | Lint with oxlint (`pnpm lint:fix` applies fixes)        |
| `pnpm format`    | Format with oxfmt, sorting imports and Tailwind classes |
| `pnpm typecheck` | Type-check with TypeScript                              |
| `pnpm commit`    | Write a Conventional Commit with commitizen             |

Lefthook lints and formats staged files on commit, and checks the message with commitlint.

# Building For Production

To build this application for production:

```bash
pnpm build
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

### Removing Tailwind CSS

If you prefer not to use Tailwind CSS:

1. Replace the Tailwind import in `src/styles.css` with your own styles
2. Remove `tailwindcss()` from the plugins array in `vite.config.ts`
3. Remove `@tailwindcss/vite` and `tailwindcss` from `package.json`

## Deployment

GitHub Actions deploys the site to Cloudflare Workers ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):

- Pull requests run lint, format check, build, typecheck and a deploy dry run. They never receive secrets.
- Pushes to `main` run the same checks, then deploy the build that passed them.

### First deploy

The site is served at `https://lucasbozzo.com`, set under `worker.domains` in `cloudflare.config.ts`. The first deploy creates the Worker and points the domain at it, so run it by hand:

1. Check that `lucasbozzo.com` is an active domain in the Cloudflare account that will hold the Worker. The deploy fails if it is in another account.
2. In the dashboard, under the domain's **DNS** > **Records**, check that nothing else uses `lucasbozzo.com`. The deploy cannot replace a record that Cloudflare Pages manages: delete it, then remove the domain from the Pages project. The previous site is offline until the deploy finishes.
3. In a terminal, run `pnpm exec cf auth login`, then `pnpm run deploy`. If `worker.env` declares secrets, use the commands under [Worker secrets](#worker-secrets) instead, because a deploy fails without them.
4. Open `https://lucasbozzo.com` and check the site.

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

# Paraglide i18n

This add-on wires up ParaglideJS for localized routing and message formatting.

- Messages live in `messages/`.
- URLs are localized through the Paraglide Vite plugin and router `rewrite` hooks.
- Run the dev server or build to regenerate the `src/paraglide` outputs.

## Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routing. Routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from '@tanstack/react-router'
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you render `{children}` in the `shellComponent`.

Here is an example layout that includes a header:

```tsx
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Lucas Bozzo' },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  ),
})
```

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).

## Server Functions

TanStack Start provides server functions that allow you to write server-side code that seamlessly integrates with your client components.

```tsx
import { createServerFn } from '@tanstack/react-start'

const getServerTime = createServerFn({
  method: 'GET',
}).handler(async () => {
  return new Date().toISOString()
})

// Use in a component
function MyComponent() {
  const [time, setTime] = useState('')

  useEffect(() => {
    getServerTime().then(setTime)
  }, [])

  return <div>Server time: {time}</div>
}
```

## API Routes

You can create API routes by using the `server` property in your route definitions:

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'

export const Route = createFileRoute('/api/hello')({
  server: {
    handlers: {
      GET: () => json({ message: 'Hello, World!' }),
    },
  },
})
```

## Data Fetching

There are multiple ways to fetch data in your application. You can use TanStack Query to fetch data from a server. But you can also use the `loader` functionality built into TanStack Router to load the data for a route before it's rendered.

For example:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/people')({
  loader: async () => {
    const response = await fetch('https://swapi.dev/api/people')
    return response.json()
  },
  component: PeopleComponent,
})

function PeopleComponent() {
  const data = Route.useLoaderData()
  return (
    <ul>
      {data.results.map((person) => (
        <li key={person.name}>{person.name}</li>
      ))}
    </ul>
  )
}
```

Loaders simplify your data fetching logic dramatically. Check out more information in the [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters).

# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).

For TanStack Start specific documentation, visit [TanStack Start](https://tanstack.com/start).
