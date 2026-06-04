import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ArrowRight as ChevronRight, ArrowLeft, ArrowRight, Flame, Plus } from "@/components/icon";
import {
  categories,
  totalBudget,
  totalSpent,
  kr,
  krShort,
  statusColor,
  Sparkline,
  TrendChart,
  ProgressBar,
  StatusPill,
  Stat,
  ReceiptView,
  type Status,
  type Category,
  type Item,
  type Receipt,
} from "./budget";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/budget-flat")({
  head: () => ({
    meta: [
      { title: "Budget (flat) — Myntr" },
      { name: "description", content: "Hele budgettet på én side. Fold ud kun dér, hvor noget kræver opmærksomhed." },
    ],
  }),
  component: BudgetFlatPage,
});

type FilterKey = "all" | "over";

// Auto-expand alle grene der indeholder et overforbrug
function defaultOpen(): { cats: string[]; posts: string[]; items: string[] } {
  const cats: string[] = [];
  const posts: string[] = [];
  const items: string[] = [];
  for (const c of categories) {
    let catHasOver = false;
    for (const p of c.posts) {
      let postHasOver = p.status === "over";
      if (p.items) {
        for (const it of p.items) {
          if (it.status === "over") {
            items.push(`${c.key}/${p.key}/${it.key}`);
            postHasOver = true;
          }
        }
      }
      if (postHasOver) {
        posts.push(`${c.key}/${p.key}`);
        catHasOver = true;
      }
    }
    if (catHasOver) cats.push(c.key);
  }
  return { cats, posts, items };
}

function BudgetFlatPage() {
  const init = useMemo(defaultOpen, []);
  const [openCats, setOpenCats] = useState<string[]>(init.cats);
  const [openPosts, setOpenPosts] = useState<string[]>(init.posts);
  const [openItems, setOpenItems] = useState<string[]>(init.items);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [receipt, setReceipt] = useState<{ r: Receipt; ctx: string } | null>(null);

  const total = totalSpent;
  const totalStatus: Status = total > totalBudget ? "over" : total / totalBudget > 0.9 ? "warn" : "ok";

  const overCount = categories
    .flatMap((c) => c.posts.flatMap((p) => p.items ?? []))
    .filter((i) => i.status === "over").length;

  const visibleCats = filter === "over"
    ? categories.filter((c) => hasOver(c))
    : categories;

  function expandAll() {
    const cats = categories.map((c) => c.key);
    const posts = categories.flatMap((c) => c.posts.map((p) => `${c.key}/${p.key}`));
    const items = categories.flatMap((c) =>
      c.posts.flatMap((p) => (p.items ?? []).map((i) => `${c.key}/${p.key}/${i.key}`)),
    );
    setOpenCats(cats); setOpenPosts(posts); setOpenItems(items);
  }
  function collapseAll() { setOpenCats([]); setOpenPosts([]); setOpenItems([]); }

  return (
    <div className="min-h-screen bg-cream-50 text-mint-950">
      <header className="border-b border-cream-300 bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">myntr.</Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/dashboard" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Dashboard</Link>
            <Link to="/budget" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Budget</Link>
            <Link to="/budget-flat" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">Flat</Link>
            <Link to="/styleguide" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Design</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10 space-y-6">
        <OverviewCard
          monthLabel="Juni 2026"
          shortMonth="Juni"
          spent={totalSpent}
          loft={totalBudget}
          outsideBudget={2788}
        />

        {/* filter + global controls */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="inline-flex items-center gap-1 bg-white border border-cream-300 rounded-full p-1">
            <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
              Alle <span className="opacity-50 ml-1">{categories.length}</span>
            </FilterChip>
            <FilterChip active={filter === "over"} onClick={() => setFilter("over")} tone="rose">
              <Flame className="h-3 w-3" /> Overforbrug <span className="opacity-60 ml-1">{overCount}</span>
            </FilterChip>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-mint-950/60">
            <button onClick={expandAll} className="px-3 py-1.5 rounded-full hover:bg-cream-100">Fold alt ud</button>
            <span className="text-mint-950/20">·</span>
            <button onClick={collapseAll} className="px-3 py-1.5 rounded-full hover:bg-cream-100">Fold sammen</button>
          </div>
        </div>

        {/* Niveau 1: Kategorier */}
        <div className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
          <AccordionPrimitive.Root
            type="multiple"
            value={openCats}
            onValueChange={setOpenCats}
          >
            {visibleCats.map((c, idx) => (
              <AccordionPrimitive.Item
                key={c.key}
                value={c.key}
                className={idx === 0 ? "" : "border-t border-cream-200"}
              >
                <RowTrigger
                  icon={<c.icon className="h-5 w-5" />}
                  name={c.name}
                  spent={c.spent}
                  budget={c.budget}
                  status={c.status}
                  trendData={c.trend}
                  size="lg"
                />
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="px-3 sm:px-5 pb-4 -mt-2">
                    {/* Niveau 2: Poster */}
                    <AccordionPrimitive.Root
                      type="multiple"
                      value={openPosts}
                      onValueChange={setOpenPosts}
                      className="bg-cream-50/60 rounded-2xl border border-cream-200 overflow-hidden"
                    >
                      {c.posts.map((p, pi) => {
                        const id = `${c.key}/${p.key}`;
                        const hasChildren = (p.items?.length ?? 0) > 0;
                        return (
                          <AccordionPrimitive.Item
                            key={p.key}
                            value={id}
                            disabled={!hasChildren}
                            className={pi === 0 ? "" : "border-t border-cream-200"}
                          >
                            <RowTrigger
                              name={p.name}
                              helper={p.helper}
                              spent={p.spent}
                              budget={p.budget}
                              status={p.status}
                              trendData={p.trend}
                              size="md"
                              noChevron={!hasChildren}
                            />
                            {hasChildren && (
                              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                                <div className="px-3 sm:px-4 pb-3 -mt-1">
                                  {p.status === "over" && (
                                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 mb-3 flex items-start gap-3">
                                      <Flame className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                                      <p className="text-sm text-rose-700 leading-relaxed">
                                        <span className="font-bold">{p.name}</span> er over budget. Fold den røde post ud nedenfor for at se hvorfor.
                                      </p>
                                    </div>
                                  )}

                                  {/* Niveau 3: Underposter */}
                                  <AccordionPrimitive.Root
                                    type="multiple"
                                    value={openItems}
                                    onValueChange={setOpenItems}
                                    className="bg-white rounded-xl border border-cream-200 overflow-hidden"
                                  >
                                    {(p.items ?? []).map((it, ii) => {
                                      const iid = `${c.key}/${p.key}/${it.key}`;
                                      return (
                                        <AccordionPrimitive.Item
                                          key={it.key}
                                          value={iid}
                                          className={ii === 0 ? "" : "border-t border-cream-200"}
                                        >
                                          <RowTrigger
                                            name={it.name}
                                            spent={it.spent}
                                            budget={it.budget}
                                            status={it.status}
                                            trendData={it.trend}
                                            size="sm"
                                          />
                                          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                                            <ItemDetails
                                              item={it}
                                              onReceipt={(r) => setReceipt({ r, ctx: `${c.name} · ${p.name} · ${it.name}` })}
                                            />
                                          </AccordionPrimitive.Content>
                                        </AccordionPrimitive.Item>
                                      );
                                    })}
                                  </AccordionPrimitive.Root>
                                </div>
                              </AccordionPrimitive.Content>
                            )}
                          </AccordionPrimitive.Item>
                        );
                      })}
                    </AccordionPrimitive.Root>
                  </div>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </div>

        <p className="text-xs text-mint-950/40 font-bold text-center pt-2">
          Klik på en række for at folde ud · alt åbnes automatisk hvor der er overforbrug
        </p>
      </main>

      {/* Kvittering i Sheet */}
      <Sheet open={!!receipt} onOpenChange={(o) => !o && setReceipt(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md bg-cream-50 border-l-cream-300 overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">
              {receipt?.ctx}
            </SheetTitle>
          </SheetHeader>
          {receipt && (
            <div className="mt-4">
              <ReceiptView receipt={receipt.r} />
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

// ---------- helpers ----------
function hasOver(c: Category): boolean {
  return c.posts.some((p) => p.status === "over" || (p.items?.some((i) => i.status === "over") ?? false));
}

function FilterChip({
  active, onClick, children, tone = "mint",
}: { active: boolean; onClick: () => void; children: React.ReactNode; tone?: "mint" | "rose" }) {
  const activeCls = tone === "rose" ? "bg-rose-500 text-white" : "bg-mint-950 text-cream-50";
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
        active ? activeCls : "text-mint-950/70 hover:bg-cream-100"
      }`}
    >
      {children}
    </button>
  );
}

function RowTrigger({
  icon, name, helper, spent, budget, status, trendData, size, noChevron,
}: {
  icon?: React.ReactNode; name: string; helper?: string;
  spent: number; budget: number; status: Status;
  trendData?: { m: number; v: number }[];
  size: "sm" | "md" | "lg"; noChevron?: boolean;
}) {
  const c = statusColor(status);
  const padding = size === "lg" ? "px-5 sm:px-6 py-5" : size === "md" ? "px-4 sm:px-5 py-4" : "px-4 py-3.5";
  const nameCls = size === "lg" ? "text-base" : "text-sm";
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        disabled={noChevron}
        className={`group w-full text-left ${padding} flex items-center gap-4 hover:bg-cream-100/60 transition-colors disabled:hover:bg-transparent disabled:cursor-default`}
      >
        {!noChevron ? (
          <ChevronRight className="h-4 w-4 text-mint-950/40 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
        ) : (
          <span className="h-4 w-4 shrink-0" />
        )}
        {icon && (
          <div className="shrink-0 h-10 w-10 rounded-xl bg-cream-100 flex items-center justify-center text-mint-950">
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`font-bold text-mint-950 ${nameCls}`}>{name}</span>
            {status !== "ok" && <StatusPill status={status} />}
          </div>
          {helper && <div className="text-xs text-mint-950/50 font-bold mt-0.5">{helper}</div>}
          <div className="mt-2.5 flex items-center gap-3">
            <div className="flex-1"><ProgressBar spent={spent} budget={budget} status={status} /></div>
            <div className="shrink-0 text-right">
              <div className={`font-numeric font-bold tabular text-sm ${c.text}`}>{krShort(spent)}</div>
              <div className="text-[11px] text-mint-950/40 font-bold font-numeric tabular">af {krShort(budget)}</div>
            </div>
          </div>
        </div>
        {trendData && size !== "sm" && (
          <div className="hidden md:block w-20 shrink-0">
            <Sparkline data={trendData} color={status === "over" ? "#fb7185" : status === "warn" ? "#fbbf24" : "#10b981"} height={40} />
          </div>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function ItemDetails({ item, onReceipt }: { item: Item; onReceipt: (r: Receipt) => void }) {
  const fast = item.faste?.reduce((a, f) => a + f.amount, 0) ?? 0;
  const buffer = Math.max(0, item.budget - item.spent);
  const color = item.status === "over" ? "#fb7185" : item.status === "warn" ? "#fbbf24" : "#10b981";

  return (
    <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 bg-cream-50/40">
      {item.status === "over" && item.typical != null && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <div className="text-[11px] uppercase tracking-[0.16em] text-rose-600 font-bold">Hvorfor over?</div>
          <p className="text-sm text-mint-950 mt-1.5 leading-relaxed">
            <span className="font-numeric font-bold tabular text-rose-600">{kr(item.spent)}</span> i marts mod et snit på{" "}
            <span className="font-numeric font-bold tabular">{kr(item.typical)}</span> —{" "}
            <span className="font-numeric font-bold tabular text-rose-600">+{kr(item.spent - item.typical)}</span> mere end normalt.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Stat label="Loft" value={item.loft != null ? kr(item.loft) : "—"} tone={item.status === "over" ? "rose" : "mint"} />
        <Stat label="Typisk" value={item.typical != null ? kr(item.typical) : "—"} sub={item.typical ? "snit 12 mdr" : undefined} />
        <Stat label="Fast" value={kr(fast)} sub="aconto/abo" />
        <Stat label="Buffer" value={kr(buffer)} tone={buffer === 0 ? "rose" : "mint"} />
      </div>

      <div className="bg-white rounded-2xl border border-cream-300 p-4">
        <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold mb-2">Forbrug over året</div>
        <TrendChart data={item.trend} color={color} loft={item.loft} />
      </div>

      {item.faste && item.faste.length > 0 && (
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold mb-2 px-1">Faste betalinger</div>
          <div className="bg-white rounded-2xl border border-cream-300 overflow-hidden">
            {item.faste.map((f, i) => (
              <div key={i} className={`px-4 py-3 flex items-center justify-between gap-3 ${i === 0 ? "" : "border-t border-cream-200"}`}>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-mint-100 text-mint-700 flex items-center justify-center text-xs font-bold">
                    {f.name.slice(0, 1)}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{f.name}</div>
                    <div className="text-[11px] text-mint-950/50 font-bold">{f.cadence}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-numeric font-bold tabular text-sm">{kr(f.amount)}</div>
                  <div className="text-[11px] text-mint-950/50 font-bold">Forventet {f.next}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {item.seneste && item.seneste.length > 0 && (
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold mb-2 px-1">Seneste betalinger</div>
          <div className="bg-white rounded-2xl border border-cream-300 overflow-hidden">
            {item.seneste.map((r, i) => (
              <button
                key={i}
                onClick={() => onReceipt(r)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-cream-50 transition-colors group ${i === 0 ? "" : "border-t border-cream-200"}`}
              >
                <div>
                  <div className="text-sm font-bold">{r.vendor}</div>
                  <div className="text-[11px] text-mint-950/50 font-bold font-numeric tabular">{r.date}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-numeric font-bold tabular text-sm">{kr(r.amount)}</div>
                  <ChevronRight className="h-4 w-4 text-mint-950/30 group-hover:text-mint-950" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* tomme posts uden detalje-data */}
      {!item.faste && !item.seneste && (
        <p className="text-xs text-mint-950/50 font-bold px-1">Ingen yderligere detaljer på denne post.</p>
      )}
    </div>
  );
}

// ============================================================
// OverviewCard — top-of-page summary à la Oversigt
// ============================================================
function OverviewCard({
  monthLabel,
  shortMonth,
  spent,
  loft,
  outsideBudget,
}: {
  monthLabel: string;
  shortMonth: string;
  spent: number;
  loft: number;
  outsideBudget: number;
}) {
  const [showDistribution, setShowDistribution] = useState(false);

  // pr. dag = tilbage / dage tilbage i juni (mock: 0 hvis ingen plads)
  const tilbage = Math.max(0, loft - spent);
  const daysLeft = 24; // juni har 30 dage, mock: 6. juni
  const prDag = tilbage > 0 ? Math.round(tilbage / daysLeft / 10) * 10 : 0;
  const overspent = spent > loft;

  // segmented progress: brugt-andel og en mørkere "fast" del i starten
  const pct = Math.min(100, (spent / loft) * 100);
  const fastPct = Math.min(pct, 25); // de første 25% er "faste"
  const variablePct = Math.max(0, pct - fastPct);

  return (
    <section className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
      {/* Måned-navigation */}
      <div className="flex items-center justify-between px-5 sm:px-6 pt-5">
        <div className="flex items-center gap-2 text-sm font-bold text-mint-950">
          <button
            type="button"
            aria-label="Forrige måned"
            className="h-7 w-7 rounded-full hover:bg-cream-100 flex items-center justify-center"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="font-numeric tabular px-1">{monthLabel}</span>
          <button
            type="button"
            aria-label="Næste måned"
            className="h-7 w-7 rounded-full hover:bg-cream-100 flex items-center justify-center"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/dashboard"
            className="text-sm font-bold text-mint-700 hover:text-mint-800 inline-flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-mint-50"
          >
            Årsoversigt <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 bg-mint-500 hover:bg-mint-600 text-white text-sm font-bold rounded-full pl-3 pr-4 py-1.5 transition-colors"
          >
            <Plus className="h-4 w-4" /> Tilføj
          </button>
        </div>
      </div>

      {/* Budget · måned + loft */}
      <div className="px-5 sm:px-6 pt-5">
        <div className="flex items-end justify-between gap-3">
          <div className="text-[11px] uppercase tracking-[0.18em] text-mint-700 font-bold">
            Budget · {shortMonth}
          </div>
          <div className="text-sm font-bold text-mint-950">
            <span className="font-numeric tabular">{krShort(loft)}</span>{" "}
            <span className="text-mint-950/50">loft</span>
          </div>
        </div>

        {/* Segmenteret progress */}
        <div className="mt-3 h-2.5 w-full rounded-full bg-cream-200 overflow-hidden flex">
          <div
            className="h-full bg-[#a85a2a]"
            style={{ width: `${fastPct}%` }}
            aria-hidden
          />
          <div
            className={`h-full ${overspent ? "bg-rose-500" : "bg-[#c87a3e]"}`}
            style={{ width: `${variablePct}%` }}
            aria-hidden
          />
          <div
            className="h-full bg-cream-300"
            style={{
              width: `${Math.max(0, 100 - pct)}%`,
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent 0 4px, rgba(0,0,0,0.04) 4px 8px)",
            }}
            aria-hidden
          />
        </div>
      </div>

      {/* Stat-kort: brugt / tilbage / pr. dag */}
      <div className="px-5 sm:px-6 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
        <StatBox label="Brugt" value={kr(spent)} tone="ink" />
        <StatBox label="Tilbage" value={kr(tilbage)} tone={overspent ? "rose" : "mint"} />
        <StatBox label="Pr. dag" value={kr(prDag)} tone={prDag === 0 ? "muted" : "mint"} />
      </div>

      {/* Se Oversigt + uden for budget */}
      <div className="px-5 sm:px-6 pt-4 flex items-center justify-between gap-3 flex-wrap">
        <Link
          to="/dashboard"
          className="text-sm font-bold text-mint-700 hover:text-mint-800 inline-flex items-center gap-1"
        >
          Se Oversigt <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <div className="text-sm text-mint-950/60 font-bold">
          <span className="font-numeric tabular text-mint-950/70">
            {krShort(outsideBudget)}
          </span>{" "}
          uden for budget
        </div>
      </div>

      {/* Vis fordeling */}
      <div className="mt-4 border-t border-cream-200">
        <button
          type="button"
          onClick={() => setShowDistribution((v) => !v)}
          className="w-full px-5 sm:px-6 py-3 flex items-center justify-between text-sm font-bold text-mint-950/70 hover:bg-cream-50 transition-colors"
          aria-expanded={showDistribution}
        >
          <span>Vis fordeling</span>
          <ChevronRight
            className={`h-4 w-4 transition-transform duration-200 ${
              showDistribution ? "rotate-90" : ""
            }`}
          />
        </button>
        {showDistribution && (
          <div className="px-5 sm:px-6 pb-5 space-y-2">
            {categories.map((c) => {
              const cPct = (c.spent / c.budget) * 100;
              const col = statusColor(c.status);
              return (
                <div key={c.key} className="flex items-center gap-3">
                  <div className="w-28 shrink-0 text-sm font-bold text-mint-950">
                    {c.name}
                  </div>
                  <div className="flex-1 h-2 rounded-full bg-cream-200 overflow-hidden">
                    <div
                      className={`h-full ${col.bar}`}
                      style={{ width: `${Math.min(100, cPct)}%` }}
                    />
                  </div>
                  <div className="w-32 shrink-0 text-right text-xs font-bold font-numeric tabular text-mint-950/70">
                    {krShort(c.spent)} / {krShort(c.budget)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function StatBox({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "mint" | "rose" | "ink" | "muted";
}) {
  const valueCls =
    tone === "rose"
      ? "text-rose-600"
      : tone === "mint"
      ? "text-mint-700"
      : tone === "muted"
      ? "text-mint-950/40"
      : "text-mint-950";
  return (
    <div className="rounded-2xl bg-cream-50 border border-cream-200 px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-mint-950/50 font-bold">
        {label}
      </div>
      <div className={`mt-1 text-2xl font-numeric font-bold tabular ${valueCls}`}>
        {value}
      </div>
    </div>
  );
}
