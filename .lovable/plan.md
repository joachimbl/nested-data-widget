## Short answer

No — the widget itself is light. Its actual runtime deps are just:

- `react` / `react-dom`
- `embla-carousel-react` (the slide carousel)
- `lucide-react` (two icons; could even be inlined as SVG)
- `leaflet` + `react-leaflet` (only for the map demo)

Everything else in `package.json` comes from the shadcn/ui starter and the docs/demo site (Radix primitives, recharts, react-hook-form, date-fns, vaul, cmdk, input-otp, embla, sonner, framer-motion, etc.). They don't get bundled into a consumer's app when they import `MultiWidget` — tree-shaking drops them. But they do bloat `node_modules`, install time, and the impression the repo gives.

## Two ways to address this

### Option A — Clean up the repo (recommended, low risk)
Remove the shadcn/Radix packages and `src/components/ui/*` files that are not referenced anywhere by the widget, demos, or docs layout. Keep only what's actually used.

Likely safe to remove (pending a usage scan):
- Most `@radix-ui/react-*` not referenced by used UI primitives
- `recharts`, `react-day-picker`, `react-hook-form`, `@hookform/resolvers`, `zod` (if no form/validation in demos), `date-fns`, `cmdk`, `input-otp`, `vaul`, `embla-carousel-react` (if only the widget uses it, keep it), `react-resizable-panels`, `@hugeicons/*`, `framer-motion` (unless used), `sonner` (toaster), `tw-animate-css`
- Matching `src/components/ui/*.tsx` files

Keep: tanstack stack, tailwind, clsx, tailwind-merge, class-variance-authority, lucide-react, leaflet/react-leaflet, embla-carousel-react, react/react-dom.

Deliverable: trimmed `package.json` + removed unused `src/components/ui/*` files. Build still passes, demos still work.

### Option B — Split into library vs demo (bigger change)
Restructure into a `packages/widget` (publishable, ~3 deps) + `apps/docs` (the current site with all the shadcn stuff). This is a real monorepo change and only worth it if you actually plan to publish to npm.

## Recommendation

Go with Option A now. It's a contained cleanup that makes the repo honestly reflect a lightweight library without restructuring. If/when you publish to npm, do Option B.

## Question before I start

Which path do you want — Option A (trim unused deps in place) or Option B (split into library + demo workspace)?
