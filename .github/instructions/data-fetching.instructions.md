---
applyTo: "app/**,components/**,data/**"
---

# Data fetching

- Fetch application data only in Next.js Server Components. Do not fetch data from Client Components, effects, client-side hooks, browser requests, Route Handlers, or Server Actions.
- Keep database access in helper functions under the project-root `data/` directory. Server Components should call these helpers and render their results.
- Data helpers should wrap the Drizzle ORM queries for their respective operations. Keep Drizzle imports, query construction, and raw SQL out of Server Components and UI components.
- When a Client Component needs server-fetched data for interactivity or display, pass the required serializable data to it as props from a Server Component. Do not fetch again on the client.
- Keep database helpers server-only; never import them into Client Components or expose database credentials or query details to the browser.
