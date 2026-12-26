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
- Oxfmt owns formatting, including import and Tailwind class order. Do not hand-format or run Prettier.

## UI components

- Before using ui-sdk (`@ui-sdk/react`, `@ui-sdk/core`), follow the `ui-sdk` skill if it is installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`.
- To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## Dev server

- `pnpm dev` serves the app at `https://lucasbozzo.localhost` through portless. Linked Git worktrees get their own subdomain, so read the URL from the terminal output or `pnpm exec portless list`.

## Commits

- Use Conventional Commits; commitlint rejects anything else. Pass the message with `git commit -m`, because plain `git commit` opens an interactive prompt.
