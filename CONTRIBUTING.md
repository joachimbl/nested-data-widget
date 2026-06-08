# Contributing

Thanks for considering a contribution!

## Ground rules

- **One file.** The component lives in `src/components/multi-widget.tsx`. Don't split it without a strong reason.
- **No new runtime deps.** Peers are `react`, `embla-carousel-react`, `lucide-react`. Anything else needs discussion in an issue first.
- **Tailwind only for styling.** No CSS-in-JS, no `.css` modules in the component.
- **Keep it stateless about selection.** Drill-down state lives in the caller.

## Local setup

```bash
bun install
bun run dev
bun run lint
bun run build
```

## Submitting a PR

1. Fork & branch from `main`.
2. Add or update a demo route under `src/routes/demo.*.tsx` if your change is user-visible.
3. Run `bun run lint` and `bun run build` before pushing.
4. Open a PR with a short description and a screenshot / GIF for visual changes.

## Reporting bugs

Open an issue with:
- the stack you're using (Next, Vite, etc.)
- a minimal repro (CodeSandbox or a snippet)
- expected vs actual behaviour
