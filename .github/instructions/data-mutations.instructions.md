---
applyTo: "app/**,components/**,data/**"
---

# Data mutations

- Perform all application data mutations through Next.js Server Actions. Do not mutate data from Client Components, effects, client-side hooks, browser requests, or Route Handlers.
- Define Server Actions in server-only modules and call them from Client Components. Keep each action's arguments explicitly and strictly typed; do not use `FormData` as an action argument.
- Validate every value received by a Server Action with a Zod schema before using it. Treat all action arguments as untrusted client input.
- Keep Server Actions focused on input validation, authorization, orchestration, and returning results. They must call database helper functions in the project-root `data/` directory for database operations.
- Database helpers in `data/` must wrap Drizzle ORM queries. Keep Drizzle imports, query construction, and raw SQL out of Server Actions and UI components; Server Actions must not execute raw SQL or interact with Drizzle directly.
- Keep database helpers server-only; never import them into Client Components or expose database credentials or query details to the browser.
