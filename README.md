# MultiWidget

> A reusable React carousel widget shell with drill-down navigation, sticky per-slide chrome, and hero / inline / full-page modes. **One file. Three deps.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![React 18+](https://img.shields.io/badge/React-18%2B-61dafb)](https://react.dev)
[![Stack: any](https://img.shields.io/badge/Stack-Next%20%7C%20Vite%20%7C%20Remix%20%7C%20TanStack%20%7C%20Astro%20%7C%20Inertia-blueviolet)](#stack-compatibility)

MultiWidget is a small, drop-in React component for building rich **drill-down explorers** — think Apple-Wallet-style cards, dashboard widgets, settings panels, finance flows, recipe browsers, anything that benefits from horizontal swipeable slides with a "back" button.

You bring the data and the slide content. The component handles the carousel, the layout (inline / full-page / hero band), the responsive widths, and the chrome (back arrow, edit button, tab titles).

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Overview    │  │  List        │  │  Detail      │
│  (dark)      │→ │  pick one    │→ │  drilled-in  │
└──────────────┘  └──────────────┘  └──────────────┘
                                    ↑ hasSelection=true, onPrev walks back
```

## Live demos

- **Inline** — widget in the middle of a page
- **Full-page** — widget fills the viewport
- **Hero** — widget as a full-bleed coloured band
- **Responsive** — full width on mobile, 50% on small tablet, defined sizes on desktop
- **Levels** — 2 to 5 drill-down levels, scale by adding state
- **Playground** — paste bullet text, see it as a drill-down

## Install

The component is a single file: `src/components/multi-widget.tsx`. You can either copy it in (recommended — it's tiny) or vendor it via your package manager.

```bash
# 1. Install peer deps
bun add react embla-carousel-react lucide-react
# or
npm install react embla-carousel-react lucide-react
# or
pnpm add react embla-carousel-react lucide-react
# or
yarn add react embla-carousel-react lucide-react

# 2. Copy the component into your project
curl -o src/components/multi-widget.tsx \
  https://raw.githubusercontent.com/joachimblicher/multi-widget/main/src/components/multi-widget.tsx
```

Tailwind CSS v3 or v4 is required for styling (all classes are utility classes).

## Usage

```tsx
import { MultiWidget } from "@/components/multi-widget";

<MultiWidget
  eyebrow="Inbox"
  title="Today"
  hasSelection={false}
  onPrev={() => {}}
  slides={[
    { key: "a", tabTitle: "One",   content: <div className="p-4">Slide A</div> },
    { key: "b", tabTitle: "Two",   content: <div className="p-4">Slide B</div> },
    { key: "c", tabTitle: "Three", content: <div className="p-4">Slide C</div> },
  ]}
/>
```

### Drill-down

The widget is **stateless** about selection. You own the state and rebuild the `slides` array.

```tsx
const [selected, setSelected] = useState<Item | null>(null);

const slides = [
  { key: "overview", variant: "dark", content: <Overview /> },
  { key: "list",     content: <List onPick={setSelected} /> },
  ...(selected ? [{ key: selected.id, wide: true, content: <Detail item={selected} /> }] : []),
];

<MultiWidget
  slides={slides}
  hasSelection={selected !== null}
  onPrev={() => setSelected(null)}
/>
```

Need more depth? Add one `useState` and one conditional slide per level. The repo has a 2-to-5 level example.

## Props

| Prop           | Type                       | Default       | Description                                              |
| -------------- | -------------------------- | ------------- | -------------------------------------------------------- |
| `eyebrow`      | `string`                   | —             | Small uppercase label above the title.                   |
| `title`        | `string`                   | —             | Large widget title.                                      |
| `slides`       | `MultiWidgetSlide[]`       | —             | The slides shown left-to-right.                          |
| `hasSelection` | `boolean`                  | —             | True when drilled in. Drives blur + prev behaviour.      |
| `onPrev`       | `() => void`               | —             | Walk one step back in caller-owned selection.            |
| `fullHeight`   | `boolean`                  | `false`       | Fill parent height instead of 440px card.                |
| `showOverview` | `boolean`                  | `true`        | Show or hide the dark first slide.                       |
| `hero`         | `boolean`                  | `false`       | Render as a full-bleed coloured band.                    |
| `heroBg`       | `string`                   | `bg-slate-900`| Tailwind class for the hero band background.             |
| `mobileHeader` | `ReactNode`                | —             | Content shown above the carousel on mobile only.         |

### Per-slide options

```ts
type MultiWidgetSlide = {
  key: string;
  content: React.ReactNode;
  tabTitle?: string;
  onBack?: () => void;
  onEdit?: () => void;
  editLabel?: string;
  variant?: "default" | "dark";
  size?: "1/4" | "1/3" | "1/2" | "2/3" | "3/4" | "full";
  wide?: boolean;          // shortcut for size: "2/3"
  hideOnNarrow?: boolean;  // hide on small containers
};
```

## Stack compatibility

MultiWidget is a plain React 18/19 component with no framework lock-in. It works in any setup that can render React + Tailwind:

| Stack                            | Works | Notes                                                 |
| -------------------------------- | :---: | ----------------------------------------------------- |
| **Next.js** (App or Pages router)| ✅    | Mark the file `"use client"` if you're in App router. |
| **Vite + React**                 | ✅    | Drop-in.                                              |
| **TanStack Start**               | ✅    | Drop-in. This repo is built with it.                  |
| **Remix**                        | ✅    | Client component — Embla is browser-only.             |
| **Astro**                        | ✅    | Use as a React island (`client:load` / `client:visible`). |
| **Laravel + Inertia (React)**    | ✅    | Drop into any Inertia page component.                 |
| **Laravel + Livewire / Blade**   | ⚠️    | Needs a React island wrapper (e.g. `wire-elements/react`). |
| **Vue / Svelte / Angular**       | ❌    | Would need to be rewritten — port the Embla wiring.   |

The only hard requirements are **React 18+** and **Tailwind CSS**.

## Develop locally

```bash
bun install
bun run dev      # http://localhost:5173
bun run build
bun run lint
```

## Contributing

PRs welcome. Keep the component to a single file and avoid adding runtime dependencies. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © Contributors
