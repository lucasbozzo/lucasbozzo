<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `pnpm exec intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `pnpm exec intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

## Package manager

- Use `pnpm` only; `npm install` fails by design. pnpm also provides the pinned Node.js version (`devEngines` in `package.json`).

## Linting and formatting

- After making code changes, run `pnpm exec oxlint --fix`, then run `pnpm exec oxfmt`.
- Before finishing, run `pnpm exec oxlint --deny-warnings --format=agent` and `pnpm typecheck`.
- Also run `pnpm knip`, after `pnpm build`, which generates `src/paraglide`. It fails on unused files, exports and dependencies: remove them, or declare a real entry point in `knip.jsonc`. Components in `src/components/ui` may stay unused.
- Oxfmt owns formatting, including import and Tailwind class order. Do not hand-format or run Prettier.

## Tailwind classes

Oxlint checks classes with `@shadcn/lint`. This site does not use shadcn/ui; the rules apply to its own theme and components.

- Use the theme in `src/styles.css`. When a value outside it repeats, name it there; when the design needs it only once, allow that exact class in `oxlint.config.ts`. Bracket values are fine for layout, such as widths and margins.
- From outside, pass a component in `src/components/ui` only layout classes. If its look must differ, give it a prop.
- Write classes as complete strings, so Tailwind and the linter can read them.

## UI components

- Before using ui-sdk (`@ui-sdk/react`, `@ui-sdk/core`), follow the `ui-sdk` skill if it is installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`.
- To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## Components and blocks

- A **component** is agnostic: it takes everything through props, works with any content in any layout, and knows nothing about this site's messages, routes or data. It lives in `src/components/ui`.
- A **block** arranges components for this site. It may use messages, routes, data and layout assumptions. [Where code lives](#where-code-lives) decides its folder.
- Think component first: build a block from existing components, then ui-sdk, and only then from raw HTML.
- Start every new pattern as a block. Promote it to a component once a second, different use needs the same thing, and strip out what is specific to this site as you move it.

## JSX and hooks

- JSX is a representation of state: a component calls hooks, derives values, and returns markup.
- State lives in hooks. A lone `useState` or `useReducer` can sit in the component that uses it. Once it comes with an Effect, a subscription, storage or transition logic, move it all into a custom hook, named for its purpose (`useTheme`, `useCurrentSecond`).
- Only functions that call hooks start with `use`.

## Where code lives

Code sits in one of three layers. Each layer may import only from the layers below it, and lint enforces that:

1. **App**, `src/routes`: pages, the layout around them, and whatever combines several features, such as the page's metadata. Files that are not pages go in a folder that starts with `-`, such as `-home/`, because the router turns every other file into a page.
2. **Features**, `src/features/<name>`: most code. A feature is one thing the site does or shows, such as `theme` or `world-clock`, and works without the other features.
3. **Shared**: code without a feature, in `src/components/ui`, `src/hooks`, `src/lib`, `src/types` and `src/utils`.

**Colocate** all code, whatever its kind, at the closest place that covers everything that imports it:

- Used by one feature: in that feature.
- Used by one route: in that route's `-` folder.
- Used by several features, or by a feature and a route that does not get it from the feature: promote it to shared.
- Two features that need each other: combine them in a route and pass props or `children`, or merge them if they are really one.

When a change adds or removes an importer, move the code in the same change.

Inside a feature, group files by kind, and create only the folders it needs:

- `components`: its blocks.
- `hooks`: custom hooks, one per file, named after the hook: `useTheme` is in `use-theme.ts`.
- `api`: requests and server functions.
- `stores`: state that lives outside React.
- `data`: content of the site.
- `utils`: plain functions without state or requests, for formatting, parsing and platform workarounds.
- `lib`: other modules, such as an animation.
- `types`: types that several of its files use.

Import a feature's own files by relative path and everything else through `#/`. Import each file directly instead of adding an `index.ts` that re-exports, which can stop Vite from dropping unused code.

## Comments

JSDoc is the only comment in TypeScript, and it documents a declaration's **contract**: what someone needs to use it without opening it. Editors show it wherever the name is used.

- Write it directly above a function, type, property or module-level variable.
- Document a declaration when its contract holds more than its name and types: units, formats, limits, side effects, what an empty result means, how it fails, when to leave a prop out. When the name and types say it all, they are the documentation.
- Put the reason behind surprising code into the code: a clearer name, a named constant, or a small function whose contract states it. Inside a function body, the names do the explaining.

For example, the invisible character before a link's arrow became a constant in `Link.tsx`:

```ts
/** Keeps what follows it on the same line as the word before it. */
const WORD_JOINER = '\u2060'
```

### Writing JSDoc

- Open with one sentence that makes sense alone in an editor hover. Functions, hooks and components start with a verb ("Reads…", "Shows…"), booleans with "Whether", and other values and types with a noun phrase.
- Document a prop on its own line in the props type, where the hover finds it from JSX. The component's JSDoc says what the component is for.
- Document what a hook returns on the members of its return type or of the returned object, where it reaches the caller.
- Leave types to TypeScript, and add a tag only for what the summary cannot carry:
  - `@param name - …` and `@returns`: a constraint or meaning that the signature does not show.
  - `@default`: the default of an optional prop in `src/components/ui`.
  - `@throws`: an error that the caller should handle.
  - `@deprecated`: what to use instead.
  - `{@link name}` for related code, and `@see` with a URL for a specification or source.

When a change alters behaviour, search for comments that describe the old behaviour, also in other files, and update them in the same change.

## State

Give each piece of state one owner. Take the first that fits:

1. **Derived**: computable from props or other state. Compute it during render; React Compiler memoizes it.
2. **Server data**: load it in the route `loader` through a server function. It is a cache, so read it with `Route.useLoaderData()`, and call `router.invalidate()` after a mutation.
3. **URL**: anything a reload, shared link or back button should restore, such as filters, tabs and pages. Declare it with `validateSearch` and read it with `Route.useSearch()`.
4. **Browser**: storage, media queries, the clock. Subscribe with `useSyncExternalStore`, as `useTheme` does.
5. **Local**: everything else, in the component that uses it. When siblings need it, lift it to their closest common parent.

Shape and updates:

- Store what the user chose, as an ID, and derive the rest from it. A selected item that no longer exists then resolves to nothing by itself.
- Model exclusive situations as one status (`'idle' | 'sending' | 'sent'`), so contradictions cannot be represented.
- Update state in the event handler that caused the change. Effects are for synchronizing with something outside React.
- To reset a component's state when its subject changes, give it a `key`.
- To avoid passing props through many layers, pass JSX as `children` first, then use a context placed close to its consumers. Ask before adding a state or data-fetching library.
- When the server and browser render different values, React keeps the server's text under `suppressHydrationWarning`. Replace the element after hydration with a `key` from `useHydrationKey()`, as `WorldClock.tsx` does.

## Dev server

- `pnpm dev` serves the app at `https://lucasbozzo.localhost` through portless. Linked Git worktrees get their own subdomain, so read the URL from the terminal output or `pnpm exec portless list`.

## Commits

- Use Conventional Commits; commitlint rejects anything else. Pass the message with `git commit -m`, because plain `git commit` opens an interactive prompt.
