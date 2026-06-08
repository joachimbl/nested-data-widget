import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import {
  MultiWidget,
  type MultiWidgetSlide,
  type MultiWidgetSlideSize,
} from "@/components/multi-widget";

export const Route = createFileRoute("/demo/playground")({
  head: () => ({
    meta: [
      { title: "Playground — MultiWidget demo" },
      {
        name: "description",
        content:
          "Live playground for the MultiWidget. Toggle every prop, drill through the widget, then copy the matching JSX.",
      },
      { property: "og:title", content: "MultiWidget Playground" },
      {
        property: "og:description",
        content:
          "Flip props on and off, see the widget update live, then copy the code.",
      },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/playground" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/playground" }],
  }),
  component: PlaygroundPage,
});

// ---- sample data ---------------------------------------------------------

type Tx = { id: string; merchant: string; date: string; amount: number };
type Cat = { id: string; name: string; emoji: string; txs: Tx[] };

const CATS: Cat[] = [
  {
    id: "groceries",
    name: "Groceries",
    emoji: "🛒",
    txs: [
      { id: "g1", merchant: "Whole Foods", date: "Nov 4", amount: 86.4 },
      { id: "g2", merchant: "Trader Joe's", date: "Nov 11", amount: 54.1 },
      { id: "g3", merchant: "Corner shop", date: "Nov 18", amount: 12.5 },
    ],
  },
  {
    id: "eating-out",
    name: "Eating out",
    emoji: "🍜",
    txs: [
      { id: "e1", merchant: "Soto Ramen", date: "Nov 6", amount: 28 },
      { id: "e2", merchant: "Pizza Bro", date: "Nov 14", amount: 22 },
    ],
  },
  {
    id: "transport",
    name: "Transport",
    emoji: "🚇",
    txs: [
      { id: "t1", merchant: "Metro card", date: "Nov 1", amount: 33 },
      { id: "t2", merchant: "Uber", date: "Nov 22", amount: 17.4 },
    ],
  },
];

const sumCat = (c: Cat) => c.txs.reduce((s, t) => s + t.amount, 0);
const totalAll = CATS.reduce((s, c) => s + sumCat(c), 0);

// ---- page ---------------------------------------------------------------

type Cfg = {
  showCover: boolean;
  fullHeight: boolean;
  hero: boolean;
  showBack: boolean;
  showEdit: boolean;
  darkCover: boolean;
  detailSize: MultiWidgetSlideSize;
};

const DEFAULT_CFG: Cfg = {
  showCover: true,
  fullHeight: false,
  hero: false,
  showBack: true,
  showEdit: true,
  darkCover: true,
  detailSize: "2/3",
};

function PlaygroundPage() {
  const [cfg, setCfg] = useState<Cfg>(DEFAULT_CFG);
  const [catId, setCatId] = useState<string | null>(null);
  const [txId, setTxId] = useState<string | null>(null);

  const cat = CATS.find((c) => c.id === catId) ?? null;
  const tx = cat?.txs.find((t) => t.id === txId) ?? null;

  const onPrev = () => {
    if (txId) setTxId(null);
    else if (catId) setCatId(null);
  };

  const slides: MultiWidgetSlide[] = useMemo(() => {
    const list: MultiWidgetSlide[] = [];

    list.push({
      key: "overview",
      variant: cfg.darkCover ? "dark" : "default",
      hideOnNarrow: true,
      content: (
        <div
          className={`p-6 h-full flex flex-col justify-end ${
            cfg.darkCover ? "text-white" : "text-slate-900"
          }`}
        >
          <div
            className={`text-xs uppercase tracking-wider ${
              cfg.darkCover ? "text-white/60" : "text-slate-500"
            }`}
          >
            November
          </div>
          <div className="mt-1 text-3xl font-bold">Budget</div>
          <div
            className={`text-sm ${
              cfg.darkCover ? "text-white/60" : "text-slate-500"
            }`}
          >
            ${totalAll.toFixed(0)} tracked
          </div>
        </div>
      ),
    });

    list.push({
      key: "cats",
      tabTitle: "Categories",
      content: (
        <ul className="p-2">
          {CATS.map((c) => (
            <li key={c.id}>
              <Row
                title={`${c.emoji}  ${c.name}`}
                right={`$${sumCat(c).toFixed(0)}`}
                active={catId === c.id}
                onClick={() => {
                  setCatId(c.id);
                  setTxId(null);
                }}
              />
            </li>
          ))}
        </ul>
      ),
    });

    if (cat) {
      list.push({
        key: `txs-${cat.id}`,
        tabTitle: cat.name,
        onBack: cfg.showBack ? () => setCatId(null) : undefined,
        content: (
          <ul className="p-2">
            {cat.txs.map((t) => (
              <li key={t.id}>
                <Row
                  title={t.merchant}
                  sub={t.date}
                  right={`$${t.amount.toFixed(2)}`}
                  active={txId === t.id}
                  onClick={() => setTxId(t.id)}
                />
              </li>
            ))}
          </ul>
        ),
      });
    }

    if (tx) {
      list.push({
        key: `detail-${tx.id}`,
        tabTitle: "Detail",
        size: cfg.detailSize,
        onBack: cfg.showBack ? () => setTxId(null) : undefined,
        onEdit: cfg.showEdit ? () => {} : undefined,
        content: (
          <div className="p-6">
            <div className="text-xs uppercase tracking-wider text-slate-500">
              {cat?.name} · {tx.date}
            </div>
            <div className="mt-1 text-4xl font-bold">
              ${tx.amount.toFixed(2)}
            </div>
            <div className="text-slate-600">{tx.merchant}</div>
          </div>
        ),
      });
    }

    return list;
  }, [cfg, cat, tx, catId, txId]);

  const hasSelection = catId !== null;

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Playground
          </div>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Try every prop, live
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            This is the real <code>&lt;MultiWidget /&gt;</code> with a small
            budget dataset. Flip props on the left, drill into the widget on
            the right, and copy the matching code below.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Controls */}
          <aside className="space-y-5 rounded-2xl border border-slate-200 p-5 h-fit lg:sticky lg:top-20">
            <Group title="Widget props">
              <Toggle
                label="showCover"
                checked={cfg.showCover}
                onChange={(v) => setCfg({ ...cfg, showCover: v })}
              />
              <Toggle
                label="fullHeight"
                checked={cfg.fullHeight}
                onChange={(v) => setCfg({ ...cfg, fullHeight: v })}
              />
              <Toggle
                label="hero (bleed)"
                checked={cfg.hero}
                onChange={(v) => setCfg({ ...cfg, hero: v })}
              />
            </Group>

            <Group title="Slides">
              <Toggle
                label="dark overview"
                checked={cfg.darkCover}
                onChange={(v) => setCfg({ ...cfg, darkCover: v })}
              />
              <Toggle
                label="back buttons"
                checked={cfg.showBack}
                onChange={(v) => setCfg({ ...cfg, showBack: v })}
              />
              <Toggle
                label="edit (•••)"
                checked={cfg.showEdit}
                onChange={(v) => setCfg({ ...cfg, showEdit: v })}
              />
              <SizePicker
                label="detail size"
                value={cfg.detailSize}
                onChange={(v) => setCfg({ ...cfg, detailSize: v })}
              />
            </Group>

            <button
              type="button"
              onClick={() => {
                setCfg(DEFAULT_CFG);
                setCatId(null);
                setTxId(null);
              }}
              className="text-xs text-slate-500 hover:text-slate-900 underline"
            >
              Reset
            </button>
          </aside>

          {/* Widget */}
          <div
            className={
              cfg.fullHeight
                ? "h-[520px] rounded-3xl border border-dashed border-slate-300 p-4"
                : ""
            }
          >
            <MultiWidget
              eyebrow="Playground"
              title="Budget"
              slides={slides}
              hasSelection={hasSelection}
              onPrev={onPrev}
              showCover={cfg.showCover}
              fullHeight={cfg.fullHeight}
              hero={cfg.hero}
            />
          </div>
        </div>

        {/* Code export */}
        <CodeExport cfg={cfg} />
      </div>
    </DocsLayout>
  );
}

// ---- UI bits -------------------------------------------------------------

function Row({
  title,
  sub,
  right,
  onClick,
  active,
}: {
  title: string;
  sub?: string;
  right?: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center justify-between rounded-lg px-3 py-3 text-left hover:bg-slate-100 ${
        active ? "bg-slate-100" : ""
      }`}
    >
      <span>
        <div className="font-medium">{title}</div>
        {sub && <div className="text-xs text-slate-500">{sub}</div>}
      </span>
      {right && <span className="text-sm text-slate-600">{right}</span>}
    </button>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
        {title}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer text-sm">
      <span className="font-mono text-slate-700">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`h-5 w-9 rounded-full transition-colors ${
          checked ? "bg-slate-900" : "bg-slate-300"
        } relative`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </label>
  );
}

const SIZE_OPTIONS: MultiWidgetSlideSize[] = [
  "1/4",
  "1/3",
  "1/2",
  "2/3",
  "3/4",
  "full",
];

function SizePicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: MultiWidgetSlideSize;
  onChange: (v: MultiWidgetSlideSize) => void;
}) {
  return (
    <div className="text-sm">
      <div className="font-mono text-slate-700 mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-1">
        {SIZE_OPTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onChange(s)}
            className={`px-2 py-1 rounded text-xs border ${
              value === s
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function CodeExport({ cfg }: { cfg: Cfg }) {
  const code = useMemo(() => generateCode(cfg), [cfg]);
  const [copied, setCopied] = useState(false);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">Generated code</h2>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-2 text-xs font-medium rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-50"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 text-[12.5px] leading-relaxed overflow-x-auto">
        <code>{code}</code>
      </pre>
      <p className="text-xs text-slate-500">
        Drop this into a route or component. The two <code>useState</code>{" "}
        hooks own the selection — the widget itself is stateless about the
        hierarchy.
      </p>
    </section>
  );
}

function generateCode(cfg: Cfg): string {
  const props: string[] = [
    `eyebrow="Playground"`,
    `title="Budget"`,
    `slides={slides}`,
    `hasSelection={catId !== null}`,
    `onPrev={onPrev}`,
  ];
  if (!cfg.showCover) props.push(`showCover={false}`);
  if (cfg.fullHeight) props.push(`fullHeight`);
  if (cfg.hero) props.push(`hero`);

  const propsStr = props.map((p) => `  ${p}`).join("\n");

  const detailSize = cfg.detailSize === "1/3" ? "" : `\n      size: "${cfg.detailSize}",`;
  const back = cfg.showBack ? `\n      onBack: () => setTxId(null),` : "";
  const edit = cfg.showEdit ? `\n      onEdit: () => {},` : "";
  const variant = cfg.darkCover ? `"dark"` : `"default"`;

  return `import { useState } from "react";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";

const CATS = [/* your categories */];

export function BudgetWidget() {
  const [catId, setCatId] = useState<string | null>(null);
  const [txId, setTxId]   = useState<string | null>(null);

  const cat = CATS.find((c) => c.id === catId) ?? null;
  const tx  = cat?.txs.find((t) => t.id === txId) ?? null;

  const onPrev = () => {
    if (txId) setTxId(null);
    else if (catId) setCatId(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: ${variant},
      hideOnNarrow: true,
      content: <Overview />,
    },
    {
      key: "cats",
      tabTitle: "Categories",
      content: <CategoryList onPick={setCatId} active={catId} />,
    },
    ...(cat ? [{
      key: \`txs-\${cat.id}\`,
      tabTitle: cat.name,${cfg.showBack ? `\n      onBack: () => setCatId(null),` : ""}
      content: <TxList tx={cat.txs} onPick={setTxId} active={txId} />,
    }] : []),
    ...(tx ? [{
      key: \`detail-\${tx.id}\`,
      tabTitle: "Detail",${detailSize}${back}${edit}
      content: <TxDetail tx={tx} />,
    }] : []),
  ];

  return (
    <MultiWidget
${propsStr}
    />
  );
}
`;
}
