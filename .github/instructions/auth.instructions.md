---
applyTo: "**/*"
---

# Authentication

- Clerk is the sole authentication and authorization provider for this app. Do not introduce another auth provider, identity or session system, custom credential flow, or app-owned substitute for Clerk authentication.
- Before generating or modifying any Clerk-related code, refer to `.agents/skills/clerk-nextjs-patterns/SKILL.md` and follow its guidance for the installed SDK version. Consult its relevant reference files for route protection, Server Actions, API routes, server/client APIs, and caching.
- Keep Clerk middleware configuration aligned with the skill, and enforce protection at each protected page, Route Handler, and Server Function rather than relying on middleware alone.
- App data may reference Clerk user IDs, but app storage must not become an alternative source of authentication or session state.
