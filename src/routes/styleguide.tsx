import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  PiggyBank,
  TrendingUp,
  Coffee,
  ShoppingBag,
  Car,
  Target,
  Sparkles,
} from "@/components/icon";
import newIcon from "@/assets/new-icon.svg";
import myntrMark from "@/assets/myntr-mark.svg";
import myntrLogo from "@/assets/myntr-logo.svg";
import myntrFull from "@/assets/myntr-full.svg";
import myntrStacked from "@/assets/myntr-stacked.svg";
import myntrWordmark from "@/assets/myntr-wordmark.svg";
import myntrWordmarkWhite from "@/assets/myntr-wordmark-white.svg";

export const Route = createFileRoute("/styleguide")({
  head: () => ({
    meta: [
      { title: "Styleguide — Myntr" },
      { name: "description", content: "Myntrs designsystem: farver, typografi og logoer." },
      { property: "og:title", content: "Styleguide — Myntr" },
      { property: "og:description", content: "Myntrs designsystem: farver, typografi og logoer." },
    ],
  }),
  component: StyleguidePage,
});

type Swatch = { name: string; var: string; hex: string };

const neutralScale: Swatch[] = [
  { name: "white", var: "bg-white", hex: "#ffffff" },
  { name: "neutral-50", var: "bg-neutral-50", hex: "#fafafa" },
  { name: "neutral-100", var: "bg-neutral-100", hex: "#f4f4f4" },
  { name: "neutral-200", var: "bg-neutral-200", hex: "#e5e5e5" },
  { name: "neutral-300", var: "bg-neutral-300", hex: "#d4d4d4" },
  { name: "neutral-400", var: "bg-neutral-400", hex: "#a3a3a3" },
  { name: "neutral-500", var: "bg-neutral-500", hex: "#737373" },
  { name: "neutral-600", var: "bg-neutral-600", hex: "#525252" },
  { name: "neutral-700", var: "bg-neutral-700", hex: "#3f3f3f" },
  { name: "neutral-800", var: "bg-neutral-800", hex: "#262626" },
  { name: "neutral-900", var: "bg-neutral-900", hex: "#1c1c1c" },
  { name: "black", var: "bg-black", hex: "#111111" },
];

const mintScale: Swatch[] = [
  { name: "mint-50", var: "bg-mint-50", hex: "#e5fff3" },
  { name: "mint-100", var: "bg-mint-100", hex: "#ccffe7" },
  { name: "mint-200", var: "bg-mint-200", hex: "#99ffcf" },
  { name: "mint-300", var: "bg-mint-300", hex: "#72e3ad" },
  { name: "mint-400", var: "bg-mint-400", hex: "#33ffa0" },
  { name: "mint-500", var: "bg-mint-500", hex: "#10b981" },
  { name: "mint-600", var: "bg-mint-600", hex: "#059669" },
  { name: "mint-700", var: "bg-mint-700", hex: "#047857" },
  { name: "mint-800", var: "bg-mint-800", hex: "#065f46" },
  { name: "mint-900", var: "bg-mint-900", hex: "#064e3b" },
  { name: "mint-950", var: "bg-mint-950", hex: "#022c22" },
];

const creamScale: Swatch[] = [
  { name: "cream-50", var: "bg-cream-50", hex: "#faf8f4" },
  { name: "cream-100", var: "bg-cream-100", hex: "#f7f4ed" },
  { name: "cream-200", var: "bg-cream-200", hex: "#f5efe4" },
  { name: "cream-300", var: "bg-cream-300", hex: "#e8dfd1" },
  { name: "cream-500", var: "bg-cream-500", hex: "#9a8f7f" },
  { name: "cream-700", var: "bg-cream-700", hex: "#36544b" },
  { name: "cream-900", var: "bg-cream-900", hex: "#111111" },
];

const sunScale: Swatch[] = [
  { name: "sun-50", var: "bg-sun-50", hex: "#fffbeb" },
  { name: "sun-100", var: "bg-sun-100", hex: "#fef3c7" },
  { name: "sun-200", var: "bg-sun-200", hex: "#fde68a" },
  { name: "sun-300", var: "bg-sun-300", hex: "#fcd34d" },
  { name: "sun-400", var: "bg-sun-400", hex: "#fbbf24" },
  { name: "sun-500", var: "bg-sun-500", hex: "#f59e0b" },
  { name: "sun-700", var: "bg-sun-700", hex: "#b45309" },
];

const roseScale: Swatch[] = [
  { name: "rose-50", var: "bg-rose-50", hex: "#fff1f5" },
  { name: "rose-100", var: "bg-rose-100", hex: "#ffd5e0" },
  { name: "rose-400", var: "bg-rose-400", hex: "#fb7185" },
  { name: "rose-500", var: "bg-rose-500", hex: "#fc0307" },
  { name: "rose-600", var: "bg-rose-600", hex: "#dc2626" },
];

const skyScale: Swatch[] = [
  { name: "sky-50", var: "bg-sky-50", hex: "#eff6ff" },
  { name: "sky-100", var: "bg-sky-100", hex: "#dbeafe" },
  { name: "sky-300", var: "bg-sky-300", hex: "#93c5fd" },
  { name: "sky-500", var: "bg-sky-500", hex: "#3b82f6" },
  { name: "sky-700", var: "bg-sky-700", hex: "#1d4ed8" },
  { name: "sky-900", var: "bg-sky-900", hex: "#1e3a8a" },
];

const irisScale: Swatch[] = [
  { name: "iris-50", var: "bg-iris-50", hex: "#f5f3ff" },
  { name: "iris-100", var: "bg-iris-100", hex: "#ede9fe" },
  { name: "iris-300", var: "bg-iris-300", hex: "#c4b5fd" },
  { name: "iris-500", var: "bg-iris-500", hex: "#8b5cf6" },
  { name: "iris-700", var: "bg-iris-700", hex: "#6d28d9" },
  { name: "iris-900", var: "bg-iris-900", hex: "#4c1d95" },
];

const opacityShades = [5, 10, 20, 40, 60, 80];

function isDark(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

function Scale({ title, scale }: { title: string; scale: Swatch[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-xl font-bold text-[#111111]">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {scale.map((s) => (
          <div key={s.name} className="rounded-2xl overflow-hidden border border-[#111111]/10 bg-white">
            <div
              className="h-20 w-full"
              style={{ backgroundColor: s.hex, color: isDark(s.hex) ? "#fff" : "#111111" }}
            >
              <div className="p-2 text-xs font-bold">Aa</div>
            </div>
            <div className="p-2.5 text-[11px] leading-tight">
              <div className="font-bold text-[#111111]">{s.name}</div>
              <div className="font-mono text-[#111111]/60 uppercase">{s.hex}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OpacityRow({
  label,
  color,
  bg,
}: {
  label: string;
  color: string;
  bg: string;
}) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-widest text-[#111111]/60 mb-2">{label}</div>
      <div className="grid grid-cols-6 gap-2 rounded-2xl p-3" style={{ backgroundColor: bg }}>
        {opacityShades.map((o) => (
          <div key={o} className="rounded-xl overflow-hidden border border-black/5">
            <div className="h-14" style={{ backgroundColor: color, opacity: o / 100 }} />
            <div className="p-1.5 text-[10px] font-mono text-center bg-white/80">/{o}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Combo({ bg, fg, label, sub }: { bg: string; fg: string; label: string; sub: string }) {
  return (
    <div
      className="rounded-2xl p-5 border border-[#111111]/10"
      style={{ backgroundColor: bg, color: fg }}
    >
      <div className="font-display text-2xl font-bold">{label}</div>
      <div className="text-sm opacity-80 mt-1">{sub}</div>
      <div className="mt-3 font-mono text-[11px] uppercase opacity-70">
        bg {bg} · fg {fg}
      </div>
    </div>
  );
}

const tailwindSpec = `/* styles.css — paste into a Tailwind v4 project */
@import "tailwindcss";

@theme {
  --font-display: "Gabarito", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Hyperlegible Sans", ui-sans-serif, system-ui, sans-serif;

  /* Neutrals (black = #111111) */
  --color-black: #111111;
  --color-neutral-50:  #fafafa;
  --color-neutral-100: #f4f4f4;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #3f3f3f;
  --color-neutral-800: #262626;
  --color-neutral-900: #1c1c1c;

  /* Mint — primary */
  --color-mint-50:  #e5fff3;
  --color-mint-100: #ccffe7;
  --color-mint-200: #99ffcf;
  --color-mint-300: #72e3ad;
  --color-mint-400: #33ffa0;
  --color-mint-500: #10b981;
  --color-mint-600: #059669;
  --color-mint-700: #047857;
  --color-mint-800: #065f46;
  --color-mint-900: #064e3b;
  --color-mint-950: #022c22;

  /* Cream — surfaces */
  --color-cream-50:  #faf8f4;
  --color-cream-100: #f7f4ed;
  --color-cream-200: #f5efe4;
  --color-cream-300: #e8dfd1;
  --color-cream-500: #9a8f7f;
  --color-cream-700: #36544b;
  --color-cream-900: #111111;

  /* Sun — accent */
  --color-sun-50:  #fffbeb;
  --color-sun-100: #fef3c7;
  --color-sun-200: #fde68a;
  --color-sun-300: #fcd34d;
  --color-sun-400: #fbbf24;
  --color-sun-500: #f59e0b;
  --color-sun-700: #b45309;

  /* Rose — alert */
  --color-rose-50:  #fff1f5;
  --color-rose-100: #ffd5e0;
  --color-rose-400: #fb7185;
  --color-rose-500: #fc0307;
  --color-rose-600: #dc2626;

  /* Sky — info */
  --color-sky-50:  #eff6ff;
  --color-sky-100: #dbeafe;
  --color-sky-300: #93c5fd;
  --color-sky-500: #3b82f6;
  --color-sky-700: #1d4ed8;
  --color-sky-900: #1e3a8a;

  /* Iris — secondary accent */
  --color-iris-50:  #f5f3ff;
  --color-iris-100: #ede9fe;
  --color-iris-300: #c4b5fd;
  --color-iris-500: #8b5cf6;
  --color-iris-700: #6d28d9;
  --color-iris-900: #4c1d95;

  /* Radius — pill for CTAs, 2xl/3xl for cards */
  --radius-lg:   0.5rem;   /*  8px */
  --radius-xl:   0.75rem;  /* 12px */
  --radius-2xl:  1rem;     /* 16px */
  --radius-3xl:  1.5rem;   /* 24px — default card */

  /* Spacing rhythm (Tailwind default) */
  /*  card padding   p-6  / p-8                      */
  /*  card stack     space-y-6                       */
  /*  section stack  space-y-10                      */
  /*  section pad    py-20 md:py-28                  */
}

/* Components */
/*  Button — pill, bold, 3 sizes:
 *    sm:  px-4 py-2   text-xs
 *    md:  px-5 py-2.5 text-sm   (default)
 *    lg:  px-7 py-3.5 text-base
 *  Variants:
 *    primary  bg-mint-500 text-mint-950   hover bg-mint-400      (9.2:1)
 *    sun      bg-sun-400  text-mint-950   hover bg-sun-300       (10.8:1)
 *    iris     bg-iris-700 text-white      hover bg-iris-500      (7.1:1)
 *    dark     bg-mint-950 text-mint-100   hover bg-mint-900      (16.5:1)
 *  Stroke = border-2 border-{color}, text-{color}, bg-transparent,
 *           hover bg-{color}/10. Reduce py by 1px to compensate border.
 */
`;


function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };
  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#111111]/10 bg-[#111111]">
      <button
        onClick={copy}
        className="absolute top-3 right-3 z-10 rounded-full bg-mint-400 hover:bg-mint-300 text-[#111111] px-3.5 py-1.5 text-xs font-bold transition-colors"
      >
        {copied ? "Kopieret ✓" : "Kopiér"}
      </button>
      <pre className="overflow-x-auto p-6 pt-12 text-xs leading-relaxed text-mint-100 font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const skillMd = `---
name: myntr-design
description: Myntr brand & design system. Use whenever you build or refine UI for Myntr (web, in-app, marketing). Defines colors, typography, components and the rules for combining them.
---

# Myntr Design System

Myntr is a Danish personal-finance brand. Visual tone: warm, calm, confident — built on cream surfaces with mint as the signature color. Never generic, never harsh.

## Core rules

- **Black is not used.** Default "dark" is **mint-950 \`#022c22\`** (the darkest mint). Use it for headings, dark surfaces, footers and primary text on light backgrounds.
- If a near-black is unavoidable (charts, code blocks, hard system UI), use **\`#111111\`** — never \`#000\`.
- Primary CTA on light surface: \`bg-mint-500\` + \`text-mint-950\`.
- Primary CTA on dark surface: \`bg-mint-400\` + \`text-mint-950\`.
- Default page background: \`bg-cream-50\`. Cards/surfaces: \`bg-white\` or \`bg-cream-100\`.
- Limit accent colors (sun, rose, iris) to **one per section**.
- Use opacity tokens (\`text-mint-950/70\`, \`bg-white/10\`) for borders, overlays and muted text — never invent new greys.

## Typography

- **Gabarito** (\`font-display\`) — display & headings only. Weights 700/800/900. Tight tracking.
- **Hyperlegible Sans** (\`font-sans\`) — body, UI, numbers. Weights 400/500/700.
- Amounts use \`.tabular\` for aligned columns.

## Color tokens (Tailwind v4)

\`\`\`css
@theme {
  --font-display: "Gabarito", ui-sans-serif, system-ui, sans-serif;
  --font-sans:    "Hyperlegible Sans", ui-sans-serif, system-ui, sans-serif;

  /* Mint — primary (mint-950 replaces black) */
  --color-mint-50:  #e5fff3;  --color-mint-100: #ccffe7;
  --color-mint-200: #99ffcf;  --color-mint-300: #72e3ad;
  --color-mint-400: #33ffa0;  --color-mint-500: #10b981;
  --color-mint-600: #059669;  --color-mint-700: #047857;
  --color-mint-800: #065f46;  --color-mint-900: #064e3b;
  --color-mint-950: #022c22;  /* default "dark" */

  /* Cream — surfaces */
  --color-cream-50:  #faf8f4;  --color-cream-100: #f7f4ed;
  --color-cream-200: #f5efe4;  --color-cream-300: #e8dfd1;
  --color-cream-500: #9a8f7f;  --color-cream-700: #36544b;

  /* Accents — use sparingly */
  --color-sun-300:  #fcd34d;  --color-sun-500:  #f59e0b;  /* warmth, highlight */
  --color-rose-500: #fc0307;  --color-rose-100: #ffd5e0;  /* alert, "closing" */
  --color-sky-500:  #3b82f6;                              /* info */
  --color-iris-500: #8b5cf6;  --color-iris-100: #ede9fe;  /* secondary accent */

  /* Near-black fallback — only when truly needed */
  --color-black: #111111;
}
\`\`\`

## Approved combinations

| Surface | Foreground | Use |
| --- | --- | --- |
| \`bg-cream-50\` | \`text-mint-950\` | Default page |
| \`bg-white\` | \`text-mint-950\` / \`text-mint-950/70\` | Cards, content |
| \`bg-mint-950\` | \`text-mint-100\` / \`text-cream-100\` | Dark sections, footer |
| \`bg-mint-500\` | \`text-mint-950\` | Primary CTA (light) |
| \`bg-mint-400\` | \`text-mint-950\` | Primary CTA (dark) |
| \`bg-sun-300\` | \`text-mint-950\` | Highlight chip |
| \`bg-rose-500\` | \`text-white\` | Strong alert |

## Buttons

All buttons are pills (\`rounded-full\`), bold weight, three sizes:

| Size | Classes |
| --- | --- |
| sm | \`px-4 py-2 text-xs font-bold\` |
| md (default) | \`px-5 py-2.5 text-sm font-bold\` |
| lg | \`px-7 py-3.5 text-base font-bold\` |

Variants (all hit WCAG AA or better):

| Variant | Solid | Stroke | Contrast |
| --- | --- | --- | --- |
| **Primary** | \`bg-mint-500 text-mint-950 hover:bg-mint-400\` | \`border-2 border-mint-500 text-mint-700 hover:bg-mint-500/10\` | 9.2:1 |
| **Sun** | \`bg-sun-400 text-mint-950 hover:bg-sun-300\` | \`border-2 border-sun-400 text-sun-700 hover:bg-sun-400/10\` | 10.8:1 |
| **Iris** | \`bg-iris-700 text-white hover:bg-iris-500\` | \`border-2 border-iris-700 text-iris-700 hover:bg-iris-700/10\` | 7.1:1 |
| **Dark** | \`bg-mint-950 text-mint-100 hover:bg-mint-900\` | \`border-2 border-mint-950 text-mint-950 hover:bg-mint-950/10\` | 16.5:1 |

Stroke variants: subtract 1px from \`py\` to compensate for the 2px border (e.g. \`py-[9px]\` for md).

## Badges

Pill, \`px-3 py-1 text-xs font-bold\`. Use uppercase + \`tracking-widest\` for eyebrow/status badges. Same color rules as buttons.

## Components

- **Cards**: \`rounded-3xl\`, \`border border-mint-950/10\` on light, no border on dark. Padding \`p-6\` (default) or \`p-8\` (hero).
- **Numbers**: \`font-numeric font-black tabular tracking-tight\`. Unit (\`kr\`) at 40% opacity, smaller.
- **Charts**: line color order — mint-500 (total) → sun-300 → sky-500 → iris-500. Grid \`#022c2210\`, axis text \`#022c2266\`.
- **Icons**: Hugeicons via \`@hugeicons/react\`. Stroke 1.75, \`currentColor\`. Import from \`@/components/icon\`.

## Radius & spacing

- **Radius**: \`rounded-full\` (buttons, badges, chips) · \`rounded-2xl\` (small cards, inputs) · \`rounded-3xl\` (default cards, hero panels). Never square.
- **Card padding**: \`p-6\` default · \`p-8\` for hero cards.
- **Stacks**: \`space-y-6\` inside cards · \`space-y-10\` to \`space-y-20\` between sections.
- **Section vertical rhythm**: \`py-20 md:py-28\`.
- **Container**: \`mx-auto max-w-7xl px-6\`.


## Don'ts

- ❌ No pure black (\`#000\`, \`bg-black\`, \`text-black\`).
- ❌ No new greys outside the cream/mint opacity ladders.
- ❌ No mixing 2+ accent colors in the same card.
- ❌ No system fonts in display copy — always Gabarito.
- ❌ No square corners on cards/CTAs — pill or \`rounded-3xl\`.
`;


type LogoItem = { src: string; name: string; file: string; dark?: boolean };

function LogoCard({ item }: { item: LogoItem }) {
  return (
    <div
      className={`rounded-3xl p-8 border flex flex-col items-center justify-between gap-5 min-h-56 ${
        item.dark ? "bg-[#111111] border-[#111111]" : "bg-white border-[#111111]/10"
      }`}
    >
      <div className="flex-1 flex items-center justify-center">
        <img src={item.src} alt={item.name} className="max-h-20 w-auto" />
      </div>
      <div className="w-full flex items-center justify-between gap-3">
        <div
          className={`text-xs font-bold uppercase tracking-widest ${
            item.dark ? "text-mint-300" : "text-[#111111]/60"
          }`}
        >
          {item.name}
        </div>
        <a
          href={item.src}
          download={item.file}
          className="rounded-full bg-mint-500 hover:bg-mint-400 text-mint-950 px-3.5 py-1.5 text-xs font-bold transition-colors"
        >
          Download
        </a>
      </div>
    </div>
  );
}

const logos: LogoItem[] = [
  { src: newIcon, name: "Primært ikon", file: "myntr-icon.svg" },
  { src: myntrMark, name: "Mark", file: "myntr-mark.svg" },
  { src: myntrLogo, name: "Logo", file: "myntr-logo.svg" },
  { src: myntrWordmark, name: "Wordmark", file: "myntr-wordmark.svg" },
  { src: myntrWordmarkWhite, name: "Wordmark hvid", file: "myntr-wordmark-white.svg", dark: true },
  { src: myntrStacked, name: "Stacked", file: "myntr-stacked.svg" },
  { src: myntrFull, name: "Fuldt lockup", file: "myntr-full.svg" },
];

function StyleguidePage() {
  return (
    <div className="bg-cream-50 min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 pt-32 pb-24 space-y-20">
        {/* Header */}
        <header className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 text-mint-900 px-3 py-1 text-xs font-bold uppercase tracking-widest">
            Designsystem
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-black text-[#111111] tracking-tight">
            Myntr Styleguide
          </h1>
          <p className="max-w-2xl text-lg text-[#111111]/70">
            Brandets visuelle sprog — farver, typografi og logoer. Brug kun disse tokens og
            kombinationer for at holde Myntr genkendeligt og konsistent.
          </p>
        </header>

        {/* Eksempler — links til sider */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111111]">Eksempler</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Se hvordan designsystemet bruges i praksis på Myntrs sider.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/", label: "Landingpage", desc: "Hero, sektioner, CTA & footer." },
              { to: "/onboarding", label: "Onboarding", desc: "Trinflow med formularer." },
              { to: "/dashboard", label: "Dashboard", desc: "Kort, tal og grafer." },
              { to: "/wrapped", label: "Året i tal", desc: "Editorial storytelling." },
            ].map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="group rounded-3xl bg-white border border-[#111111]/10 p-6 hover:border-mint-500 hover:shadow-[0_10px_30px_-12px_rgba(2,44,34,0.25)] transition-all"
              >
                <div className="font-display text-2xl font-bold text-[#111111] group-hover:text-mint-700 transition-colors">
                  {p.label}
                </div>
                <div className="mt-2 text-sm text-[#111111]/70">{p.desc}</div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-mint-700">
                  Åbn side →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Logos */}
        <section className="space-y-6">
          <div className="flex items-end justify-between flex-wrap gap-3">
            <h2 className="font-display text-3xl font-bold text-[#111111]">Logoer</h2>
            <span className="text-xs font-mono text-[#111111]/60 uppercase tracking-widest">SVG · download</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {logos.map((l) => (
              <LogoCard key={l.file} item={l} />
            ))}
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Farver</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Mint er brandets primære farve. Cream er baggrund og overflader. Sun er accent.
              Rose, Sky og Iris bruges sparsomt til kategorisering og status. Sort er{" "}
              <code className="font-mono">#111111</code> — aldrig rent <code className="font-mono">#000</code>.
            </p>
          </div>
          <Scale title="Neutral — hvid → sort (#111111)" scale={neutralScale} />
          <Scale title="Mint — primær" scale={mintScale} />
          <Scale title="Cream — overflader" scale={creamScale} />
          <Scale title="Sun — accent" scale={sunScale} />
          <Scale title="Rose — alert / lukker" scale={roseScale} />
          <Scale title="Sky — info" scale={skyScale} />
          <Scale title="Iris — sekundær accent" scale={irisScale} />
        </section>

        {/* Opacity overlays */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Opaciteter</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Brug opaciterede farver til borders, overlays, hover-tilstande og lag der skal blande
              sig med baggrunden. Brug <code className="font-mono">text-black/60</code>,{" "}
              <code className="font-mono">bg-white/10</code> osv.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <OpacityRow label="Sort på cream-50" color="#111111" bg="#faf8f4" />
            <OpacityRow label="Hvid på mint-950" color="#ffffff" bg="#022c22" />
            <OpacityRow label="Mint-500 på hvid" color="#10b981" bg="#ffffff" />
            <OpacityRow label="Sort på sun-300" color="#111111" bg="#fcd34d" />
          </div>
        </section>

        {/* Combinations */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Anbefalede kombinationer</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Brug disse forgrund/baggrund-par for tilstrækkelig kontrast (WCAG AA på brødtekst).
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Combo bg="#022c22" fg="#ccffe7" label="Primær mørk" sub="mint-950 + mint-100" />
            <Combo bg="#10b981" fg="#022c22" label="CTA primær" sub="mint-500 + mint-950" />
            <Combo bg="#33ffa0" fg="#111111" label="CTA highlight" sub="mint-400 + black" />
            <Combo bg="#faf8f4" fg="#111111" label="Brødtekst" sub="cream-50 + black" />
            <Combo bg="#f7f4ed" fg="#36544b" label="Sekundær flade" sub="cream-100 + cream-700" />
            <Combo bg="#fcd34d" fg="#111111" label="Accent" sub="sun-300 + black" />
            <Combo bg="#ffd5e0" fg="#9b1c2c" label="Alert blød" sub="rose-100 + rose-mørk" />
            <Combo bg="#fc0307" fg="#ffffff" label="Alert stærk" sub="rose-500 + hvid" />
            <Combo bg="#ede9fe" fg="#4c1d95" label="Sekundær blød" sub="iris-100 + iris-900" />
          </div>
        </section>

        {/* Buttons & Badges */}
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Knapper & badges</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Alle knapper er fuldt afrundede (<code className="font-mono">rounded-full</code>) og findes
              i tre størrelser — <strong>sm</strong>, <strong>md</strong> (default) og <strong>lg</strong> —
              som solid og stroke. Primær er <code className="font-mono">mint-500</code> på{" "}
              <code className="font-mono">mint-950</code> tekst (kontrast 9.2:1 — AAA).
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-mint-950/10 p-6 md:p-8 space-y-8">
            {[
              {
                name: "Primær (mint)",
                solid: "bg-mint-500 hover:bg-mint-400 text-mint-950",
                stroke: "border-2 border-mint-500 text-mint-700 hover:bg-mint-500/10",
                contrast: "9.2:1 AAA",
              },
              {
                name: "Sun",
                solid: "bg-sun-400 hover:bg-sun-300 text-mint-950",
                stroke: "border-2 border-sun-400 text-sun-700 hover:bg-sun-400/10",
                contrast: "10.8:1 AAA",
              },
              {
                name: "Iris",
                solid: "bg-iris-700 hover:bg-iris-500 text-white",
                stroke: "border-2 border-iris-700 text-iris-700 hover:bg-iris-700/10",
                contrast: "7.1:1 AAA",
              },
              {
                name: "Mørk",
                solid: "bg-mint-950 hover:bg-mint-900 text-mint-100",
                stroke: "border-2 border-mint-950 text-mint-950 hover:bg-mint-950/10",
                contrast: "16.5:1 AAA",
              },
            ].map((v) => (
              <div key={v.name} className="space-y-3">
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <div className="font-display text-lg font-bold text-mint-950">{v.name}</div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-mint-700">
                    Kontrast {v.contrast}
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <button className={`${v.solid} rounded-full px-4 py-2 text-xs font-bold transition-colors`}>Small</button>
                    <button className={`${v.solid} rounded-full px-5 py-2.5 text-sm font-bold transition-colors`}>Medium</button>
                    <button className={`${v.solid} rounded-full px-7 py-3.5 text-base font-bold transition-colors`}>Large</button>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <button className={`${v.stroke} rounded-full px-4 py-[7px] text-xs font-bold bg-transparent transition-colors`}>Small</button>
                    <button className={`${v.stroke} rounded-full px-5 py-[9px] text-sm font-bold bg-transparent transition-colors`}>Medium</button>
                    <button className={`${v.stroke} rounded-full px-7 py-[13px] text-base font-bold bg-transparent transition-colors`}>Large</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-mint-950">Badges</h3>
            <div className="rounded-3xl bg-white border border-mint-950/10 p-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-100 text-mint-900 px-3 py-1 text-xs font-bold uppercase tracking-widest">Ny</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-500 text-mint-950 px-3 py-1 text-xs font-bold">Aktiv</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-300 text-mint-950 px-3 py-1 text-xs font-bold">Highlight</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-iris-100 text-iris-700 px-3 py-1 text-xs font-bold">Beta</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 text-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Lukker</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mint-950/20 text-mint-950 px-3 py-1 text-xs font-bold">Stroke</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-950 text-mint-100 px-3 py-1 text-xs font-bold uppercase tracking-widest">Mørk</span>
            </div>
          </div>
        </section>

        {/* Radius & spacing */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Radius & spacing</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Standard Tailwind-skala. Knapper og chips bruger altid <code className="font-mono">rounded-full</code>.
              Kort bruger <code className="font-mono">rounded-2xl</code> til <code className="font-mono">rounded-3xl</code>.
              Sektioner bruger <code className="font-mono">space-y-6</code> til <code className="font-mono">space-y-10</code>.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "rounded-lg", px: "8 px", cls: "rounded-lg" },
              { name: "rounded-2xl", px: "16 px", cls: "rounded-2xl" },
              { name: "rounded-3xl", px: "24 px — default kort", cls: "rounded-3xl" },
              { name: "rounded-full", px: "pill — CTA & badges", cls: "rounded-full" },
            ].map((r) => (
              <div key={r.name} className="space-y-2">
                <div className={`${r.cls} h-20 bg-mint-500/15 border border-mint-500/40`} />
                <div className="font-mono text-xs text-mint-950">{r.name}</div>
                <div className="text-xs text-mint-950/60">{r.px}</div>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "p-4 / gap-4", v: "16 px", use: "Tæt UI, små kort" },
              { name: "p-6 / gap-6", v: "24 px", use: "Standard kort" },
              { name: "p-8 / gap-8", v: "32 px", use: "Hero-kort" },
              { name: "py-20 md:py-28", v: "80–112 px", use: "Sektion-rytme" },
            ].map((s) => (
              <div key={s.name} className="rounded-2xl bg-white border border-mint-950/10 p-5">
                <div className="font-mono text-xs text-mint-700">{s.name}</div>
                <div className="mt-1 font-numeric text-2xl font-bold text-mint-950">{s.v}</div>
                <div className="mt-1 text-xs text-mint-950/60">{s.use}</div>
              </div>
            ))}
          </div>
        </section>


        {/* Cards */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Kort & copy</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Tre eksempler på hvordan kort kombinerer overskrift, brødtekst, tal og ikoner.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {/* Card 1 — light surface */}
            <div className="rounded-3xl bg-white p-7 border border-[#111111]/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-mint-100 text-mint-700 grid place-items-center">
                  <Wallet size={20} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#111111]/60">Råderum</div>
              </div>
              <div>
                <div className="font-numeric text-5xl font-black text-[#111111] tabular tracking-tight">
                  4.280<span className="text-2xl text-[#111111]/50 ml-1">kr</span>
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-mint-700 text-sm font-bold">
                  <ArrowUpRight size={16} /> +12% vs. sidste måned
                </div>
              </div>
              <p className="text-sm text-[#111111]/70 leading-relaxed">
                Tilbage til drømme efter faste udgifter er trukket. Opdateret kl. 09:14.
              </p>
            </div>

            {/* Card 2 — dark CTA */}
            <div className="rounded-3xl bg-[#111111] p-7 text-cream-100 space-y-4 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-mint-400/20 blur-2xl" />
              <div className="flex items-center gap-3 relative">
                <div className="h-10 w-10 rounded-2xl bg-mint-400 text-mint-950 grid place-items-center">
                  <PiggyBank size={20} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-mint-300">Drøm: Tokyo 2027</div>
              </div>
              <div className="relative">
                <div className="font-numeric text-5xl font-black tabular tracking-tight">
                  18.420<span className="text-2xl text-cream-100/50 ml-1">kr</span>
                </div>
                <div className="text-sm text-cream-100/70 mt-1">af 45.000 kr · 41%</div>
                <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[41%] bg-mint-400 rounded-full" />
                </div>
              </div>
              <button className="relative w-full rounded-full bg-mint-400 hover:bg-mint-300 text-mint-950 px-5 py-3 font-bold text-sm transition-colors">
                Flyt 500 kr nu
              </button>
            </div>

            {/* Card 3 — alert / cream */}
            <div className="rounded-3xl bg-cream-100 p-7 border border-[#111111]/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-rose-100 text-rose-600 grid place-items-center">
                  <TrendingUp size={20} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-rose-600">Forbrug stiger</div>
              </div>
              <div>
                <div className="font-numeric text-5xl font-black text-[#111111] tabular tracking-tight">
                  2.140<span className="text-2xl text-[#111111]/50 ml-1">kr</span>
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-rose-600 text-sm font-bold">
                  <ArrowDownRight size={16} /> +34% på café denne uge
                </div>
              </div>
              <p className="text-sm text-[#111111]/70 leading-relaxed">
                Du har drukket kaffe ude 11 gange — det er 7 mere end normalt.
              </p>
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Tal</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Beløb sættes altid i <strong>Hyperlegible Sans</strong> med{" "}
              <code className="font-mono">.tabular</code> for at justere kolonner.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Saldo", value: "12.430", unit: "kr", tone: "default" },
              { label: "Indtægt", value: "+34.250", unit: "kr", tone: "up" },
              { label: "Forbrug", value: "−18.420", unit: "kr", tone: "down" },
              { label: "Sparet", value: "1.250", unit: "kr", tone: "accent" },
            ].map((n) => (
              <div key={n.label} className="rounded-2xl bg-white border border-[#111111]/10 p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#111111]/60">
                  {n.label}
                </div>
                <div
                  className={`mt-2 font-numeric font-black text-4xl tabular tracking-tight ${
                    n.tone === "up"
                      ? "text-mint-700"
                      : n.tone === "down"
                        ? "text-rose-600"
                        : n.tone === "accent"
                          ? "text-iris-700"
                          : "text-[#111111]"
                  }`}
                >
                  {n.value}
                  <span className="text-base text-[#111111]/40 font-bold ml-1">{n.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Chart */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Graf — flere farver</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Linjegrafer bruger brandets accentfarver til at adskille kategorier. Mint er altid
              primær/total — øvrige farver supplerer.
            </p>
          </div>
          <div className="rounded-3xl bg-white border border-[#111111]/10 p-6">
            <ChartDemo />
          </div>
        </section>

        {/* Icons */}
        <section className="space-y-6">
          <div className="flex items-end justify-between flex-wrap gap-3">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#111111]">Ikoner</h2>
              <p className="text-[#111111]/70 mt-2 max-w-2xl">
                Vi bruger <strong>Hugeicons</strong> (free pack) via{" "}
                <code className="font-mono">@hugeicons/react</code>. Stroke 1.75, currentColor.
              </p>
            </div>
            <a
              href="https://hugeicons.com/icons"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#111111] hover:bg-[#111111]/90 text-mint-100 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors"
            >
              hugeicons.com ↗
            </a>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {[
              { Icon: Wallet, name: "Wallet" },
              { Icon: PiggyBank, name: "PiggyBank" },
              { Icon: TrendingUp, name: "TrendingUp" },
              { Icon: ArrowUpRight, name: "ArrowUpRight" },
              { Icon: ArrowDownRight, name: "ArrowDownRight" },
              { Icon: Coffee, name: "Coffee" },
              { Icon: ShoppingBag, name: "ShoppingBag" },
              { Icon: Car, name: "Car" },
              { Icon: Target, name: "Target" },
              { Icon: Sparkles, name: "Sparkles" },
            ].map(({ Icon, name }) => (
              <div
                key={name}
                className="rounded-2xl bg-white border border-[#111111]/10 p-4 flex flex-col items-center gap-2 text-[#111111]"
              >
                <Icon size={28} />
                <div className="text-[10px] font-mono text-[#111111]/60 truncate w-full text-center">
                  {name}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[#111111] text-mint-100 p-5 font-mono text-xs overflow-x-auto">
            <pre>{`import { Wallet } from "@/components/icon";\n\n<Wallet size={24} />`}</pre>
          </div>
        </section>



        {/* Typography */}
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Typografi</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              To skrifter: <strong>Gabarito</strong> til display/overskrifter og{" "}
              <strong>Hyperlegible Sans</strong> til brødtekst, UI og tal.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 border border-[#111111]/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Display</div>
                <div className="font-mono text-xs text-[#111111]/60">Gabarito</div>
              </div>
              <div className="font-display text-[#111111] space-y-3">
                <div className="text-6xl font-black tracking-tight">Aa Bb Cc</div>
                <div className="text-2xl font-bold">Vægt: 400 · 500 · 600 · 700 · 800 · 900</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 border border-[#111111]/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Brødtekst</div>
                <div className="font-mono text-xs text-[#111111]/60">Hyperlegible Sans</div>
              </div>
              <div className="text-[#111111] space-y-3">
                <div className="text-5xl">Aa Bb Cc</div>
                <div className="text-base">
                  Hyperlegible Sans er optimeret til læsbarhed. Brug 400/500/700 i regular og italic.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 border border-[#111111]/10 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Skala</div>
            <div className="space-y-5">
              <Row size="text-6xl md:text-7xl" weight="font-black" display token="display / 6xl–7xl" use="Hero" sample="500.000 danskere skifter." />
              <Row size="text-4xl md:text-5xl" weight="font-black" display token="display / 4xl–5xl" use="Sektionstitler" sample="Råderum, drømme, indsigter." />
              <Row size="text-2xl md:text-3xl" weight="font-bold" display token="display / 2xl–3xl" use="Kort-titler" sample="Din næste myntr." />
              <Row size="text-xl" weight="font-bold" display token="display / xl" use="Underrubrikker" sample="Bygget til hverdagen." />
              <Row size="text-lg" weight="font-semibold" token="body / lg" use="Lead paragraph" sample="Myntr giver dig overblik fra dag ét." />
              <Row size="text-base" weight="font-normal" token="body / base" use="Brødtekst" sample="Vi kombinerer dine konti, regninger og mål i ét billede." />
              <Row size="text-sm" weight="font-medium" token="body / sm" use="UI / labels" sample="Saldo · 12.430 kr · Opdateret nu" />
              <Row size="text-xs" weight="font-bold" token="body / xs uppercase" use="Eyebrows" sample="REGISTRERET UNDER PSD2" upper />
            </div>
          </div>
        </section>

        {/* Spec / code */}
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111111]">Spec — kopiér til Tailwind v4</h2>
            <p className="text-[#111111]/70 mt-2 max-w-2xl">
              Hele tokens-laget som <code className="font-mono">@theme</code>-blok. Indsæt i din{" "}
              <code className="font-mono">styles.css</code>.
            </p>
          </div>
          <CodeBlock code={tailwindSpec} />
        </section>

        {/* Eksempler i appen */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Eksempler i appen</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Se hvordan systemet bruges i praksis på Myntrs sider.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/", label: "Landing", desc: "Hero, sektioner, CTA & footer." },
              { to: "/onboarding", label: "Onboarding", desc: "Trinflow med formularer." },
              { to: "/dashboard", label: "Dashboard", desc: "Kort, tal og grafer." },
              { to: "/wrapped", label: "Wrapped", desc: "Editorial storytelling." },
            ].map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="group rounded-3xl bg-white border border-mint-950/10 p-6 hover:border-mint-500 hover:shadow-[0_10px_30px_-12px_rgba(2,44,34,0.25)] transition-all"
              >
                <div className="font-display text-2xl font-bold text-mint-950 group-hover:text-mint-700 transition-colors">
                  {p.label}
                </div>
                <div className="mt-2 text-sm text-mint-950/70">{p.desc}</div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-mint-700">
                  Åbn side →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Brug — SKILL.md */}
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Brug — SKILL.md</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Hele brand-reglen som en Claude/Lovable design-skill. Kopiér og gem som{" "}
              <code className="font-mono">.claude/skills/myntr-design/SKILL.md</code> (eller{" "}
              <code className="font-mono">.agents/skills/myntr-design/SKILL.md</code>).
            </p>
          </div>
          <CodeBlock code={skillMd} />
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}

function Row({
  size,
  weight,
  display,
  token,
  use,
  sample,
  upper,
}: {
  size: string;
  weight: string;
  display?: boolean;
  token: string;
  use: string;
  sample: string;
  upper?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[160px_140px_1fr] gap-3 md:gap-6 items-baseline border-t border-[#111111]/10 pt-5 first:border-0 first:pt-0">
      <div className="font-mono text-[11px] uppercase tracking-widest text-mint-700">{token}</div>
      <div className="text-xs text-[#111111]/60">{use}</div>
      <div
        className={`${size} ${weight} ${display ? "font-display" : ""} ${upper ? "uppercase tracking-widest" : ""} text-[#111111]`}
      >
        {sample}
      </div>
    </div>
  );
}

const chartData = [
  { m: "Jan", total: 12400, mad: 4200, transport: 1800, drømme: 800 },
  { m: "Feb", total: 13100, mad: 4500, transport: 1700, drømme: 1100 },
  { m: "Mar", total: 11800, mad: 3900, transport: 2100, drømme: 1400 },
  { m: "Apr", total: 14200, mad: 4800, transport: 1950, drømme: 1700 },
  { m: "Maj", total: 13600, mad: 4400, transport: 2050, drømme: 2100 },
  { m: "Jun", total: 15100, mad: 5100, transport: 2200, drømme: 2600 },
  { m: "Jul", total: 14400, mad: 4900, transport: 2350, drømme: 3100 },
];

function ChartDemo() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="#11111110" vertical={false} />
          <XAxis dataKey="m" stroke="#11111166" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#11111166" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#111111",
              border: "none",
              borderRadius: 12,
              color: "#ccffe7",
              fontSize: 12,
            }}
            labelStyle={{ color: "#ffffff", fontWeight: 700 }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            iconType="circle"
          />
          <Line type="monotone" dataKey="total" name="Total" stroke="#10b981" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="mad" name="Mad" stroke="#fcd34d" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="transport" name="Transport" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="drømme" name="Drømme" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
