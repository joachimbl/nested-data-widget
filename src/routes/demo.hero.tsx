import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";

const CATEGORIES = [
  { id: "c1", name: "Groceries", spent: 412 },
  { id: "c2", name: "Transport", spent: 88 },
  { id: "c3", name: "Eating out", spent: 226 },
  { id: "c4", name: "Subscriptions", spent: 64 },
];

export const Route = createFileRoute("/demo/hero")({ component: HeroDemo });

function HeroDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  const cat = CATEGORIES.find((c) => c.id === selected) ?? null;

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white">
          <div className="text-xs uppercase tracking-wider text-white/60">November</div>
          <div className="mt-2 text-4xl font-bold">$790</div>
          <p className="mt-3 text-sm text-white/70">
            This dark slide is transparent in hero mode — the indigo background bleeds through.
          </p>
        </div>
      ),
    },
    {
      key: "categories",
      tabTitle: "Categories",
      content: (
        <ul className="p-2">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setSelected(c.id)}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-3 hover:bg-slate-100 ${
                  selected === c.id ? "bg-slate-100" : ""
                }`}
              >
                <span className="font-medium">{c.name}</span>
                <span className="text-sm text-slate-500">${c.spent}</span>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    ...(cat
      ? [
          {
            key: `detail-${cat.id}`,
            tabTitle: cat.name,
            wide: true,
            onBack: () => setSelected(null),
            onEdit: () => {},
            content: (
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-slate-500">{cat.name}</div>
                <div className="mt-1 text-4xl font-bold">${cat.spent}</div>
                <p className="mt-3 text-sm text-slate-600">
                  Wide detail slide. The hero band stays full-bleed across the page.
                </p>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="text-3xl font-bold tracking-tight">Hero band</h1>
        <p className="text-slate-600 mt-2">
          <code>hero</code> renders the widget as a full-bleed coloured band. The first slide goes
          transparent so the band shows through.
        </p>
      </div>
      <div className="mt-8">
        <MultiWidget
          eyebrow="Spending"
          title="This month"
          slides={slides}
          hasSelection={selected !== null}
          onPrev={() => setSelected(null)}
          hero
          heroBg="bg-indigo-700"
        />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-slate-600">
          Page content continues below the hero band, edge-to-edge.
        </p>
      </div>
    </DocsLayout>
  );
}
