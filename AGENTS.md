# M2-UDIS v1.0 Repository Directive (`M2-PRJ-M2CC-WEB`)

- **Standard:** `M2-UDIS v1.0` (`M2-ORG-001` / `M2CC`)
- **Organization:** M2 Creative & Consulting (`https://m2creativeconsultancy.com`)
- **Contact:** `consulting@m2creativeconsultancy.com`
- **Source of Truth:** Read organization & brand config from `m2.identity.json` and `src/lib/company.ts`; read route registry from `src/lib/routes.ts` and editorial items from `src/lib/editorial.ts`.
- **Visual System:** Dark Obsidian (`#09090b` / `#141417`) and M2 Gold (`#C9A84C` / `#b78327`). Preserve `MainLayout` / `InteriorPage` and `Footer` attribution.
- **Tech Stack:** Next.js 16 + React 19 + TypeScript + Tailwind v4. Use `npm` only. Never introduce Supabase or placeholder credentials.
- **Quality Gate:** Run `npm run verify` (`typecheck`, `lint`, `test`, `build`, `verify-routes`) after edits and never report checks as passing unless executed after the final edit.
