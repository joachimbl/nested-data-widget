import React, { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AreaChart, Area, XAxis, YAxis, ReferenceLine, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowLeft, ArrowRight, Plus, MoreHorizontal, X, Check, Wallet, Target, Sparkles } from "@/components/icon";
import { kr, krShort, type Category, type Status, type Receipt, type ReceiptLine, type View } from "@/lib/budget-types";
import { useIsMobile } from "@/hooks/use-mobile";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

type ExploreRowProps = {
  onClick: () => void;
  left?: React.ReactNode;
  name: string;
  helper?: string;
  spent: number;
  budget: number;
  status: Status;
  isActive?: boolean;
  hasSelection?: boolean;
  alertLabel?: string;
};
type ReceiptListProps = {
  list: (Receipt & { label?: string; cadence?: string; expected?: number })[];
  activeIndex?: number;
  onPick: (i: number) => void;
};

type EditTag = { key: string; name: string };
type EditTarget = {
  kind: "cat" | "post" | "item" | "cats";
  key: string;
  label: string;
  name: string;
  tagsLabel?: string;
  tags?: EditTag[];
};

type CarouselSlide = {
  key: string;
  tabTitle?: string;
  onBack?: () => void;
  variant?: "default" | "dark";
  edit?: EditTarget;
  isSpend?: boolean;
  hideOnNarrow?: boolean;
  content: React.ReactNode;
};

type PathState = {
  cat?: string;
  post?: string;
  item?: string;
  receipt?: number;
  dream?: string;
  dreamReceipt?: number;
};

function BudgetHeader({
  name,
  period,
  spent,
  budget,
  status,
}: {
  name: string;
  period: string;
  spent: number;
  budget: number;
  status?: Status;
}) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  const remaining = Math.max(budget - spent, 0);
  const overBy = Math.max(spent - budget, 0);
  const barClass = status === "over" ? "bg-rose-500" : status === "warn" ? "bg-sun-400" : "bg-mint-500";
  const metaClass = over ? "text-rose-600" : "text-mint-700";
  return (
    <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-cream-100">
      <div className="flex items-baseline justify-between gap-3">
        <div className="font-display text-xl font-bold tracking-tight text-mint-950 truncate">{name}</div>
        <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/50 shrink-0">{period}</div>
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(spent)}</span>
        <span className="text-[12px] font-bold text-mint-950/55 font-numeric tabular shrink-0">af {kr(budget)}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-cream-200 overflow-hidden">
        <div className={`h-full ${barClass} rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <div className={`mt-1.5 text-[11px] font-bold font-numeric tabular ${metaClass}`}>
        {over ? `${kr(overBy)} over budget` : `${kr(remaining)} tilbage`}
      </div>
    </div>
  );
}

export function CategoryPostsCarousel({
  categories: cats,
  dreams = [],
  onNavigate,
  ExploreRow,
  ReceiptList,
  fullHeight = false,
  showOverview = true,
}: {
  categories: Category[];
  dreams?: Array<{ key: string; name: string; monthly: number; saved: number; target: number; deadline: string }>;
  onNavigate: (v: View) => void;
  ExploreRow: ComponentType<ExploreRowProps>;
  ReceiptList: ComponentType<ReceiptListProps>;
  fullHeight?: boolean;
  showOverview?: boolean;
}) {
  const [path, setPath] = useState<PathState>({});
  const isMobile = useIsMobile();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    loop: false,
  });
  const userScrollRef = useRef(false);
  const programmaticRef = useRef(false);
  const backTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  type Overrides = {
    cats: Record<string, { name?: string }>;
    posts: Record<string, { name?: string; itemNames?: Record<string, string> }>;
    items: Record<string, { name?: string }>;
  };
  const [overrides, setOverrides] = useState<Overrides>({ cats: {}, posts: {}, items: {} });
  const catName = (k: string, fallback: string) => overrides.cats[k]?.name ?? fallback;
  const postName = (k: string, fallback: string) => overrides.posts[k]?.name ?? fallback;
  const itemName = (postKey: string, itemKey: string, fallback: string) =>
    overrides.posts[postKey]?.itemNames?.[itemKey] ?? overrides.items[itemKey]?.name ?? fallback;

  const [editOpen, setEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<EditTarget | null>(null);
  const pathRef = useRef(path);
  useEffect(() => {
    pathRef.current = path;
  }, [path]);

  useEffect(() => {
    return () => {
      if (backTimeoutRef.current) clearTimeout(backTimeoutRef.current);
    };
  }, []);

  const previousPath = (current: PathState): PathState => {
    if (typeof current.dreamReceipt === "number") return { dream: current.dream };
    if (current.dream) return {};
    if (typeof current.receipt === "number") {
      return current.item
        ? { cat: current.cat, post: current.post, item: current.item }
        : { cat: current.cat, post: current.post };
    }
    if (current.item) return { cat: current.cat, post: current.post };
    if (current.post) return { cat: current.cat };
    if (current.cat) return {};
    return {};
  };

  const animateBackTo = (nextPath: PathState) => {
    if (backTimeoutRef.current) clearTimeout(backTimeoutRef.current);
    programmaticRef.current = true;
    userScrollRef.current = false;

    if (emblaApi?.canScrollPrev()) {
      emblaApi.scrollPrev();
      backTimeoutRef.current = setTimeout(() => {
        setPath(nextPath);
        backTimeoutRef.current = null;
        setTimeout(() => {
          programmaticRef.current = false;
        }, 220);
      }, 330);
      return;
    }

    setPath(nextPath);
    requestAnimationFrame(() => {
      programmaticRef.current = false;
    });
  };
  const openEdit = (t: EditTarget) => {
    setEditTarget(t);
    setEditOpen(true);
  };
  const saveEdit = (next: { name: string; tags?: EditTag[] }) => {
    if (!editTarget) return;
    setOverrides((prev) => {
      const o = { cats: { ...prev.cats }, posts: { ...prev.posts }, items: { ...prev.items } };
      if (editTarget.kind === "cat") {
        o.cats[editTarget.key] = { name: next.name };
        (next.tags ?? []).forEach((t) => {
          const prev = o.posts[t.key];
          o.posts[t.key] = { name: t.name, itemNames: prev?.itemNames ?? {} };
        });
      } else if (editTarget.kind === "cats") {
        (next.tags ?? []).forEach((t) => {
          o.cats[t.key] = { name: t.name };
        });
      } else if (editTarget.kind === "post") {
        const itemNames: Record<string, string> = {};
        (next.tags ?? []).forEach((t) => (itemNames[t.key] = t.name));
        o.posts[editTarget.key] = { name: next.name, itemNames };
      } else {
        o.items[editTarget.key] = { name: next.name };
      }
      return o;
    });
    setEditOpen(false);
  };

  // ---- Tag overrides for individual receipt lines ----
  const receiptKey = (r: Receipt) => `${r.vendor}|${r.date}`;
  const [tagOverrides, setTagOverrides] = useState<Record<string, Record<number, string>>>({});
  const [extraTags, setExtraTags] = useState<string[]>([]);
  const lineTag = (r: Receipt, i: number): string | undefined => tagOverrides[receiptKey(r)]?.[i] ?? r.lines[i]?.tag;

  // Collect all receipts globally for tag-overview computations
  const allReceipts = useMemo<Receipt[]>(() => {
    const out: Receipt[] = [];
    cats.forEach((c) =>
      c.posts.forEach((p) => {
        (p.seneste ?? []).forEach((r) => out.push(r));
        (p.items ?? []).forEach((it) => (it.seneste ?? []).forEach((r) => out.push(r)));
      }),
    );
    return out;
  }, [cats]);

  const allTags = useMemo<string[]>(() => {
    const s = new Set<string>();
    allReceipts.forEach((r) =>
      r.lines.forEach((_, i) => {
        const t = lineTag(r, i);
        if (t) s.add(t);
      }),
    );
    extraTags.forEach((t) => s.add(t));
    return Array.from(s).sort((a, b) => a.localeCompare(b, "da"));
  }, [allReceipts, tagOverrides, extraTags]);

  const [tagDialog, setTagDialog] = useState<{
    receipt: Receipt;
    lineIndex: number;
    tag: string;
  } | null>(null);

  const assignTag = (rk: string, idx: number, tag: string) => {
    setTagOverrides((prev) => ({
      ...prev,
      [rk]: { ...(prev[rk] ?? {}), [idx]: tag },
    }));
  };
  const addExtraTag = (tag: string) => {
    const v = tag.trim().slice(0, 40);
    if (!v) return;
    setExtraTags((cur) => (cur.includes(v) || allTags.includes(v) ? cur : [...cur, v]));
  };

  const cat = path.cat ? (cats.find((c) => c.key === path.cat) ?? null) : null;
  const post = cat && path.post ? (cat.posts.find((p) => p.key === path.post) ?? null) : null;
  const item = post && path.item ? (post.items?.find((it) => it.key === path.item) ?? null) : null;

  const isMerged = !!cat && cat.posts.length > 0 && cat.posts.every((p) => !p.items || p.items.length === 0);
  const mergedReceipts: (Receipt & { label?: string; __postKey?: string })[] =
    isMerged && cat
      ? cat.posts.flatMap((p) => (p.seneste ?? []).map((r) => ({ ...r, label: p.name, __postKey: p.key })))
      : [];
  const filteredMerged = path.post ? mergedReceipts.filter((r) => r.__postKey === path.post) : mergedReceipts;

  const isPostMerged = !!post && !!post.items && post.items.length > 0;
  const mergedPostReceipts: (Receipt & { label?: string; __itemKey?: string; cadence?: string; expected?: number })[] =
    isPostMerged && post
      ? (post.items ?? []).flatMap((it) =>
          (it.seneste ?? []).map((r) => {
            const f = it.faste?.find(
              (x) => r.vendor === x.name || r.vendor.toLowerCase().includes(x.name.toLowerCase()),
            );
            return { ...r, label: it.name, __itemKey: it.key, cadence: f?.cadence, expected: f?.amount };
          }),
        )
      : [];
  const filteredPostMerged = path.item
    ? mergedPostReceipts.filter((r) => r.__itemKey === path.item)
    : mergedPostReceipts;

  const receiptSource: (Receipt & { label?: string })[] | undefined = isMerged
    ? filteredMerged
    : isPostMerged
      ? filteredPostMerged
      : (item?.seneste ?? (post && !post.items ? post.seneste : undefined));
  const receipt = typeof path.receipt === "number" ? (receiptSource?.[path.receipt] ?? null) : null;

  const slides: CarouselSlide[] = [];

  // ---- Overview slide (visible only when multiple slides fit) ----
  const totSpent = cats.reduce((s, c) => s + c.spent, 0);
  const totBudget = cats.reduce((s, c) => s + c.budget, 0);
  const tilbage = Math.max(totBudget - totSpent, 0);
  const totDiff = totSpent - totBudget;
  const daysLeft = 11;
  const perDay = tilbage > 0 ? Math.round(tilbage / daysLeft) : 0;
  const totPct = totBudget > 0 ? Math.min(Math.round((totSpent / totBudget) * 100), 999) : 0;
  const monthLabel = "Marts 2026";
  const daysInMonth = 31;
  const currentDay = daysInMonth - daysLeft;
  const spendSeries = useMemo(() => {
    // Pseudo-random daily weights (seeded, stable across renders)
    const weights = Array.from({ length: daysInMonth }, (_, i) => {
      const s = Math.sin((i + 1) * 12.9898) * 43758.5453;
      const r = s - Math.floor(s); // 0..1
      // weekends slightly higher
      const dow = (i + 6) % 7; // arbitrary phase
      const weekendBoost = dow === 0 || dow === 6 ? 1.4 : 1;
      return (0.6 + r * 0.8) * weekendBoost;
    });
    const pastWeightSum = weights.slice(0, currentDay).reduce((a, b) => a + b, 0) || 1;
    const dailyBudget = totBudget / daysInMonth;
    let cumActual = 0;
    let cumProjected = 0;
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      if (day <= currentDay) {
        cumActual += (weights[i] / pastWeightSum) * totSpent;
        cumProjected = cumActual;
        return { day, actual: Math.round(cumActual), projected: Math.round(cumActual) };
      }
      cumProjected += dailyBudget * (totSpent / (dailyBudget * currentDay || 1));
      return { day, actual: null as number | null, projected: Math.round(cumProjected) };
    });
  }, [totBudget, totSpent, currentDay]);


  if (!isMobile && showOverview)
    slides.push({
      key: "overview",
      isSpend: true,
      hideOnNarrow: true,
      variant: "dark",
      content: (
        <div className="relative h-full px-6 sm:px-8 py-7 text-cream-50 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-mint-500/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-mint-400/10 blur-3xl"
          />
          <div className="relative flex flex-col h-full gap-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-mint-300/90">
                <Sparkles className="h-3.5 w-3.5" />
                {monthLabel}
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-cream-50/45">Status</div>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-mint-300/80">
                Brugt af {kr(totBudget)}
              </div>
              <div className="font-display font-bold tracking-tight font-numeric tabular text-cream-50 mt-2 text-[clamp(2.25rem,4.5cqw,3.5rem)] leading-[0.95]">
                {kr(totSpent)}
              </div>
              <div className="mt-2 text-sm font-bold text-mint-200">
                {totDiff >= 0 ? `${kr(totDiff)} over budget` : `${kr(tilbage)} tilbage at bruge`}
              </div>
              <div className="mt-4 h-24 -mx-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spendSeries} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="overviewSpendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#6ee7b7" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      ticks={[1, 10, 20, 31]}
                      tick={{ fill: "rgba(254,252,232,0.45)", fontSize: 10, fontWeight: 700 }}
                      tickFormatter={(d) => `${d}.`}
                      interval={0}
                    />
                    <YAxis hide domain={[0, Math.max(totBudget, totSpent) * 1.05]} />
                    <ReferenceLine y={totBudget} stroke="#fda4af" strokeDasharray="3 3" strokeWidth={1} />
                    <ReferenceLine x={currentDay} stroke="rgba(254,252,232,0.35)" strokeDasharray="2 2" />
                    <Tooltip
                      cursor={{ stroke: "rgba(254,252,232,0.35)" }}
                      contentStyle={{
                        background: "#022c22",
                        border: "1px solid #134e4a",
                        borderRadius: 10,
                        fontSize: 11,
                        color: "#ecfdf5",
                      }}
                      labelFormatter={(d) => `${d}. marts`}
                      formatter={(v: number | null, name) => [
                        v == null ? "—" : krShort(v),
                        name === "projected" ? "Forventet" : "Forbrug",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="projected"
                      stroke="#a7f3d0"
                      strokeDasharray="4 3"
                      strokeWidth={1.5}
                      fill="none"
                      isAnimationActive={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stroke="#6ee7b7"
                      strokeWidth={2.25}
                      fill="url(#overviewSpendGrad)"
                      connectNulls={false}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold">
                <span className="text-cream-50/45">{totPct} % af budget</span>
                <span className="text-mint-300/80 font-numeric tabular">{daysLeft} dage tilbage</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-auto">
              <div className="rounded-2xl border border-mint-800/70 bg-mint-900/40 p-3.5 flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-mint-800/80 flex items-center justify-center text-mint-200 shrink-0">
                  <Wallet className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">Tilbage</div>
                  <div
                    className={`font-display font-bold tabular font-numeric text-lg leading-tight ${tilbage === 0 ? "text-rose-300" : "text-cream-50"}`}
                  >
                    {kr(tilbage)}
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-mint-800/70 bg-mint-900/40 p-3.5 flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-mint-800/80 flex items-center justify-center text-mint-200 shrink-0">
                  <Target className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">Snit pr. dag</div>
                  <div className="font-display font-bold tabular font-numeric text-lg leading-tight text-cream-50">
                    {kr(perDay)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    });

  slides.push({
    key: "cats",
    tabTitle: "Kategorier",
    edit: {
      kind: "cats",
      key: "__cats__",
      label: "Rediger kategorier",
      name: "Kategorier",
      tagsLabel: "Kategorier",
      tags: cats.map((c) => ({ key: c.key, name: catName(c.key, c.name) })),
    },
    content: (
      <>
        {cats.map((c) => {
          const overPosts = c.posts.filter(
            (p) => p.status === "over" || (p.items?.some((it) => it.status === "over") ?? false),
          );
          const alertLabel = overPosts.length
            ? overPosts.length === 1
              ? `${postName(overPosts[0].key, overPosts[0].name)} over budget`
              : `${overPosts.length} poster over budget`
            : undefined;
          return (
            <ExploreRow
              key={c.key}
              onClick={() => setPath((p) => (p.cat === c.key ? {} : { cat: c.key }))}
              left={<c.icon className="h-5 w-5" />}
              name={catName(c.key, c.name)}
              spent={c.spent}
              budget={c.budget}
              status={c.status}
              isActive={c.key === path.cat}
              hasSelection={!!path.cat || !!path.dream}
              alertLabel={alertLabel}
            />
          );
        })}
        {dreams.map((d) => {
          const pct = d.target > 0 ? Math.min(100, Math.round((d.saved / d.target) * 100)) : 0;
          return (
            <ExploreRow
              key={d.key}
              onClick={() => setPath((p) => (p.dream === d.key ? {} : { dream: d.key }))}
              left={<Sparkles className="h-5 w-5" />}
              name={d.name}
              helper={`${pct}% · ${d.deadline}`}
              spent={d.saved}
              budget={d.target}
              status="ok"
              isActive={d.key === path.dream}
              hasSelection={!!path.dream || !!path.cat}
            />
          );
        })}
      </>
    ),
  });

  const dream = path.dream ? (dreams.find((d) => d.key === path.dream) ?? null) : null;
  const dreamDeposits: Receipt[] = dream
    ? (() => {
        const n = Math.max(1, Math.round(dream.saved / Math.max(1, dream.monthly)));
        const months = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
        const now = new Date(2026, 2, 1); // mar 2026 reference
        const out: Receipt[] = [];
        let remaining = dream.saved;
        for (let i = 0; i < n; i++) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
          const amt = i === n - 1 ? remaining : dream.monthly;
          remaining -= amt;
          out.push({
            vendor: `Overførsel til ${dream.name}`,
            date: `1. ${months[d.getMonth()]} ${d.getFullYear()}`,
            amount: amt,
            account: "Lønkonto",
            lines: [{ label: `Månedlig opsparing · ${dream.name}`, amount: amt }],
          });
        }
        return out;
      })()
    : [];
  const dreamReceipt =
    dream && typeof path.dreamReceipt === "number" ? (dreamDeposits[path.dreamReceipt] ?? null) : null;

  if (dream) {
    const pct = dream.target > 0 ? Math.min(100, Math.round((dream.saved / dream.target) * 100)) : 0;
    slides.push({
      key: `dream-${dream.key}`,
      isSpend: true,
      tabTitle: dream.name,
      onBack: () => animateBackTo({}),
      content: (
        <>
          <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-cream-100">
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-display text-xl font-bold tracking-tight text-mint-950">{dream.name}</div>
              <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/50">{dream.deadline}</div>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(dream.saved)}</span>
              <span className="text-[12px] font-bold text-mint-950/55 font-numeric tabular">af {kr(dream.target)}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-cream-200 overflow-hidden">
              <div className="h-full bg-mint-500" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-1 text-[11px] text-mint-950/50 font-bold">
              {pct}% sparet op · {kr(dream.monthly)}/md
            </div>
          </div>
          <ReceiptList
            list={dreamDeposits}
            activeIndex={path.dreamReceipt}
            onPick={(i: number) =>
              setPath((cur) => (cur.dreamReceipt === i ? { dream: cur.dream } : { dream: cur.dream, dreamReceipt: i }))
            }
          />
        </>
      ),
    });
  }

  if (dreamReceipt) {
    slides.push({
      key: `dream-receipt-${path.dreamReceipt}`,
      tabTitle: "Indbetaling",
      onBack: () => animateBackTo({ dream: pathRef.current.dream }),
      content: (
        <div className="px-5 sm:px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="font-display text-2xl font-bold tracking-tight">{dreamReceipt.vendor}</div>
            <div className="text-xs font-bold text-mint-950/50 font-numeric tabular">{dreamReceipt.date}</div>
          </div>
          <div className="text-xs text-mint-950/55 font-bold mt-1">Overført fra {dreamReceipt.account}</div>
          <div className="mt-4 space-y-1.5">
            {dreamReceipt.lines.map((l, i) => (
              <div key={i} className="flex items-center justify-between gap-2 text-sm py-1">
                <span className="text-mint-950/80 font-bold truncate">{l.label}</span>
                <span className="font-numeric tabular font-bold text-mint-950 shrink-0">{kr(l.amount)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-cream-200 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">I alt</span>
            <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(dreamReceipt.amount)}</span>
          </div>
        </div>
      ),
    });
  }

  if (cat && !isMerged) {
    slides.push({
      key: `posts-${cat.key}`,
      tabTitle: catName(cat.key, cat.name),
      onBack: () => animateBackTo(post ? { cat: cat.key } : {}),
      edit: {
        kind: "cat",
        key: cat.key,
        label: `Rediger ${catName(cat.key, cat.name)}`,
        name: catName(cat.key, cat.name),
        tagsLabel: "Poster",
        tags: cat.posts.map((p) => ({ key: p.key, name: postName(p.key, p.name) })),
      },
      content:
        cat.posts.length === 0 ? (
          <div className="text-center py-10 px-5">
            <div className="mx-auto h-10 w-10 rounded-xl bg-cream-50 border border-dashed border-cream-300 flex items-center justify-center text-mint-950/40 mb-2">
              <Plus className="h-4 w-4" />
            </div>
            <div className="text-sm font-bold text-mint-950">Ingen poster endnu</div>
            <button
              onClick={() => onNavigate({ level: "category", cat: cat.key })}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mint-950 text-cream-50 text-xs font-bold hover:bg-mint-900 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Tilføj første post
            </button>
          </div>
        ) : (
          <>
            <BudgetHeader
              name={catName(cat.key, cat.name)}
              period={monthLabel}
              spent={cat.spent}
              budget={cat.budget}
              status={cat.status}
            />
            {cat.posts.map((p) => {
              const overItems = p.items?.filter((it) => it.status === "over") ?? [];
              const alertLabel = overItems.length
                ? overItems.length === 1
                  ? `${itemName(p.key, overItems[0].key, overItems[0].name)} over budget`
                  : `${overItems.length} ting over budget`
                : undefined;
              return (
                <ExploreRow
                  key={p.key}
                  onClick={() =>
                    setPath((cur) => (cur.post === p.key ? { cat: cur.cat } : { cat: cur.cat, post: p.key }))
                  }
                  name={postName(p.key, p.name)}
                  helper={p.helper}
                  spent={p.spent}
                  budget={p.budget}
                  status={p.status}
                  isActive={p.key === path.post}
                  hasSelection={!!path.post}
                  alertLabel={alertLabel}
                />
              );
            })}
          </>
        ),
    });
  }

  if (cat && isMerged) {
    slides.push({
      key: `merged-${cat.key}`,
      isSpend: true,
      tabTitle: catName(cat.key, cat.name),
      onBack: () => animateBackTo(path.post ? { cat: cat.key } : {}),
      edit: {
        kind: "cat",
        key: cat.key,
        label: `Rediger ${catName(cat.key, cat.name)}`,
        name: catName(cat.key, cat.name),
        tagsLabel: "Poster",
        tags: cat.posts.map((p) => ({ key: p.key, name: postName(p.key, p.name) })),
      },
      content: (
        <>
          <BudgetHeader
            name={catName(cat.key, cat.name)}
            period={monthLabel}
            spent={cat.spent}
            budget={cat.budget}
            status={cat.status}
          />
          <div className="px-4 sm:px-5 pt-4 pb-3 flex flex-wrap gap-1.5 border-b border-cream-100">
            <button
              onClick={() => setPath({ cat: cat.key })}
              aria-pressed={!path.post}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                !path.post
                  ? "bg-mint-950 text-cream-50 border-mint-950"
                  : "bg-transparent text-mint-950/70 border-cream-300 hover:bg-cream-50 hover:text-mint-950"
              }`}
            >
              Alle
            </button>
            {cat.posts.map((p) => {
              const active = path.post === p.key;
              return (
                <button
                  key={p.key}
                  onClick={() =>
                    setPath((cur) => ({
                      cat: cur.cat,
                      post: active ? undefined : p.key,
                    }))
                  }
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                    active
                      ? "bg-mint-950 text-cream-50 border-mint-950"
                      : "bg-transparent text-mint-950/70 border-cream-300 hover:bg-cream-50 hover:text-mint-950"
                  }`}
                >
                  {postName(p.key, p.name)}
                </button>
              );
            })}
          </div>
          <ReceiptList
            list={filteredMerged}
            activeIndex={path.receipt}
            onPick={(i: number) =>
              setPath((cur) =>
                cur.receipt === i ? { cat: cur.cat, post: cur.post } : { cat: cur.cat, post: cur.post, receipt: i },
              )
            }
          />
        </>
      ),
    });
  }

  if (post && !isMerged) {
    if (post.items && post.items.length > 0) {
      slides.push({
        key: `merged-post-${post.key}`,
        isSpend: true,
        tabTitle: postName(post.key, post.name),
        onBack: () => animateBackTo({ cat: path.cat }),
        edit: item
          ? {
              kind: "item",
              key: item.key,
              label: `Rediger ${itemName(post.key, item.key, item.name)}`,
              name: itemName(post.key, item.key, item.name),
            }
          : {
              kind: "post",
              key: post.key,
              label: `Rediger ${postName(post.key, post.name)}`,
              name: postName(post.key, post.name),
              tagsLabel: "Tags",
              tags: (post.items ?? []).map((it) => ({
                key: it.key,
                name: itemName(post.key, it.key, it.name),
              })),
            },
        content: (
          <>
            <BudgetHeader
              name={postName(post.key, post.name)}
              period={monthLabel}
              spent={post.spent}
              budget={post.budget}
              status={post.status}
            />
            <div className="px-4 sm:px-5 pt-4 pb-3 flex flex-wrap gap-1.5 border-b border-cream-100">
              <button
                onClick={() => setPath({ cat: path.cat, post: post.key })}
                aria-pressed={!path.item}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                  !path.item
                    ? "bg-mint-950 text-cream-50 border-mint-950"
                    : "bg-transparent text-mint-950/70 border-cream-300 hover:bg-cream-50 hover:text-mint-950"
                }`}
              >
                Alle
              </button>
              {(post.items ?? []).map((it) => {
                const active = path.item === it.key;
                return (
                  <button
                    key={it.key}
                    onClick={() =>
                      setPath((cur) => ({
                        cat: cur.cat,
                        post: cur.post,
                        item: active ? undefined : it.key,
                      }))
                    }
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      active
                        ? "bg-mint-950 text-cream-50 border-mint-950"
                        : "bg-transparent text-mint-950/70 border-cream-300 hover:bg-cream-50 hover:text-mint-950"
                    }`}
                  >
                    {itemName(post.key, it.key, it.name)}
                  </button>
                );
              })}
            </div>
            <ReceiptList
              list={filteredPostMerged}
              activeIndex={path.receipt}
              onPick={(i: number) =>
                setPath((cur) =>
                  cur.receipt === i
                    ? { cat: cur.cat, post: cur.post, item: cur.item }
                    : { cat: cur.cat, post: cur.post, item: cur.item, receipt: i },
                )
              }
            />
          </>
        ),
      });
    } else {
      slides.push({
        key: `receipts-${post.key}`,
        isSpend: true,
        tabTitle: postName(post.key, post.name),
        onBack: () => animateBackTo({ cat: path.cat }),
        edit: {
          kind: "post",
          key: post.key,
          label: `Rediger ${postName(post.key, post.name)}`,
          name: postName(post.key, post.name),
        },
        content: (
          <>
            <BudgetHeader
              name={postName(post.key, post.name)}
              period={monthLabel}
              spent={post.spent}
              budget={post.budget}
              status={post.status}
            />
            <ReceiptList
              list={post.seneste ?? []}
              activeIndex={path.receipt}
              onPick={(i: number) =>
                setPath((cur) =>
                  cur.receipt === i ? { cat: cur.cat, post: cur.post } : { cat: cur.cat, post: cur.post, receipt: i },
                )
              }
            />
          </>
        ),
      });
    }
  }

  if (receipt) {
    slides.push({
      key: `receipt-${path.receipt}`,
      tabTitle: "Kvittering",
      onBack: () => animateBackTo(previousPath(pathRef.current)),
      content: (
        <div className="px-5 sm:px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="font-display text-2xl font-bold tracking-tight">{receipt.vendor}</div>
            <div className="text-xs font-bold text-mint-950/50 font-numeric tabular">{receipt.date}</div>
          </div>
          <div className="text-xs text-mint-950/55 font-bold mt-1">Overført fra {receipt.account}</div>
          <div className="mt-4 space-y-1.5">
            {receipt.lines.map((l, i) => {
              const tag = lineTag(receipt, i);
              return (
                <div key={i} className="flex items-center justify-between gap-2 text-xs py-1">
                  <div className="min-w-0 flex-1 flex items-center gap-2">
                    <span className="text-mint-950/80 font-bold truncate">{l.label}</span>
                    {tag ? (
                      <button
                        type="button"
                        onClick={() => setTagDialog({ receipt, lineIndex: i, tag })}
                        className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] bg-mint-50 text-mint-950 border border-mint-200 hover:bg-mint-100 transition-colors"
                      >
                        {tag}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setTagDialog({ receipt, lineIndex: i, tag: "" })}
                        className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] bg-transparent text-mint-950/50 border border-dashed border-cream-300 hover:bg-cream-50"
                      >
                        <Plus className="h-2.5 w-2.5" /> Mærke
                      </button>
                    )}
                  </div>
                  <span className="font-numeric tabular font-bold text-mint-950 shrink-0">{kr(l.amount)}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-cream-200 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">I alt</span>
            <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(receipt.amount)}</span>
          </div>
        </div>
      ),
    });
  }

  const hasPathSelection =
    !!path.cat ||
    !!path.post ||
    !!path.item ||
    typeof path.receipt === "number" ||
    !!path.dream ||
    typeof path.dreamReceipt === "number";

  const clearPathIfAtStart = () => {
    if (!emblaApi || !userScrollRef.current || programmaticRef.current) return;
    const atStart = emblaApi.scrollProgress() <= 0.01 || emblaApi.selectedScrollSnap() === 0;
    if (!atStart) return;
    const currentPath = pathRef.current;
    if (
      currentPath.cat ||
      currentPath.post ||
      currentPath.item ||
      typeof currentPath.receipt === "number" ||
      currentPath.dream ||
      typeof currentPath.dreamReceipt === "number"
    ) {
      setPath({});
    }
    userScrollRef.current = false;
  };

  const handlePrev = () => {
    if (!emblaApi) return;
    if (hasPathSelection) {
      animateBackTo(previousPath(pathRef.current));
      return;
    }
    if (emblaApi.canScrollPrev()) {
      userScrollRef.current = true;
      emblaApi.scrollPrev();
      requestAnimationFrame(clearPathIfAtStart);
      return;
    }
  };

  useEffect(() => {
    if (!emblaApi) return;
    const onSel = () => {
      const nextIndex = emblaApi.selectedScrollSnap();
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
      setSelectedIndex(nextIndex);
      clearPathIfAtStart();
    };
    onSel();
    emblaApi.on("select", onSel);
    emblaApi.on("reInit", onSel);
    emblaApi.on("scroll", clearPathIfAtStart);
    return () => {
      emblaApi.off("select", onSel);
      emblaApi.off("reInit", onSel);
      emblaApi.off("scroll", clearPathIfAtStart);
    };
  }, [emblaApi]);

  const slidesLen = slides.length;
  const prevLenRef = useRef(slidesLen);
  const widthSig = slides.map((s) => (s.hideOnNarrow ? "h" : s.isSpend ? "b" : "s")).join("|");
  const prevSigRef = useRef(widthSig);
  useEffect(() => {
    if (!emblaApi) return;
    const lenChanged = slidesLen !== prevLenRef.current;
    const sigChanged = widthSig !== prevSigRef.current;
    if (!lenChanged && !sigChanged) return;
    programmaticRef.current = true;
    userScrollRef.current = false;
    if (lenChanged) {
      emblaApi.reInit();
      if (slidesLen > prevLenRef.current) {
        requestAnimationFrame(() => emblaApi.scrollTo(slidesLen - 1));
      }
    } else {
      // widths animate via CSS — reInit after transition so snap math matches
      const keep = emblaApi.selectedScrollSnap();
      setTimeout(() => {
        emblaApi.reInit();
        emblaApi.scrollTo(keep, true);
      }, 320);
    }
    prevLenRef.current = slidesLen;
    prevSigRef.current = widthSig;
    const t = setTimeout(() => {
      programmaticRef.current = false;
      userScrollRef.current = false;
    }, 500);
    return () => clearTimeout(t);
  }, [slidesLen, widthSig, emblaApi]);

  const showMobileHeader = isMobile && showOverview;

  return (
    <section className={`space-y-3 min-w-0 max-w-full overflow-hidden ${fullHeight ? "h-full flex flex-col" : ""}`}>
      {showMobileHeader && (
        <div className="md:hidden rounded-t-3xl border border-cream-300 border-b-0 overflow-hidden">
          <div className="relative overflow-hidden text-cream-50 bg-mint-950">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-mint-500/15 blur-3xl"
            />
            <div className="relative px-5 py-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-mint-300/90">
                  <Sparkles className="h-3.5 w-3.5" />
                  {monthLabel}
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-cream-50/45">Status</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-mint-300/80">
                  Brugt af {kr(totBudget)}
                </div>
                <div className="flex items-baseline justify-between gap-2 mt-1">
                  <span className="font-display font-bold tracking-tight font-numeric tabular text-cream-50 text-2xl leading-none">
                    {kr(totSpent)}
                  </span>
                  <span className="text-[11px] font-bold text-mint-200 font-numeric tabular">
                    {totDiff >= 0 ? `${kr(totDiff)} over` : `${kr(tilbage)} tilbage`}
                  </span>
                </div>
                <div className="mt-2 relative h-1.5 rounded-full bg-mint-900/60 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-mint-400 to-mint-300"
                    style={{ width: `${Math.min(totPct, 100)}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold">
                  <span className="text-cream-50/45">{totPct} % af budget</span>
                  <span className="text-mint-300/80 font-numeric tabular">
                    {daysLeft} dage · {kr(perDay)}/dag
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        className={`relative overflow-hidden ${
          fullHeight
            ? "flex-1 min-h-0 flex"
            : showMobileHeader
              ? "rounded-b-3xl md:rounded-3xl border border-t-0 md:border-t border-cream-300"
              : "rounded-3xl border border-cream-300"
        }`}
      >
        <div
          className={`overflow-hidden @container ${fullHeight ? "flex-1 min-w-0" : ""}`}
          ref={emblaRef}
          onPointerDown={() => {
            userScrollRef.current = true;
          }}
          onTouchStart={() => {
            userScrollRef.current = true;
          }}
          onWheel={() => {
            userScrollRef.current = true;
          }}
        >
          <div className={`flex items-stretch ${fullHeight ? "h-full" : "h-[440px]"}`}>
            {slides.map((s, idx) => {
              const widthClass = s.hideOnNarrow
                ? "hidden @[640px]:flex @[640px]:basis-1/2 @[960px]:basis-2/3"
                : s.isSpend
                  ? "flex @[640px]:basis-1/2 @[960px]:basis-2/3"
                  : "flex @[640px]:basis-1/2 @[960px]:basis-1/3";
              const hasHeader = !!(s.onBack || s.edit || s.tabTitle);
              return (
                <div
                  key={s.key}
                  onClick={() => {
                    if (idx === 0 && !isMobile && hasPathSelection && showOverview) {
                      handlePrev();
                    }
                  }}
                  style={
                    idx === 0 && !isMobile && showOverview
                      ? {
                          filter: hasPathSelection ? "blur(10px)" : "blur(0px)",
                          clipPath: "inset(0)",
                          transition: "filter 300ms ease-out",
                        }
                      : undefined
                  }
                  className={`relative shrink-0 grow-0 h-full flex-col min-w-0 basis-full transition-[flex-basis] duration-300 ease-out ${widthClass} ${
                    idx > 0 ? "border-l border-cream-200" : ""
                  } ${s.variant === "dark" ? "bg-mint-950" : "bg-white"} ${
                    idx === 0 && !isMobile && hasPathSelection && showOverview ? "cursor-pointer" : ""
                  }`}
                >
                  {hasHeader && (
                    <>
                      {s.onBack && (
                        <button
                          type="button"
                          onClick={s.onBack}
                          aria-label="Tilbage"
                          className="absolute top-2.5 left-2.5 z-30 h-8 w-8 rounded-full bg-cream-50/95 backdrop-blur border border-cream-300 hover:bg-cream-100 flex items-center justify-center text-mint-950 shadow-sm"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                      )}
                      {s.edit && (
                        <button
                          type="button"
                          onClick={() => s.edit && openEdit(s.edit)}
                          aria-label={s.edit.label}
                          className="absolute top-2.5 right-2.5 z-30 h-8 w-8 rounded-full bg-transparent hover:bg-cream-100 flex items-center justify-center text-mint-950"
                        >
                          <MoreHorizontal className="h-5 w-5" />
                        </button>
                      )}
                      {s.tabTitle && (
                        <div className="relative flex items-center justify-center px-12 py-2.5 border-b border-cream-200 h-[49px]">
                          <div
                            className={`text-[11px] uppercase tracking-[0.16em] font-bold truncate text-center ${s.variant === "dark" ? "text-cream-50/70" : "text-mint-950/60"}`}
                          >
                            {s.tabTitle}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                  <div className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">{s.content}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <EditTargetDialog open={editOpen} target={editTarget} onOpenChange={setEditOpen} onSave={saveEdit} />

      <TagDialog
        state={tagDialog}
        onClose={() => setTagDialog(null)}
        allTags={allTags}
        allReceipts={allReceipts}
        lineTag={lineTag}
        onAssign={(tag) => {
          if (!tagDialog) return;
          assignTag(receiptKey(tagDialog.receipt), tagDialog.lineIndex, tag);
          setTagDialog({ ...tagDialog, tag });
        }}
        onAddTag={addExtraTag}
      />
    </section>
  );
}

function EditTargetDialog({
  open,
  target,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  target: EditTarget | null;
  onOpenChange: (v: boolean) => void;
  onSave: (next: { name: string; tags?: EditTag[] }) => void;
}) {
  const [name, setName] = useState("");
  const [tags, setTags] = useState<EditTag[]>([]);
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    if (open && target) {
      setName(target.name);
      setTags(target.tags ? target.tags.map((t) => ({ ...t })) : []);
      setNewTag("");
    }
  }, [open, target]);

  if (!target) return null;

  const addTag = () => {
    const v = newTag.trim();
    if (!v) return;
    setTags((cur) => [...cur, { key: `new-${Date.now()}`, name: v.slice(0, 40) }]);
    setNewTag("");
  };

  const updateTag = (i: number, v: string) =>
    setTags((cur) => cur.map((t, idx) => (idx === i ? { ...t, name: v.slice(0, 40) } : t)));

  const removeTag = (i: number) => setTags((cur) => cur.filter((_, idx) => idx !== i));

  const handleSave = () => {
    const trimmed = name.trim().slice(0, 60);
    if (!trimmed) return;
    onSave({
      name: trimmed,
      tags: target.tags
        ? tags.map((t) => ({ key: t.key, name: t.name.trim().slice(0, 40) || t.name })).filter((t) => t.name)
        : undefined,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{target.label}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/60">Navn</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 60))}
              maxLength={60}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-sm font-bold text-mint-950 outline-none focus:border-mint-950 focus:bg-white"
            />
          </div>

          {target.tags && (
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/60">
                {target.tagsLabel ?? "Tags"}
              </label>
              <div className="space-y-1.5">
                {tags.map((t, i) => (
                  <div key={t.key} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={t.name}
                      onChange={(e) => updateTag(i, e.target.value)}
                      maxLength={40}
                      className="flex-1 rounded-full border border-cream-300 bg-cream-50 px-3 py-1.5 text-[12px] font-bold text-mint-950 outline-none focus:border-mint-950 focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => removeTag(i)}
                      aria-label="Fjern"
                      className="h-7 w-7 rounded-full border border-cream-300 bg-cream-50 hover:bg-cream-100 flex items-center justify-center text-mint-950/70"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 pt-1">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value.slice(0, 40))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  maxLength={40}
                  placeholder="Tilføj…"
                  className="flex-1 rounded-full border border-dashed border-cream-300 bg-transparent px-3 py-1.5 text-[12px] font-bold text-mint-950 placeholder:text-mint-950/40 outline-none focus:border-mint-950 focus:bg-cream-50"
                />
                <button
                  type="button"
                  onClick={addTag}
                  aria-label="Tilføj tag"
                  className="h-7 w-7 rounded-full bg-mint-950 hover:bg-mint-900 text-cream-50 flex items-center justify-center"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 rounded-full border border-cream-300 bg-cream-50 hover:bg-cream-100 text-mint-950 text-sm font-bold"
          >
            Annuller
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-full bg-mint-950 hover:bg-mint-900 text-cream-50 text-sm font-bold inline-flex items-center gap-1.5"
          >
            <Check className="h-4 w-4" /> Gem
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TagDialog({
  state,
  onClose,
  allTags,
  allReceipts,
  lineTag,
  onAssign,
  onAddTag,
}: {
  state: { receipt: Receipt; lineIndex: number; tag: string } | null;
  onClose: () => void;
  allTags: string[];
  allReceipts: Receipt[];
  lineTag: (r: Receipt, i: number) => string | undefined;
  onAssign: (tag: string) => void;
  onAddTag: (tag: string) => void;
}) {
  const [newTag, setNewTag] = useState("");
  useEffect(() => {
    if (state) setNewTag("");
  }, [state]);

  const stats = useMemo(() => {
    if (!state?.tag) return null;
    const tag = state.tag;
    type Hit = { receipt: Receipt; line: ReceiptLine };
    const hits: Hit[] = [];
    allReceipts.forEach((r) => {
      r.lines.forEach((line, i) => {
        if (lineTag(r, i) === tag) hits.push({ receipt: r, line });
      });
    });
    const total = hits.reduce((s, h) => s + h.line.amount, 0);
    const monthly = new Map<string, number>();
    hits.forEach((h) => {
      // parse "3/3-2026" -> "3-2026"
      const m = h.receipt.date.match(/(\d+)\/(\d+)-(\d+)/);
      const key = m ? `${m[2]}/${m[3]}` : h.receipt.date;
      monthly.set(key, (monthly.get(key) ?? 0) + h.line.amount);
    });
    const months = Array.from(monthly.entries());
    const maxM = Math.max(1, ...months.map(([, v]) => v));
    return { hits, total, months, maxM };
  }, [state, allReceipts, lineTag]);

  return (
    <Dialog open={!!state} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{state?.tag ? state.tag : "Tilføj mærke"}</DialogTitle>
        </DialogHeader>

        {state && (
          <div className="space-y-5">
            {state.tag && stats && (
              <div className="rounded-2xl border border-cream-200 bg-cream-50 p-3 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/60">
                    Forbrug i alt
                  </span>
                  <span className="font-numeric tabular font-bold text-xl text-mint-950">{kr(stats.total)}</span>
                </div>
                <div className="text-[11px] font-bold text-mint-950/55">
                  {stats.hits.length} vare{stats.hits.length === 1 ? "" : "r"} på tværs af{" "}
                  {new Set(stats.hits.map((h) => h.receipt.vendor)).size} butik
                </div>
                {stats.months.length > 0 && (
                  <div className="space-y-1">
                    {stats.months.map(([m, v]) => (
                      <div key={m} className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-mint-950/60 w-12 font-numeric tabular">{m}</span>
                        <div className="flex-1 h-2 rounded-full bg-cream-200 overflow-hidden">
                          <div className="h-full bg-mint-950" style={{ width: `${(v / stats.maxM) * 100}%` }} />
                        </div>
                        <span className="text-[10px] font-bold text-mint-950 font-numeric tabular w-14 text-right">
                          {kr(v)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="pt-2 border-t border-cream-200 max-h-32 overflow-y-auto space-y-1">
                  {stats.hits.slice(0, 12).map((h, i) => (
                    <div key={i} className="flex items-center justify-between text-[12px]">
                      <span className="text-mint-950/75 font-bold truncate">{h.line.label}</span>
                      <span className="text-mint-950/50 font-bold text-[10px] ml-2 shrink-0">{h.receipt.vendor}</span>
                      <span className="font-numeric tabular font-bold text-mint-950 ml-2 shrink-0">
                        {kr(h.line.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/60">
                {state.tag ? "Skift mærke" : "Vælg mærke"}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {allTags.map((t) => {
                  const active = t === state.tag;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => onAssign(t)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                        active
                          ? "bg-mint-950 text-cream-50 border-mint-950"
                          : "bg-transparent text-mint-950/70 border-cream-300 hover:bg-cream-50 hover:text-mint-950"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value.slice(0, 40))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = newTag.trim();
                      if (!v) return;
                      onAddTag(v);
                      onAssign(v);
                      setNewTag("");
                    }
                  }}
                  maxLength={40}
                  placeholder="Nyt mærke…"
                  className="flex-1 rounded-full border border-dashed border-cream-300 bg-transparent px-3 py-1.5 text-[12px] font-bold text-mint-950 placeholder:text-mint-950/40 outline-none focus:border-mint-950 focus:bg-cream-50"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = newTag.trim();
                    if (!v) return;
                    onAddTag(v);
                    onAssign(v);
                    setNewTag("");
                  }}
                  aria-label="Tilføj mærke"
                  className="h-7 w-7 rounded-full bg-mint-950 hover:bg-mint-900 text-cream-50 flex items-center justify-center"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-mint-950 hover:bg-mint-900 text-cream-50 text-sm font-bold inline-flex items-center gap-1.5"
          >
            <Check className="h-4 w-4" /> Færdig
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
