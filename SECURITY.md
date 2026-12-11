# Security

This app is a static PWA. It does not send food or meal data to a server.

- State is stored only in `localStorage` under `phase-ii-plan:v1`.
- Stored JSON is schema-checked on load and save. Unknown tabs, filters and panes fall back to defaults. Recipe ids and
  start dates are validated. Check ids must match `^[a-z0-9-]+$`, are length-limited and capped, and prototype keys are
  dropped.
- All text is rendered by React. There is no `dangerouslySetInnerHTML`, `eval` or dynamic script loading.
- External links are fixed `https://` constants and use `rel="noreferrer noopener"`. A test enforces `https://`.
- Production HTML sets a restrictive Content-Security-Policy. `connect-src` allows `ws:` / `wss:` for local Vite only.
- No analytics, no auth, no environment secrets.
- Dependencies are audited with `npm audit` in CI and monitored by Dependabot.

Report issues by opening a GitHub issue on the repo you publish this to.
