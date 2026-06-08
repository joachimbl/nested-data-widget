import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DocsLayout, CodeBlock } from "@/components/docs-layout";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";

export const Route = createFileRoute("/demo/levels")({
  head: () => ({
    meta: [
      { title: "2-to-5 level drill-down — MultiWidget demo" },
      { name: "description", content: "Walk five levels of nested budget data: year → month → category → transaction → line item — all in one widget." },
      { property: "og:title", content: "2-to-5 level drill-down — MultiWidget demo" },
      { property: "og:description", content: "Deep hierarchical data, one slide at a time." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/levels" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/levels" }],
  }),
  component: LevelsDemo,
});

// ---- nested budget data (5 levels deep) ----------------------------------
// Year → Month → Category → Transaction → Line item

type LineItem = { id: string; label: string; amount: number };
type Tx = { id: string; merchant: string; date: string; amount: number; items: LineItem[] };
type Cat = { id: string; name: string; emoji: string; budget: number; txs: Tx[] };
type Month = { id: string; name: string; cats: Cat[] };
type Year = { id: string; name: string; months: Month[] };

const DATA: Year[] = [
  {
    id: "2024",
    name: "2024",
    months: [
      {
        id: "oct",
        name: "October",
        cats: [
          {
            id: "groceries",
            name: "Groceries",
            emoji: "🛒",
            budget: 600,
            txs: [
              {
                id: "g1",
                merchant: "Whole Foods",
                date: "Oct 4",
                amount: 86.4,
                items: [
                  { id: "i1", label: "Sourdough", amount: 8.0 },
                  { id: "i2", label: "Olive oil 500ml", amount: 14.5 },
                  { id: "i3", label: "Produce", amount: 32.9 },
                  { id: "i4", label: "Chicken thighs", amount: 18.0 },
                  { id: "i5", label: "Cheese", amount: 13.0 },
                ],
              },
              {
                id: "g2",
                merchant: "Trader Joe's",
                date: "Oct 11",
                amount: 54.1,
                items: [
                  { id: "j1", label: "Frozen meals", amount: 22.0 },
                  { id: "j2", label: "Snacks", amount: 12.1 },
                  { id: "j3", label: "Wine", amount: 20.0 },
                ],
              },
            ],
          },
          {
            id: "eating-out",
            name: "Eating out",
            emoji: "🍜",
            budget: 200,
            txs: [
              {
                id: "e1",
                merchant: "Soto Ramen",
                date: "Oct 6",
                amount: 28,
                items: [
                  { id: "r1", label: "Tonkotsu ramen", amount: 18 },
                  { id: "r2", label: "Gyoza", amount: 7 },
                  { id: "r3", label: "Tip", amount: 3 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "nov",
        name: "November",
        cats: [
          {
            id: "transport",
            name: "Transport",
            emoji: "🚇",
            budget: 120,
            txs: [
              {
                id: "t1",
                merchant: "Metro card",
                date: "Nov 1",
                amount: 33,
                items: [{ id: "m1", label: "Monthly top-up", amount: 33 }],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2023",
    name: "2023",
    months: [
      {
        id: "dec",
        name: "December",
        cats: [
          {
            id: "gifts",
            name: "Gifts",
            emoji: "🎁",
            budget: 300,
            txs: [
              {
                id: "x1",
                merchant: "Bookshop",
                date: "Dec 18",
                amount: 64,
                items: [
                  { id: "b1", label: "Novel", amount: 22 },
                  { id: "b2", label: "Cookbook", amount: 42 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

// ---- helpers --------------------------------------------------------------

function sumTx(t: Tx) {
  return t.amount;
}
function sumCat(c: Cat) {
  return c.txs.reduce((s, t) => s + sumTx(t), 0);
}
function sumMonth(m: Month) {
  return m.cats.reduce((s, c) => s + sumCat(c), 0);
}
function sumYear(y: Year) {
  return y.months.reduce((s, m) => s + sumMonth(m), 0);
}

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

// ---- the demo -------------------------------------------------------------

type Levels = 2 | 3 | 4 | 5;

function LevelsDemo() {
  const [levels, setLevels] = useState<Levels>(3);

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-12 space-y-6">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Drill-down
          </div>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Tweak the number of levels
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            The widget is unopinionated about depth — you decide how many levels of selection
            state to keep, and append a slide for each one. Below is the same budget data shown
            with 2 to 5 levels of drill-down.
          </p>
        </header>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-500 mr-2">Levels:</span>
          {[2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setLevels(n as Levels)}
              className={`px-3 py-1.5 rounded-md border text-sm ${
                levels === n
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-300 hover:bg-slate-50"
              }`}
            >
              {n} levels
            </button>
          ))}
        </div>

        <LevelsWidget key={levels} levels={levels} />

        <div className="mt-8 grid md:grid-cols-2 gap-4 text-sm">
          <Info n={2} text="Categories → Transactions. Flat month, two columns of state." />
          <Info n={3} text="Months → Categories → Transactions. Adds time as a top-level pivot." />
          <Info n={4} text="Years → Months → Categories → Transactions. Useful for archives." />
          <Info n={5} text="Years → Months → Categories → Transactions → Line items. Receipt-level detail." />
        </div>

        <Section title="How the code scales">
          <p>
            Each level is one piece of state and one conditional slide. To add a deeper level,
            add another <code>useState</code> and another <code>...(selected ? [slide] : [])</code>{" "}
            block. The widget renders whatever array you give it.
          </p>
          <CodeBlock>{`// 5-level drill-down — one state hook per level
const [yearId, setYearId] = useState<string | null>(null);
const [monthId, setMonthId] = useState<string | null>(null);
const [catId, setCatId] = useState<string | null>(null);
const [txId, setTxId] = useState<string | null>(null);
const [itemId, setItemId] = useState<string | null>(null);

const onPrev = () => {
  if (itemId) setItemId(null);
  else if (txId) setTxId(null);
  else if (catId) setCatId(null);
  else if (monthId) setMonthId(null);
  else if (yearId) setYearId(null);
};

const slides = [
  { key: "years",   content: <YearList onPick={setYearId} /> },
  ...(year   ? [{ key: "months",  onBack: () => setYearId(null),  content: <MonthList /> }] : []),
  ...(month  ? [{ key: "cats",    onBack: () => setMonthId(null), content: <CatList /> }] : []),
  ...(cat    ? [{ key: "txs",     onBack: () => setCatId(null),   content: <TxList /> }] : []),
  ...(tx     ? [{ key: "items",   onBack: () => setTxId(null),    content: <ItemList /> }] : []),
  ...(item   ? [{ key: "detail",  size: "2/3", onBack: () => setItemId(null), content: <Detail /> }] : []),
];

<MultiWidget
  slides={slides}
  hasSelection={yearId !== null}
  onPrev={onPrev}
/>`}</CodeBlock>
          <p className="text-slate-600">
            Tip: clear the deeper state when a parent changes (e.g. picking a new month should
            reset <code>catId</code>, <code>txId</code>, <code>itemId</code>) so the user never
            sees stale child slides.
          </p>
        </Section>
      </div>
    </DocsLayout>
  );
}

function Info({ n, text }: { n: number; text: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="text-xs uppercase tracking-wider text-slate-500">{n} levels</div>
      <div className="mt-1 text-slate-700">{text}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pt-8 border-t border-slate-200">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-slate-700 leading-relaxed text-[15px]">{children}</div>
    </section>
  );
}

// Render the widget given a level depth. Each higher-depth variant starts at
// a different root in the data tree, so the demo always has something to show.
function LevelsWidget({ levels }: { levels: Levels }) {
  const [yearId, setYearId] = useState<string | null>(null);
  const [monthId, setMonthId] = useState<string | null>(null);
  const [catId, setCatId] = useState<string | null>(null);
  const [txId, setTxId] = useState<string | null>(null);
  const [itemId, setItemId] = useState<string | null>(null);

  // Pick a fixed root for shallower depths so users can still see real data.
  const fixedYear = DATA[0];
  const fixedMonth = fixedYear.months[0];

  const year = levels >= 4 ? DATA.find((y) => y.id === yearId) ?? null : fixedYear;
  const month =
    levels >= 3
      ? (year?.months.find((m) => m.id === monthId) ?? null)
      : fixedMonth;
  const cat = month?.cats.find((c) => c.id === catId) ?? null;
  const tx = cat?.txs.find((t) => t.id === txId) ?? null;
  const item = tx?.items.find((i) => i.id === itemId) ?? null;

  const onPrev = () => {
    if (itemId) setItemId(null);
    else if (txId) setTxId(null);
    else if (catId) setCatId(null);
    else if (monthId && levels >= 3) setMonthId(null);
    else if (yearId && levels >= 4) setYearId(null);
  };

  const slides: MultiWidgetSlide[] = [];

  // Overview (dark)
  slides.push({
    key: "overview",
    variant: "dark",
    hideOnNarrow: true,
    content: (
      <div className="p-6 text-white h-full flex flex-col justify-end">
        <div className="text-xs uppercase tracking-wider text-white/60">
          {levels}-level drill-down
        </div>
        <div className="mt-1 text-3xl font-bold">Budget</div>
        <div className="text-sm text-white/60">
          ${DATA.reduce((s, y) => s + sumYear(y), 0).toFixed(0)} tracked
        </div>
      </div>
    ),
  });

  // Level 1 (only when 4+): Years
  if (levels >= 4) {
    slides.push({
      key: "years",
      tabTitle: "Years",
      content: (
        <ul className="p-2">
          {DATA.map((y) => (
            <li key={y.id}>
              <Row
                title={y.name}
                sub={`${y.months.length} months`}
                right={`$${sumYear(y).toFixed(0)}`}
                active={yearId === y.id}
                onClick={() => {
                  setYearId(y.id);
                  setMonthId(null);
                  setCatId(null);
                  setTxId(null);
                  setItemId(null);
                }}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  // Level 2 (only when 3+ or always when 4+ once year picked): Months
  if (levels >= 3 && (levels < 4 || year)) {
    slides.push({
      key: `months-${year?.id ?? "x"}`,
      tabTitle: year ? year.name : "Months",
      onBack: levels >= 4 ? () => setYearId(null) : undefined,
      content: (
        <ul className="p-2">
          {(year?.months ?? []).map((m) => (
            <li key={m.id}>
              <Row
                title={m.name}
                sub={`${m.cats.length} categories`}
                right={`$${sumMonth(m).toFixed(0)}`}
                active={monthId === m.id}
                onClick={() => {
                  setMonthId(m.id);
                  setCatId(null);
                  setTxId(null);
                  setItemId(null);
                }}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  // Categories slide (root for levels=2, child for 3+)
  if (levels === 2 || (levels >= 3 && month)) {
    slides.push({
      key: `cats-${month?.id ?? "x"}`,
      tabTitle: levels === 2 ? "Categories" : month?.name ?? "Categories",
      onBack: levels >= 3 ? () => setMonthId(null) : undefined,
      content: (
        <ul className="p-2">
          {(month?.cats ?? []).map((c) => (
            <li key={c.id}>
              <Row
                title={`${c.emoji}  ${c.name}`}
                sub={`Budget $${c.budget}`}
                right={`$${sumCat(c).toFixed(0)}`}
                active={catId === c.id}
                onClick={() => {
                  setCatId(c.id);
                  setTxId(null);
                  setItemId(null);
                }}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  // Transactions
  if (cat) {
    slides.push({
      key: `txs-${cat.id}`,
      tabTitle: cat.name,
      onBack: () => setCatId(null),
      content: (
        <ul className="p-2">
          {cat.txs.map((t) => (
            <li key={t.id}>
              <Row
                title={t.merchant}
                sub={t.date}
                right={`$${t.amount.toFixed(2)}`}
                active={txId === t.id}
                onClick={() => {
                  setTxId(t.id);
                  setItemId(null);
                }}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  // Level 5: line items
  if (levels >= 5 && tx) {
    slides.push({
      key: `items-${tx.id}`,
      tabTitle: tx.merchant,
      onBack: () => setTxId(null),
      content: (
        <ul className="p-2">
          {tx.items.map((i) => (
            <li key={i.id}>
              <Row
                title={i.label}
                right={`$${i.amount.toFixed(2)}`}
                active={itemId === i.id}
                onClick={() => setItemId(i.id)}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  // Final detail slide (deepest currently-selected node).
  // At 5 levels we only show detail once an item is picked, so the items
  // list isn't skipped over when a transaction is selected.
  const deepest =
    (levels >= 5
      ? item && { title: item.label, amount: item.amount, ctx: `${tx?.merchant}` }
      : tx && { title: tx.merchant, amount: tx.amount, ctx: `${cat?.name} · ${tx.date}` }) ||
    null;

  if (deepest) {
    slides.push({
      key: `detail-${deepest.title}`,
      tabTitle: "Detail",
      size: "2/3",
      onBack: () =>
        levels >= 5 && item ? setItemId(null) : setTxId(null),
      onEdit: () => {},
      content: (
        <div className="p-6">
          <div className="text-xs uppercase tracking-wider text-slate-500">{deepest.ctx}</div>
          <div className="mt-1 text-4xl font-bold">${deepest.amount.toFixed(2)}</div>
          <div className="text-slate-600">{deepest.title}</div>
          <div className="mt-6 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
            Final slide at depth {levels}. With <code>size: "2/3"</code> it takes ~⅔ of the
            desktop container, ½ on tablet, full width on mobile.
          </div>
        </div>
      ),
    });
  }

  const hasSelection =
    (levels >= 4 && yearId !== null) ||
    (levels === 3 && monthId !== null) ||
    (levels === 2 && catId !== null);

  return (
    <MultiWidget
      eyebrow={`${levels}-level drill-down`}
      title="Budget"
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
    />
  );
}
