---
applyTo: "app/**,components/**"
---

# UI implementation

- Build all app-owned UI with the shadcn/ui components installed in this project. Compose existing primitives; do not create custom reusable components unless a required interaction or presentation cannot be implemented with shadcn/ui.
- Before adding or building a component, check `components/ui` and the shadcn registry. Prefer adding the official shadcn/ui component with the CLI over recreating it. Do not select a third-party registry without the user's direction.
- Before using shadcn/ui, read `.agents/skills/shadcn/SKILL.md` and follow its current workflow and relevant rules. Consult the current component docs with `npx shadcn@latest docs <component>` instead of relying on remembered APIs.
- Follow this project's `components.json`: use the configured aliases (`@/components/ui`, `@/lib/utils`), Lucide icons, and the project's existing shadcn style and theme. Check `npx shadcn@latest info` for the current component base and project context before relying on base-specific APIs.
- Use semantic theme tokens and built-in component variants. Follow the skill's guidance for composition, forms, accessibility, icons, and Tailwind styling.
- Keep custom JSX to semantic structure and page-specific composition around shadcn components. Preserve framework or provider components only where needed for their integration; do not use them to replace app-owned shadcn UI.
