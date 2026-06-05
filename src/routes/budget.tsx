import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
  PieChart, Pie, ComposedChart, Line, Legend,
} from "recharts";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ArrowDownRight,
  Home, Utensils, Car, Sparkles, Flame, TrendingUp, Plus, Wallet, Target, Check, X,
} from "@/components/icon";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useIsMobile } from "@/hooks/use-mobile";
import { CategoryPostsCarousel } from "@/components/category-posts-carousel";

export const Route = createFileRoute("/budget")({
  head: () => ({
    meta: [
      { title: "Budget — Myntr" },
      { name: "description", content: "Dyk fra samlet overblik ned til den enkelte kvittering." },
    ],
  }),
  component: BudgetPage,
});

// ---------- formatters ----------
export const kr = (n: number) => `${n.toLocaleString("da-DK")} kr.`;
export const krShort = (n: number) => `${n.toLocaleString("da-DK")} kr`;

// ---------- shared trend ----------
const trend = (base: number, amp: number, spike = 0) =>
  Array.from({ length: 12 }, (_, i) => ({
    m: i + 1,
    v: Math.round(base + Math.sin(i / 1.6) * amp + (i === 11 ? spike : 0) + (i * amp) / 14),
  }));

// ---------- mock data ----------
export type Status = "ok" | "warn" | "over";

export type Category = {
  key: string;
  name: string;
  icon: typeof Home;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  posts: Post[];
};

export type Post = {
  key: string;
  name: string;
  helper?: string;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  items?: Item[];
  seneste?: Receipt[];
};

export type Item = {
  key: string;
  name: string;
  budget: number;
  spent: number;
  status: Status;
  trend: { m: number; v: number }[];
  typical?: number;
  loft?: number;
  faste?: { name: string; amount: number; cadence: string; next: string }[];
  seneste?: Receipt[];
};

export type Receipt = {
  date: string;
  vendor: string;
  amount: number;
  account: string;
  lines: { label: string; amount: number }[];
};

const altidEnergi: Receipt = {
  date: "2/3-2026",
  vendor: "Altid Energi",
  amount: 946,
  account: "Lønkonto · 3409",
  lines: [
    { label: "Aconto", amount: 720 },
    { label: "Transport", amount: 84 },
    { label: "Gebyr", amount: 22 },
    { label: "Afgift til staten", amount: 120 },
  ],
};

const elReceipts: Receipt[] = [
  altidEnergi,
  {
    date: "1/2-2026",
    vendor: "Altid Energi",
    amount: 812,
    account: "Lønkonto · 3409",
    lines: [
      { label: "Aconto", amount: 640 },
      { label: "Transport", amount: 72 },
      { label: "Gebyr", amount: 22 },
      { label: "Afgift til staten", amount: 78 },
    ],
  },
  {
    date: "3/1-2026",
    vendor: "Altid Energi",
    amount: 783,
    account: "Lønkonto · 3409",
    lines: [
      { label: "Aconto", amount: 612 },
      { label: "Transport", amount: 70 },
      { label: "Gebyr", amount: 22 },
      { label: "Afgift til staten", amount: 79 },
    ],
  },
];

const elItem: Item = {
  key: "el",
  name: "El",
  budget: 800,
  spent: 945,
  status: "over",
  trend: trend(640, 90, 280),
  typical: 783,
  loft: 945,
  faste: [
    { name: "Altid Energi", amount: 720, cadence: "Aconto · månedligt", next: "1. apr" },
  ],
  seneste: elReceipts,
};

const vandItem: Item = {
  key: "vand",
  name: "Vand",
  budget: 240,
  spent: 198,
  status: "ok",
  trend: trend(180, 30),
  typical: 205,
  loft: 198,
  faste: [
    { name: "HOFOR", amount: 198, cadence: "Kvartalvis · 66 kr/md", next: "31. maj" },
  ],
  seneste: [
    { date: "15/1-2026", vendor: "HOFOR", amount: 594, account: "Lønkonto · 3409",
      lines: [{ label: "Forbrug", amount: 480 }, { label: "Afledning", amount: 84 }, { label: "Gebyr", amount: 30 }] },
  ],
};

const varmeItem: Item = {
  key: "varme",
  name: "Varme",
  budget: 900,
  spent: 812,
  status: "ok",
  trend: trend(700, 110),
  typical: 845,
  loft: 812,
  faste: [
    { name: "Borup Varmeværk", amount: 2350, cadence: "Kvartalvis · 783 kr/md", next: "31. jul" },
  ],
  seneste: [
    { date: "1/1-2026", vendor: "Borup Varmeværk", amount: 2350, account: "Lønkonto · 3409",
      lines: [{ label: "Forbrug", amount: 1980 }, { label: "Fast bidrag", amount: 290 }, { label: "Afgift", amount: 80 }] },
  ],
};

const forsyning: Post = {
  key: "forsyning",
  name: "Forsyning",
  helper: "F.eks. el, vand, varme",
  budget: 1940,
  spent: 1955,
  status: "over",
  trend: trend(1700, 120, 200),
  items: [elItem, vandItem, varmeItem],
};

const fasteEjer: Post = {
  key: "faste-ejer",
  name: "Faste ejerudgifter",
  helper: "F.eks. ejendomsskat, husforsikring",
  budget: 2300,
  spent: 2280,
  status: "ok",
  trend: trend(2200, 60),
  items: [
    { key: "ejskat", name: "Ejendomsskat", budget: 1800, spent: 1800, status: "ok", trend: trend(1800, 20) },
    { key: "husfors", name: "Husforsikring", budget: 480, spent: 480, status: "ok", trend: trend(480, 10) },
  ],
};

const vedligehold: Post = {
  key: "vedlige",
  name: "Vedligeholdelse",
  helper: "F.eks. maling, havehjælp",
  budget: 600,
  spent: 410,
  status: "ok",
  trend: trend(420, 90),
  items: [
    { key: "have", name: "Havehjælp", budget: 400, spent: 320, status: "ok", trend: trend(320, 40) },
    { key: "maling", name: "Maling & småt", budget: 200, spent: 90, status: "ok", trend: trend(80, 30) },
  ],
};

export const categories: Category[] = [
  {
    key: "bolig",
    name: "Bolig",
    icon: Home,
    budget: 12800,
    spent: 12735,
    status: "warn",
    trend: trend(11200, 380, 600),
    posts: [forsyning, fasteEjer, vedligehold,
      { key: "husleje", name: "Husleje", budget: 8000, spent: 8000, status: "ok", trend: trend(8000, 0) }],
  },
  {
    key: "mad",
    name: "Mad",
    icon: Utensils,
    budget: 4800,
    spent: 4120,
    status: "ok",
    trend: trend(3800, 320),
    posts: [
      { key: "dagligvarer", name: "Dagligvarer", helper: "Netto, Rema, Brugsen", budget: 3600, spent: 3180, status: "ok", trend: trend(3000, 220),
        seneste: [
          { date: "3/3-2026", vendor: "Netto Nørrebro", amount: 412, account: "Lønkonto · 3409",
            lines: [{ label: "Dagligvarer", amount: 380 }, { label: "Pant retur", amount: -8 }, { label: "Pose", amount: 4 }, { label: "Afrunding", amount: 36 }] },
          { date: "1/3-2026", vendor: "Rema 1000", amount: 318, account: "Lønkonto · 3409",
            lines: [{ label: "Dagligvarer", amount: 312 }, { label: "Pose", amount: 6 }] },
          { date: "27/2-2026", vendor: "Netto Nørrebro", amount: 286, account: "Lønkonto · 3409",
            lines: [{ label: "Dagligvarer", amount: 274 }, { label: "Pose", amount: 4 }, { label: "Afrunding", amount: 8 }] },
          { date: "22/2-2026", vendor: "Brugsen", amount: 164, account: "Lønkonto · 3409",
            lines: [{ label: "Dagligvarer", amount: 158 }, { label: "Pose", amount: 6 }] },
        ] },
      { key: "takeaway", name: "Take-away", helper: "Wolt, pizza, sushi", budget: 800, spent: 620, status: "ok", trend: trend(540, 110),
        seneste: [
          { date: "28/2-2026", vendor: "Wolt · Sushi Lovers", amount: 184, account: "Lønkonto · 3409",
            lines: [{ label: "Sushi Lovers", amount: 152 }, { label: "Leveringsgebyr", amount: 25 }, { label: "Drikkepenge", amount: 7 }] },
          { date: "21/2-2026", vendor: "Wolt · Hanoi Street", amount: 142, account: "Lønkonto · 3409",
            lines: [{ label: "Hanoi Street", amount: 118 }, { label: "Leveringsgebyr", amount: 18 }, { label: "Drikkepenge", amount: 6 }] },
          { date: "14/2-2026", vendor: "Pizza Roma", amount: 210, account: "Lønkonto · 3409",
            lines: [{ label: "2 pizzaer", amount: 198 }, { label: "Levering", amount: 12 }] },
        ] },
      { key: "cafe", name: "Café & ude", helper: "Kaffe, brunch", budget: 400, spent: 320, status: "ok", trend: trend(290, 70),
        seneste: [
          { date: "2/3-2026", vendor: "Coffee Collective", amount: 48, account: "Lønkonto · 3409",
            lines: [{ label: "Filter coffee", amount: 42 }, { label: "Pant", amount: 6 }] },
          { date: "23/2-2026", vendor: "Mad & Kaffe", amount: 215, account: "Lønkonto · 3409",
            lines: [{ label: "Brunch", amount: 195 }, { label: "Drikkepenge", amount: 20 }] },
        ] },
    ],
  },
  {
    key: "transport",
    name: "Transport",
    icon: Car,
    budget: 1800,
    spent: 1640,
    status: "ok",
    trend: trend(1500, 130),
    posts: [
      { key: "rejsekort", name: "Rejsekort & bus", helper: "Rejsekort, enkeltbilletter", budget: 900, spent: 840, status: "ok", trend: trend(780, 60),
        seneste: [
          { date: "20/2-2026", vendor: "Rejsekort optankning", amount: 300, account: "Lønkonto · 3409",
            lines: [{ label: "Optankning", amount: 300 }] },
          { date: "12/2-2026", vendor: "DOT enkeltbillet", amount: 24, account: "Lønkonto · 3409",
            lines: [{ label: "2 zoner", amount: 24 }] },
          { date: "5/2-2026", vendor: "Rejsekort optankning", amount: 200, account: "Lønkonto · 3409",
            lines: [{ label: "Optankning", amount: 200 }] },
        ] },
      { key: "delebil", name: "Delebil", helper: "GreenMobility", budget: 600, spent: 540, status: "ok", trend: trend(480, 80),
        seneste: [
          { date: "24/2-2026", vendor: "GreenMobility", amount: 187, account: "Lønkonto · 3409",
            lines: [{ label: "Tur · 42 min", amount: 168 }, { label: "Startgebyr", amount: 19 }] },
          { date: "10/2-2026", vendor: "GreenMobility", amount: 142, account: "Lønkonto · 3409",
            lines: [{ label: "Tur · 31 min", amount: 124 }, { label: "Startgebyr", amount: 18 }] },
        ] },
      { key: "cykel", name: "Cykel & småt", helper: "Service, lygter", budget: 300, spent: 260, status: "ok", trend: trend(220, 40),
        seneste: [
          { date: "10/2-2026", vendor: "Christiania Cykler", amount: 425, account: "Lønkonto · 3409",
            lines: [{ label: "Service", amount: 350 }, { label: "Kæde", amount: 75 }] },
          { date: "2/2-2026", vendor: "Bike Shop", amount: 95, account: "Lønkonto · 3409",
            lines: [{ label: "Lygter", amount: 95 }] },
        ] },
    ],
  },
  {
    key: "fritid",
    name: "Fritid",
    icon: Sparkles,
    budget: 2000,
    spent: 1280,
    status: "ok",
    trend: trend(1100, 220),
    posts: [
      { key: "streaming", name: "Streaming & abo", budget: 350, spent: 348, status: "ok", trend: trend(340, 10),
        items: [
          { key: "spotify", name: "Spotify", budget: 109, spent: 109, status: "ok", trend: trend(109, 0),
            seneste: [
              { date: "1/3-2026", vendor: "Spotify", amount: 109, account: "Lønkonto · 3409",
                lines: [{ label: "Premium · måned", amount: 109 }] },
            ] },
          { key: "netflix", name: "Netflix", budget: 139, spent: 139, status: "ok", trend: trend(139, 0),
            seneste: [
              { date: "5/3-2026", vendor: "Netflix", amount: 139, account: "Lønkonto · 3409",
                lines: [{ label: "Standard · måned", amount: 139 }] },
            ] },
          { key: "nyt", name: "Avis & podcast", budget: 100, spent: 100, status: "ok", trend: trend(100, 0) },
        ] },
      { key: "oplevelser", name: "Oplevelser", helper: "Biograf, koncert, rejser", budget: 1200, spent: 720, status: "ok", trend: trend(600, 180),
        seneste: [
          { date: "22/2-2026", vendor: "Empire Bio", amount: 220, account: "Lønkonto · 3409",
            lines: [{ label: "2 billetter", amount: 180 }, { label: "Popcorn", amount: 40 }] },
          { date: "14/2-2026", vendor: "Vega · Koncert", amount: 480, account: "Lønkonto · 3409",
            lines: [{ label: "2 billetter", amount: 460 }, { label: "Gebyr", amount: 20 }] },
          { date: "5/2-2026", vendor: "DSB · Aarhus tur", amount: 320, account: "Lønkonto · 3409",
            lines: [{ label: "Returbillet", amount: 320 }] },
        ] },
      { key: "sport", name: "Sport", budget: 450, spent: 212, status: "ok", trend: trend(180, 30),
        items: [
          { key: "fitness", name: "Fitness World", budget: 199, spent: 199, status: "ok", trend: trend(199, 0),
            seneste: [
              { date: "1/3-2026", vendor: "Fitness World", amount: 199, account: "Lønkonto · 3409",
                lines: [{ label: "Medlemskab", amount: 199 }] },
            ] },
          { key: "udstyr", name: "Sportsudstyr", budget: 251, spent: 13, status: "ok", trend: trend(10, 5) },
        ] },
    ],
  },
];

export const totalBudget = categories.reduce((a, c) => a + c.budget, 0);
export const totalSpent = categories.reduce((a, c) => a + c.spent, 0);
export const totalTrend = trend(18000, 1200, 1800);

// ---------- view state ----------
export type View =
  | { level: "overview" }
  | { level: "calendar" }
  | { level: "category"; cat: string }
  | { level: "post"; cat: string; post: string }
  | { level: "item"; cat: string; post: string; item: string }
  | { level: "receipt"; cat: string; post: string; item: string; receiptIndex: number };

export function statusColor(s: Status) {
  if (s === "over") return { bar: "bg-rose-500", track: "bg-rose-100", text: "text-rose-600", pill: "bg-rose-50 text-rose-600 border-rose-200" };
  if (s === "warn") return { bar: "bg-sun-400", track: "bg-sun-100", text: "text-sun-700", pill: "bg-sun-50 text-sun-700 border-sun-200" };
  return { bar: "bg-mint-500", track: "bg-mint-100", text: "text-mint-700", pill: "bg-mint-50 text-mint-700 border-mint-200" };
}

export function Sparkline({ data, color = "#10b981", height = 60 }: { data: { m: number; v: number }[]; color?: string; height?: number }) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
          <defs>
            <linearGradient id={`g-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2.25} fill={`url(#g-${color.replace("#", "")})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendChart({ data, color, loft }: { data: { m: number; v: number }[]; color: string; loft?: number }) {
  return (
    <div className="h-44">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="trendG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: "#36544b", fontSize: 11 }} />
          <YAxis hide />
          <Tooltip
            cursor={{ stroke: "#022c22", strokeOpacity: 0.1 }}
            contentStyle={{ background: "white", border: "1px solid #e8dfd1", borderRadius: 12, fontSize: 12 }}
            formatter={(v: number) => [krShort(v), "Forbrug"]}
            labelFormatter={(l) => `Måned ${l}`}
          />
          {loft != null && <ReferenceLine y={loft} stroke="#fb7185" strokeDasharray="4 4" />}
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2.5} fill="url(#trendG)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ProgressBar({ spent, budget, status }: { spent: number; budget: number; status: Status }) {
  const pct = Math.min(120, (spent / budget) * 100);
  const c = statusColor(status);
  return (
    <div className={`relative h-2 rounded-full ${c.track} overflow-hidden`}>
      <div className={`absolute inset-y-0 left-0 ${c.bar} rounded-full transition-all`} style={{ width: `${Math.min(100, pct)}%` }} />
      {pct > 100 && (
        <div className="absolute inset-y-0 right-0 w-1 bg-rose-700 rounded-full" />
      )}
    </div>
  );
}

export function StatusPill({ status }: { status: Status }) {
  if (status !== "over") return null;
  const c = statusColor(status);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${c.pill}`}>
      <ArrowUpRight className="h-3 w-3" />
      Overforbrug
    </span>
  );
}

// ---------- main ----------
function BudgetPage() {
  const [view, setView] = useState<View>({ level: "overview" });
  // Lokale justeringer (rebalance + faste betalinger). Holdes pr. side.
  const [catBudget, setCatBudget] = useState<Record<string, number>>({});
  const [itemBudget, setItemBudget] = useState<Record<string, number>>({});
  const [itemFastDelta, setItemFastDelta] = useState<Record<string, { fasteIndex: number; oldAmount: number; newAmount: number }>>({});

  // Scroll til top når man går dybere (frem), ikke når man går tilbage.
  const depthMap: Record<View["level"], number> = { overview: 0, calendar: 1, category: 1, post: 2, item: 3, receipt: 4 };
  const prevDepth = useRef(depthMap[view.level]);
  const viewKey = JSON.stringify(view);
  useEffect(() => {
    const d = depthMap[view.level];
    if (d > prevDepth.current) window.scrollTo({ top: 0, behavior: "smooth" });
    prevDepth.current = d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewKey]);

  const effCategories = useMemo<Category[]>(() => {
    return categories.map((c) => {
      const posts = c.posts.map((p) => {
        const items = p.items?.map((it) => {
          const id = `${c.key}/${p.key}/${it.key}`;
          const newBudget = itemBudget[id] ?? it.budget;
          const faste = it.faste ? it.faste.map((f, i) => {
            const adj = itemFastDelta[id];
            return adj && adj.fasteIndex === i ? { ...f, amount: adj.newAmount } : f;
          }) : it.faste;
          return { ...it, budget: newBudget, faste };
        });
        const newPostBudget = items ? items.reduce((a, x) => a + x.budget, 0) : p.budget;
        return { ...p, budget: newPostBudget, items };
      });
      const newCatBudget = catBudget[c.key] ?? posts.reduce((a, p) => a + p.budget, 0);
      return { ...c, budget: newCatBudget, posts };
    });
  }, [catBudget, itemBudget, itemFastDelta]);

  const cat = "cat" in view ? effCategories.find((c) => c.key === view.cat) : undefined;
  const post = cat && "post" in view ? cat.posts.find((p) => p.key === view.post) : undefined;
  const item = post && "item" in view ? post.items?.find((i) => i.key === view.item) : undefined;
  const receipt = item && "receiptIndex" in view ? item.seneste?.[view.receiptIndex] : undefined;

  function applyRebalance(next: Record<string, number>) {
    setCatBudget(next);
  }

  function applyFixedAdjust(
    catKey: string, postKey: string, itemKey: string,
    fasteIndex: number, oldAmount: number, newAmount: number, monthlyDelta: number,
  ) {
    const id = `${catKey}/${postKey}/${itemKey}`;
    setItemFastDelta((m) => ({ ...m, [id]: { fasteIndex, oldAmount, newAmount } }));
    setItemBudget((m) => {
      const baseItem = categories.find((c) => c.key === catKey)?.posts.find((p) => p.key === postKey)?.items?.find((i) => i.key === itemKey);
      const current = m[id] ?? baseItem?.budget ?? 0;
      return { ...m, [id]: current + monthlyDelta };
    });
    // hæv også kategori-budget med samme delta så loft følger med
    setCatBudget((m) => {
      const baseCat = categories.find((c) => c.key === catKey);
      const current = m[catKey] ?? baseCat?.budget ?? 0;
      return { ...m, [catKey]: current + monthlyDelta };
    });
  }

  return (
    <div className="min-h-screen bg-cream-50 text-mint-950">
      <header className="border-b border-cream-300 bg-white/70 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">myntr.</Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/dashboard" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Dashboard</Link>
            <Link to="/budget" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">Budget</Link>
            <Link to="/styleguide" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Design</Link>
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-3">
          <Breadcrumb view={view} setView={setView} cat={cat} post={post} item={item} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {view.level === "overview" && (
          <OverviewView
            categories={effCategories}
            onPick={(k) => setView({ level: "category", cat: k })}
            onRebalance={applyRebalance}
            onOpenCalendar={() => setView({ level: "calendar" })}
            onNavigate={(v) => setView(v)}
          />
        )}
        {view.level === "calendar" && (
          <CalendarView
            categories={effCategories}
            onBack={() => setView({ level: "overview" })}
            onNavigate={(v) => setView(v)}
          />
        )}
        {view.level === "category" && cat && (
          <CategoryView cat={cat} onPick={(k) => setView({ level: "post", cat: cat.key, post: k })} onBack={() => setView({ level: "overview" })} />
        )}
        {view.level === "post" && cat && post && (
          <PostView cat={cat} post={post} onPick={(k) => setView({ level: "item", cat: cat.key, post: post.key, item: k })} onBack={() => setView({ level: "category", cat: cat.key })} />
        )}
        {view.level === "item" && cat && post && item && (
          <ItemView
            cat={cat}
            post={post}
            item={item}
            onBack={() => setView({ level: "post", cat: cat.key, post: post.key })}
            onReceipt={(i) => setView({ level: "receipt", cat: cat.key, post: post.key, item: item.key, receiptIndex: i })}
            onAdjustFixed={(fasteIndex, oldAmount, newAmount, monthlyDelta) =>
              applyFixedAdjust(cat.key, post.key, item.key, fasteIndex, oldAmount, newAmount, monthlyDelta)
            }
          />
        )}
        {view.level === "receipt" && receipt && cat && post && item && (
          <ReceiptView receipt={receipt} cat={cat} post={post} item={item} onBack={() => setView({ level: "item", cat: cat.key, post: post.key, item: item.key })} />
        )}
      </main>
    </div>
  );
}

// ---------- breadcrumb ----------
function Breadcrumb({
  view, setView, cat, post, item,
}: {
  view: View; setView: (v: View) => void;
  cat?: Category; post?: Post; item?: Item;
}) {
  const crumbs: { label: string; v: View }[] = [{ label: "Samlet overblik", v: { level: "overview" } }];
  if (cat) crumbs.push({ label: cat.name, v: { level: "category", cat: cat.key } });
  if (cat && post) crumbs.push({ label: post.name, v: { level: "post", cat: cat.key, post: post.key } });
  if (cat && post && item) crumbs.push({ label: item.name, v: { level: "item", cat: cat.key, post: post.key, item: item.key } });
  if (view.level === "receipt") crumbs.push({ label: "Kvittering", v: view });
  if (view.level === "calendar") crumbs.push({ label: "Kalender", v: { level: "calendar" } });

  return (
    <div className="flex items-center gap-1.5 text-xs font-bold flex-wrap">
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            <button
              disabled={last}
              onClick={() => setView(c.v)}
              className={`px-2 py-1 rounded-md transition-colors ${last ? "text-mint-950 bg-cream-200" : "text-mint-950/60 hover:text-mint-950 hover:bg-cream-100"}`}
            >
              {c.label}
            </button>
            {!last && <ArrowRight className="h-3 w-3 text-mint-950/30" />}
          </span>
        );
      })}
    </div>
  );
}

// ---------- views ----------
export function HeaderCard({
  eyebrow, title, spent, budget, status, trendData, color, loft, hideTitle, children,
}: {
  eyebrow: string; title: string; spent: number; budget: number; status: Status;
  trendData?: { m: number; v: number }[]; color: string; loft?: number; hideTitle?: boolean;
  children?: React.ReactNode;
}) {
  const c = statusColor(status);
  const diff = spent - budget;
  return (
    <section className="bg-white rounded-3xl border border-cream-300 p-6 sm:p-8 shadow-[0_2px_0_rgba(2,44,34,0.04)]">
      {hideTitle ? (
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">{eyebrow}</div>
          <div className={`font-display font-bold tabular font-numeric tracking-tight mt-3 text-3xl sm:text-4xl flex items-center gap-3 ${c.text}`}>
            {kr(spent)}
            {status === "over" && <StatusPill status={status} />}
          </div>
          <div className="text-sm text-mint-950/50 font-bold mt-1 font-numeric tabular">
            af {kr(budget)} budgetteret
          </div>
          <div className="text-xs text-mint-950/60 font-bold mt-2 font-numeric tabular">
            {diff >= 0 ? `${kr(diff)} over budget` : `${kr(-diff)} tilbage i måneden`}
          </div>
          <div className="mt-5">
            <ProgressBar spent={spent} budget={budget} status={status} />
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">{eyebrow}</div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">{title}</h1>
              <div className="flex items-center gap-3 mt-3">
                <span className="text-sm text-mint-950/60 font-bold">
                  {diff >= 0 ? `${kr(diff)} over budget` : `${kr(-diff)} tilbage`}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className={`font-numeric font-bold tabular tracking-tight text-4xl sm:text-5xl flex items-center justify-end gap-3 ${c.text}`}>
                {status === "over" && <StatusPill status={status} />}
                {kr(spent)}
              </div>
              <div className="text-sm text-mint-950/50 font-bold mt-1 font-numeric tabular">af {kr(budget)} budgetteret</div>
            </div>
          </div>
          <div className="mt-6">
            <ProgressBar spent={spent} budget={budget} status={status} />
          </div>
        </>
      )}
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}

function ListCard<T extends { key: string }>({
  items, render,
}: { items: T[]; render: (x: T) => React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
      {items.map((x, i) => (
        <div key={x.key} className={""}>
          {render(x)}
        </div>
      ))}
    </div>
  );
}

function RowButton({
  onClick, left, name, helper, spent, budget, status, trendData, alertLabel,
}: {
  onClick: () => void; left?: React.ReactNode;
  name: string; helper?: string; spent: number; budget: number; status: Status;
  trendData?: { m: number; v: number }[];
  alertLabel?: string;
}) {
  const c = statusColor(status);
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-5 sm:px-6 py-5 hover:bg-cream-50 transition-colors group flex items-center gap-5 outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-inset focus-visible:bg-cream-50"
    >
      {left && <div className="shrink-0 h-11 w-11 rounded-2xl bg-cream-100 flex items-center justify-center text-mint-950">{left}</div>}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-mint-950">{name}</span>
          {alertLabel && status !== "over" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
              <Flame className="h-3 w-3" /> {alertLabel}
            </span>
          )}
        </div>
        {helper && <div className="text-xs text-mint-950/50 font-bold mt-0.5">{helper}</div>}
        <div className="mt-3 flex items-center gap-4">
          <div className="flex-1"><ProgressBar spent={spent} budget={budget} status={status} /></div>
          <div className="shrink-0 text-right w-24">
            <div className={`font-numeric font-bold tabular text-sm flex items-center justify-end gap-1.5 ${c.text}`}>
              {status === "over" && <StatusPill status={status} />}
              {krShort(spent)}
            </div>
            <div className="text-[11px] text-mint-950/40 font-bold font-numeric tabular mt-0.5">af {krShort(budget)}</div>
          </div>
        </div>
      </div>
      {trendData && (
        <div className="hidden sm:block w-24 shrink-0">
          <Sparkline data={trendData} color={status === "over" ? "#fb7185" : status === "warn" ? "#fbbf24" : "#10b981"} height={44} />
        </div>
      )}
      <ArrowRight className="h-4 w-4 text-mint-950/30 group-hover:text-mint-950 transition-colors shrink-0" />
    </button>
  );
}

function BudgetVsSpentChart<T extends { key: string; name: string; budget: number; spent: number; status: Status }>({
  items, onPick, label = "Tryk på en søjle for at dykke ned",
}: { items: T[]; onPick: (key: string) => void; label?: string }) {
  const data = items.map((it) => {
    const c = it.status === "over" ? "#fb7185" : it.status === "warn" ? "#fbbf24" : "#10b981";
    return { key: it.key, name: it.name, budget: it.budget, spent: it.spent, fill: c, status: it.status };
  });
  const max = Math.max(...data.map((d) => Math.max(d.budget, d.spent))) * 1.08;
  const height = Math.max(160, data.length * 56);

  return (
    <section className="bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
      <div className="flex items-end justify-between mb-4 px-1">
        <h2 className="font-display text-xl font-bold">Forbrug vs. budget</h2>
        <span className="hidden sm:block text-xs text-mint-950/50 font-bold">{label}</span>
      </div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }} barCategoryGap={14}>
            <XAxis type="number" domain={[0, max]} hide />
            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              width={92}
              tick={{ fill: "#022c22", fontSize: 12, fontWeight: 700 }}
            />
            <Tooltip
              cursor={{ fill: "#f7f4ed" }}
              contentStyle={{ background: "white", border: "1px solid #e8dfd1", borderRadius: 12, fontSize: 12 }}
              formatter={(v: number, name: string) => [krShort(v), name === "spent" ? "Forbrugt" : "Budget"]}
              labelFormatter={(l) => `${l} — klik for detaljer`}
            />
            <Bar
              dataKey="budget"
              fill="#e8dfd1"
              radius={[8, 8, 8, 8]}
              barSize={14}
              onClick={(d) => onPick((d as { key: string }).key)}
              style={{ cursor: "pointer" }}
            />
            <Bar
              dataKey="spent"
              radius={[8, 8, 8, 8]}
              barSize={14}
              onClick={(d) => onPick((d as { key: string }).key)}
              style={{ cursor: "pointer" }}
            >
              {data.map((d) => <Cell key={d.key} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs font-bold text-mint-950/60 px-1">
        <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-cream-300" /> Budget</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-mint-500" /> På sporet</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-rose-500" /> Overforbrug</span>
      </div>
    </section>
  );
}

export function ExploreRow({
  onClick, left, name, helper, spent, budget, status, isActive, hasSelection, alertLabel,
}: {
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
}) {
  const c = statusColor(status);
  const remaining = Math.max(budget - spent, 0);
  const over = Math.max(spent - budget, 0);
  const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const stateClass = !hasSelection
    ? "bg-transparent hover:bg-cream-50 focus-visible:bg-cream-50"
    : isActive
      ? "bg-white hover:bg-cream-50 focus-visible:bg-white"
      : "bg-cream-50 opacity-50 hover:opacity-100 hover:bg-cream-100 focus-visible:opacity-100 focus-visible:bg-cream-100";
  return (
    <button
      onClick={onClick}
      aria-current={isActive ? "true" : undefined}
      className={`relative w-full text-left px-4 sm:px-5 py-3 transition-all group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-inset focus-visible:z-10 ${stateClass}`}
    >
      {isActive && (
        <span
          aria-hidden
          className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full ${
            status === "over" ? "bg-rose-500" : status === "warn" ? "bg-amber-400" : "bg-mint-500"
          }`}
        />
      )}
      {left && (
        <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-mint-950">
          {left}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 min-w-0">
          <span className="font-bold text-mint-950 truncate text-[15px]">{name}</span>
          {alertLabel && status !== "over" && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
              <Flame className="h-2.5 w-2.5" /> {alertLabel}
            </span>
          )}
          <span className={`ml-auto shrink-0 font-numeric font-bold tabular text-[15px] ${c.text}`}>
            {krShort(spent)}
          </span>
        </div>
        <div className="mt-1.5"><ProgressBar spent={spent} budget={budget} status={status} /></div>
        <div className="mt-1 text-[11px] text-mint-950/50 font-bold font-numeric tabular truncate">
          {pct} % · {over > 0 ? `${krShort(over)} over` : `${krShort(remaining)} tilbage`}
          {helper ? ` · ${helper}` : ""}
        </div>
      </div>
      <ArrowRight className={`h-4 w-4 transition-colors shrink-0 ${isActive ? "text-mint-950" : "text-mint-950/30 group-hover:text-mint-950"}`} />
    </button>
  );
}


type ColMode = "full" | "main" | "secondary";

const SHELL_TRANSITION = { duration: 0.32, ease: "easeOut" as const };

const MODE_STYLE: Record<ColMode, { flexBasis: string; flexGrow: number; flexShrink: number }> = {
  full:      { flexBasis: "100%", flexGrow: 1, flexShrink: 1 },
  main:      { flexBasis: "calc(100% - 56px)", flexGrow: 1, flexShrink: 0 },
  secondary: { flexBasis: "56px", flexGrow: 0, flexShrink: 0 },
};

function ColumnShell({
  children, mode, variant = "default", isLast,
}: {
  title?: string;
  children: React.ReactNode;
  mode: ColMode;
  first?: boolean;
  isLast?: boolean;
  onTabClick?: () => void;
  variant?: "default" | "dark";
}) {
  const isActive = mode === "main" || mode === "full";
  const bodyBg = variant === "dark" ? "bg-mint-950" : isActive ? "bg-white" : "bg-transparent";
  const borderClass = isLast ? "" : "border-r border-cream-300";
  const styleMode = MODE_STYLE[mode];

  return (
    <motion.div
      initial={{ x: 40, opacity: 0, ...styleMode }}
      animate={{ x: 0, opacity: 1, ...styleMode }}
      exit={{ x: 40, opacity: 0 }}
      transition={SHELL_TRANSITION}
      style={{ minWidth: 0 }}
      className={`relative overflow-hidden h-full ${bodyBg} ${borderClass}`}
    >
      <div className="min-w-0 w-full h-full overflow-y-auto overscroll-contain">
        {children}
      </div>
    </motion.div>
  );
}




function CategoryPostsTabs({
  categories: cats,
  onNavigate,
}: {
  categories: Category[];
  onNavigate: (v: View) => void;
}) {
  const [path, setPath] = useState<{
    cat?: string; post?: string; item?: string; receipt?: number;
  }>({});

  const cat = path.cat ? cats.find((c) => c.key === path.cat) ?? null : null;
  const post = cat && path.post ? cat.posts.find((p) => p.key === path.post) ?? null : null;
  const item = post && path.item ? post.items?.find((it) => it.key === path.item) ?? null : null;

  // A category is "merged" when none of its posts have items — we then skip
  // the posts slide and go straight to receipts with posts as filter chips.
  const isMerged = !!cat && cat.posts.length > 0 && cat.posts.every((p) => !p.items || p.items.length === 0);
  const mergedReceipts: (Receipt & { label?: string; __postKey?: string })[] = isMerged && cat
    ? cat.posts.flatMap((p) => (p.seneste ?? []).map((r) => ({ ...r, label: p.name, __postKey: p.key })))
    : [];
  const filteredMerged = path.post
    ? mergedReceipts.filter((r) => r.__postKey === path.post)
    : mergedReceipts;

  // A post is "merged" when it has items — we then skip the items slide
  // and go straight to receipts with items as filter chips.
  const isPostMerged = !!post && !!post.items && post.items.length > 0;
  const mergedPostReceipts: (Receipt & { label?: string; __itemKey?: string; cadence?: string; expected?: number })[] = isPostMerged && post
    ? (post.items ?? []).flatMap((it) =>
        (it.seneste ?? []).map((r) => {
          const f = it.faste?.find(
            (x) => r.vendor === x.name || r.vendor.toLowerCase().includes(x.name.toLowerCase())
          );
          return { ...r, label: it.name, __itemKey: it.key, cadence: f?.cadence, expected: f?.amount };
        })
      )
    : [];
  const filteredPostMerged = path.item
    ? mergedPostReceipts.filter((r) => r.__itemKey === path.item)
    : mergedPostReceipts;

  // Receipts source: merged list for merged cats, merged post list for posts
  // with items, else item-level / post-level.
  const receiptSource: (Receipt & { label?: string })[] | undefined =
    isMerged ? filteredMerged
    : isPostMerged ? filteredPostMerged
    : item?.seneste ?? (post && !post.items ? post.seneste : undefined);
  const receipt =
    typeof path.receipt === "number" ? receiptSource?.[path.receipt] ?? null : null;

  const scrollerRef = useRef<HTMLDivElement>(null);

  // Build columns in order
  const columns: React.ReactNode[] = [];

  // Col: Overblik (month summary + KPIs)
  const totBudget = cats.reduce((a, c) => a + c.budget, 0);
  const totSpent = cats.reduce((a, c) => a + c.spent, 0);
  const totStatus: Status = totSpent > totBudget ? "over" : totSpent / totBudget > 0.9 ? "warn" : "ok";
  const tilbage = Math.max(0, totBudget - totSpent);
  const daysLeft = 11;
  const perDay = tilbage > 0 ? Math.round(tilbage / daysLeft) : 0;
  const totC = statusColor(totStatus);
  const totDiff = totSpent - totBudget;

  columns.push(
    <ColumnShellBody key="overblik" tabTitle="Marts 2026" onTabClick={() => setPath({})} variant="dark">
      <div className="px-5 sm:px-6 py-5 space-y-5 text-cream-50">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-cream-50/60 font-bold">Marts 2026</div>
          <div className="font-display font-bold tabular font-numeric tracking-tight mt-2 text-3xl flex items-center gap-3 text-cream-50">
            {kr(totSpent)}
          </div>
          <div className="text-sm text-cream-50/60 font-bold mt-1 font-numeric tabular">
            af {kr(totBudget)} budgetteret
          </div>
          <div className="text-xs text-cream-50/70 font-bold mt-1.5 font-numeric tabular">
            {totDiff >= 0 ? `${kr(totDiff)} over budget` : `${kr(-totDiff)} tilbage i måneden`}
          </div>
          <div className="mt-4">
            <ProgressBar spent={totSpent} budget={totBudget} status={totStatus} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <div className="rounded-2xl border border-mint-900 bg-mint-900/50 p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-mint-900 flex items-center justify-center text-cream-50 shrink-0">
              <Wallet className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.16em] text-cream-50/60 font-bold">Tilbage i måneden</div>
              <div className={`font-display font-bold tabular font-numeric text-xl mt-0.5 ${tilbage === 0 ? "text-rose-300" : "text-cream-50"}`}>{kr(tilbage)}</div>
            </div>
          </div>
          <div className="rounded-2xl border border-mint-900 bg-mint-900/50 p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-mint-900 flex items-center justify-center text-cream-50 shrink-0">
              <Target className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.16em] text-cream-50/60 font-bold">Snit pr. dag tilbage</div>
              <div className="font-display font-bold tabular font-numeric text-xl mt-0.5 text-cream-50">{kr(perDay)}</div>
              <div className="text-[11px] text-cream-50/60 font-bold mt-0.5 font-numeric tabular">{daysLeft} dage tilbage</div>
            </div>
          </div>
        </div>
      </div>
    </ColumnShellBody>
  );


  // Col: Categories
  columns.push(
    <ColumnShellBody key="cats" onTabClick={() => setPath({})} tabTitle={cat?.name ?? "Kategorier"}>
      {cats.map((c, i) => {
        const overPosts = c.posts.filter((p) =>
          p.status === "over" || (p.items?.some((it) => it.status === "over") ?? false)
        );
        const alertLabel = overPosts.length
          ? overPosts.length === 1
            ? `${overPosts[0].name} over budget`
            : `${overPosts.length} poster over budget`
          : undefined;
        return (
          <div key={c.key} className={""}>
            <ExploreRow
              onClick={() => setPath((p) => (p.cat === c.key ? {} : { cat: c.key }))}
              left={<c.icon className="h-5 w-5" />}
              name={c.name}
              spent={c.spent}
              budget={c.budget}
              status={c.status}
              isActive={c.key === path.cat}
              hasSelection={!!path.cat}
              alertLabel={alertLabel}
            />
          </div>
        );
      })}
    </ColumnShellBody>
  );

  // Col: Posts in cat — skipped for merged categories (use filter chips instead)
  if (cat && !isMerged) {
    columns.push(
      <ColumnShellBody key={`posts-${cat.key}`} tabTitle={post?.name ?? cat.name} onTabClick={() => setPath({ cat: cat.key })}>
        {cat.posts.length === 0 ? (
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
          cat.posts.map((p) => {
            const overItems = p.items?.filter((it) => it.status === "over") ?? [];
            const alertLabel = overItems.length
              ? overItems.length === 1
                ? `${overItems[0].name} over budget`
                : `${overItems.length} ting over budget`
              : undefined;
            return (
              <div key={p.key} className={""}>
                <ExploreRow
                  onClick={() =>
                    setPath((cur) =>
                      cur.post === p.key ? { cat: cur.cat } : { cat: cur.cat, post: p.key }
                    )
                  }
                  name={p.name}
                  helper={p.helper}
                  spent={p.spent}
                  budget={p.budget}
                  status={p.status}
                  isActive={p.key === path.post}
                  hasSelection={!!path.post}
                  alertLabel={alertLabel}
                />
              </div>
            );
          })
        )}
      </ColumnShellBody>
    );
  }

  // Col: merged receipts for "merged" categories (post = filter chip)
  if (cat && isMerged) {
    columns.push(
      <ColumnShellBody
        key={`merged-${cat.key}`}
        tabTitle={cat.name}
        onTabClick={() => setPath({ cat: cat.key })}
      >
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
                {p.name}
              </button>
            );
          })}
        </div>
        <ReceiptList
          list={filteredMerged}
          activeIndex={path.receipt}
          onPick={(i) =>
            setPath((cur) =>
              cur.receipt === i
                ? { cat: cur.cat, post: cur.post }
                : { cat: cur.cat, post: cur.post, receipt: i }
            )
          }
        />
      </ColumnShellBody>
    );
  }

  // Col: items (if post has items) → merged into receipts with filter chips
  //      OR receipts (if post has direct seneste) — skipped for merged cats
  if (post && !isMerged) {
    if (post.items && post.items.length > 0) {
      columns.push(
        <ColumnShellBody
          key={`merged-post-${post.key}`}
          tabTitle={post.name}
          onTabClick={() => setPath({ cat: path.cat, post: post.key })}
        >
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
                  {it.name}
                </button>
              );
            })}
          </div>
          <ReceiptList
            list={filteredPostMerged}
            activeIndex={path.receipt}
            onPick={(i) =>
              setPath((cur) =>
                cur.receipt === i
                  ? { cat: cur.cat, post: cur.post, item: cur.item }
                  : { cat: cur.cat, post: cur.post, item: cur.item, receipt: i }
              )
            }
          />
        </ColumnShellBody>
      );
    } else {
      columns.push(
        <ColumnShellBody
          key={`receipts-${post.key}`}
          tabTitle={post.name}
          onTabClick={() => setPath({ cat: path.cat, post: post.key })}
        >
          <ReceiptList
            list={post.seneste ?? []}
            activeIndex={path.receipt}
            onPick={(i) =>
              setPath((cur) =>
                cur.receipt === i
                  ? { cat: cur.cat, post: cur.post }
                  : { cat: cur.cat, post: cur.post, receipt: i }
              )
            }
          />
        </ColumnShellBody>
      );
    }
  }


  // Col: receipt detail
  if (receipt) {
    columns.push(
      <ColumnShellBody key={`receipt-${path.receipt}`} tabTitle={receipt.vendor}>
        <div className="px-5 sm:px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="font-display text-2xl font-bold tracking-tight">{receipt.vendor}</div>
            <div className="text-xs font-bold text-mint-950/50 font-numeric tabular">{receipt.date}</div>
          </div>
          <div className="text-xs text-mint-950/55 font-bold mt-1">Overført fra {receipt.account}</div>
          <div className="mt-4 space-y-2">
            {receipt.lines.map((l, i) => (
              <div key={i} className="flex items-baseline justify-between text-sm">
                <span className="text-mint-950/70 font-bold">{l.label}</span>
                <span className="font-numeric tabular font-bold text-mint-950">{kr(l.amount)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-cream-200 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">I alt</span>
            <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(receipt.amount)}</span>
          </div>
        </div>
      </ColumnShellBody>
    );
  }

  const visibleCount = columns.length;
  const depth = visibleCount - 1;
  const modeAt = (i: number): ColMode => {
    if (visibleCount === 1) return "full";
    if (i === visibleCount - 1) return "main";
    return "secondary";
  };

  const prevDepthRef = useRef(depth);
  useEffect(() => {
    const wasForward = depth > prevDepthRef.current;
    prevDepthRef.current = depth;
    if (!wasForward) return;
    const el = scrollerRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    });
  }, [depth]);

  return (
    <section className="space-y-3">
      <div className="px-1">
        <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">Kategorier &amp; poster</div>
        <h2 className="font-display text-2xl font-bold mt-1 tracking-tight">Udforsk en kategori</h2>
      </div>

      <LayoutGroup>
        <div className="bg-cream-50 rounded-3xl border border-cream-300 overflow-hidden h-[400px]">
          <div
            ref={scrollerRef}
            className="flex h-full overflow-x-auto scroll-smooth overscroll-x-contain"
            style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
          >
            <AnimatePresence initial={false}>
              {columns.map((node, i) => {
                const props = (node as React.ReactElement<ColumnShellBodyProps>).props;
                const m = modeAt(i);
                if (m === "secondary") {
                  return (
                    <motion.button
                      key={(node as React.ReactElement).key ?? i}
                      initial={{ opacity: 0, flexBasis: 0, flexGrow: 0, flexShrink: 0 }}
                      animate={{ opacity: 1, flexBasis: 56, flexGrow: 0, flexShrink: 0 }}
                      exit={{ opacity: 0, flexBasis: 0 }}
                      transition={SHELL_TRANSITION}
                      onClick={props.onTabClick}
                      type="button"
                      aria-label={`Tilbage til ${props.tabTitle ?? ""}`.trim()}
                      style={{ minWidth: 0 }}
                      className="relative h-full border-r border-cream-300 bg-cream-100 hover:bg-cream-200 transition-colors flex items-center justify-center text-mint-950 overflow-hidden"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </motion.button>
                  );
                }
                return (
                  <ColumnShell
                    key={(node as React.ReactElement).key ?? i}
                    first={i === 0}
                    isLast={i === columns.length - 1}
                    mode={m}
                    title={props.tabTitle}
                    onTabClick={props.onTabClick}
                    variant={props.variant}
                  >
                    {props.children}
                  </ColumnShell>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </LayoutGroup>
    </section>
  );
}

type ColumnShellBodyProps = {
  tabTitle?: string;
  onTabClick?: () => void;
  variant?: "default" | "dark";
  children: React.ReactNode;
};

// Passthrough element — only its props are read above to build ColumnShells.
function ColumnShellBody(_props: ColumnShellBodyProps) {
  return null;
}



type CarouselSlide = {
  key: string;
  width: number;
  tabTitle?: string;
  onBack?: () => void;
  variant?: "default" | "dark";
  content: React.ReactNode;
};

function CategoryPostsCarousel({
  categories: cats,
  onNavigate,
}: {
  categories: Category[];
  onNavigate: (v: View) => void;
}) {
  const [path, setPath] = useState<{
    cat?: string; post?: string; item?: string; receipt?: number;
  }>({});

  const cat = path.cat ? cats.find((c) => c.key === path.cat) ?? null : null;
  const post = cat && path.post ? cat.posts.find((p) => p.key === path.post) ?? null : null;
  const item = post && path.item ? post.items?.find((it) => it.key === path.item) ?? null : null;

  const isMerged = !!cat && cat.posts.length > 0 && cat.posts.every((p) => !p.items || p.items.length === 0);
  const mergedReceipts: (Receipt & { label?: string; __postKey?: string })[] = isMerged && cat
    ? cat.posts.flatMap((p) => (p.seneste ?? []).map((r) => ({ ...r, label: p.name, __postKey: p.key })))
    : [];
  const filteredMerged = path.post
    ? mergedReceipts.filter((r) => r.__postKey === path.post)
    : mergedReceipts;

  const isPostMerged = !!post && !!post.items && post.items.length > 0;
  const mergedPostReceipts: (Receipt & { label?: string; __itemKey?: string; cadence?: string; expected?: number })[] = isPostMerged && post
    ? (post.items ?? []).flatMap((it) =>
        (it.seneste ?? []).map((r) => {
          const f = it.faste?.find(
            (x) => r.vendor === x.name || r.vendor.toLowerCase().includes(x.name.toLowerCase())
          );
          return { ...r, label: it.name, __itemKey: it.key, cadence: f?.cadence, expected: f?.amount };
        })
      )
    : [];
  const filteredPostMerged = path.item
    ? mergedPostReceipts.filter((r) => r.__itemKey === path.item)
    : mergedPostReceipts;

  const receiptSource: (Receipt & { label?: string })[] | undefined =
    isMerged ? filteredMerged
    : isPostMerged ? filteredPostMerged
    : item?.seneste ?? (post && !post.items ? post.seneste : undefined);
  const receipt =
    typeof path.receipt === "number" ? receiptSource?.[path.receipt] ?? null : null;

  const slides: CarouselSlide[] = [];

  // 1. Kategorier (første slide — overblik droppet)
  slides.push({
    key: "cats",
    width: 360,
    tabTitle: cat?.name ?? "Kategorier",
    content: (
      <>
        {cats.map((c) => {
          const overPosts = c.posts.filter((p) =>
            p.status === "over" || (p.items?.some((it) => it.status === "over") ?? false)
          );
          const alertLabel = overPosts.length
            ? overPosts.length === 1
              ? `${overPosts[0].name} over budget`
              : `${overPosts.length} poster over budget`
            : undefined;
          return (
            <ExploreRow
              key={c.key}
              onClick={() => setPath((p) => (p.cat === c.key ? {} : { cat: c.key }))}
              left={<c.icon className="h-5 w-5" />}
              name={c.name}
              spent={c.spent}
              budget={c.budget}
              status={c.status}
              isActive={c.key === path.cat}
              hasSelection={!!path.cat}
              alertLabel={alertLabel}
            />
          );
        })}
      </>
    ),
  });

  // 2a. Poster
  if (cat && !isMerged) {
    slides.push({
      key: `posts-${cat.key}`,
      width: 360,
      tabTitle: post?.name ?? cat.name,
      onBack: () => setPath({ cat: cat.key }),
      content: cat.posts.length === 0 ? (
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
          {cat.posts.map((p) => {
            const overItems = p.items?.filter((it) => it.status === "over") ?? [];
            const alertLabel = overItems.length
              ? overItems.length === 1
                ? `${overItems[0].name} over budget`
                : `${overItems.length} ting over budget`
              : undefined;
            return (
              <ExploreRow
                key={p.key}
                onClick={() =>
                  setPath((cur) =>
                    cur.post === p.key ? { cat: cur.cat } : { cat: cur.cat, post: p.key }
                  )
                }
                name={p.name}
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

  // 2b. Merged-liste
  if (cat && isMerged) {
    slides.push({
      key: `merged-${cat.key}`,
      width: 380,
      tabTitle: cat.name,
      onBack: () => setPath({ cat: cat.key }),
      content: (
        <>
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
                  {p.name}
                </button>
              );
            })}
          </div>
          <ReceiptList
            list={filteredMerged}
            activeIndex={path.receipt}
            onPick={(i) =>
              setPath((cur) =>
                cur.receipt === i
                  ? { cat: cur.cat, post: cur.post }
                  : { cat: cur.cat, post: cur.post, receipt: i }
              )
            }
          />
        </>
      ),
    });
  }

  // 3a / 3b. Items+receipts eller receipts
  if (post && !isMerged) {
    if (post.items && post.items.length > 0) {
      slides.push({
        key: `merged-post-${post.key}`,
        width: 360,
        tabTitle: post.name,
        onBack: () => setPath({ cat: path.cat, post: post.key }),
        content: (
          <>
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
                    {it.name}
                  </button>
                );
              })}
            </div>
            <ReceiptList
              list={filteredPostMerged}
              activeIndex={path.receipt}
              onPick={(i) =>
                setPath((cur) =>
                  cur.receipt === i
                    ? { cat: cur.cat, post: cur.post, item: cur.item }
                    : { cat: cur.cat, post: cur.post, item: cur.item, receipt: i }
                )
              }
            />
          </>
        ),
      });
    } else {
      slides.push({
        key: `receipts-${post.key}`,
        width: 340,
        tabTitle: post.name,
        onBack: () => setPath({ cat: path.cat, post: post.key }),
        content: (
          <ReceiptList
            list={post.seneste ?? []}
            activeIndex={path.receipt}
            onPick={(i) =>
              setPath((cur) =>
                cur.receipt === i
                  ? { cat: cur.cat, post: cur.post }
                  : { cat: cur.cat, post: cur.post, receipt: i }
              )
            }
          />
        ),
      });
    }
  }

  // 4. Kvittering (smal)
  if (receipt) {
    slides.push({
      key: `receipt-${path.receipt}`,
      width: 280,
      tabTitle: receipt.vendor,
      content: (
        <div className="px-5 sm:px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="font-display text-2xl font-bold tracking-tight">{receipt.vendor}</div>
            <div className="text-xs font-bold text-mint-950/50 font-numeric tabular">{receipt.date}</div>
          </div>
          <div className="text-xs text-mint-950/55 font-bold mt-1">Overført fra {receipt.account}</div>
          <div className="mt-4 space-y-2">
            {receipt.lines.map((l, i) => (
              <div key={i} className="flex items-baseline justify-between text-sm">
                <span className="text-mint-950/70 font-bold">{l.label}</span>
                <span className="font-numeric tabular font-bold text-mint-950">{kr(l.amount)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-cream-200 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">I alt</span>
            <span className="font-numeric tabular font-bold text-2xl text-mint-950">{kr(receipt.amount)}</span>
          </div>
        </div>
      ),
    });
  }

  // Embla
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    loop: false,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;
    const onSel = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    onSel();
    emblaApi.on("select", onSel);
    emblaApi.on("reInit", onSel);
    return () => {
      emblaApi.off("select", onSel);
      emblaApi.off("reInit", onSel);
    };
  }, [emblaApi]);

  // Når antallet af slides ændres (drill ind/ud), reinit og scroll til sidste
  const slidesLen = slides.length;
  const prevLenRef = useRef(slidesLen);
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    if (slidesLen > prevLenRef.current) {
      requestAnimationFrame(() => emblaApi.scrollTo(slidesLen - 1));
    }
    prevLenRef.current = slidesLen;
  }, [slidesLen, emblaApi]);

  return (
    <section className="space-y-3">
      <div className="px-1 flex items-end justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">Kategorier &amp; poster · Carousel</div>
          <h2 className="font-display text-2xl font-bold mt-1 tracking-tight">Udforsk en kategori</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Forrige"
            className="h-9 w-9 rounded-full border border-cream-300 bg-cream-50 hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-mint-950"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Næste"
            className="h-9 w-9 rounded-full border border-cream-300 bg-cream-50 hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-mint-950"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3 py-1 px-1 h-[400px] items-stretch">
          {slides.map((s) => (
            <div
              key={s.key}
              className="shrink-0 grow-0 h-full"
              style={{ flexBasis: `min(${s.width}px, 100%)`, maxWidth: `${s.width}px` }}
            >
              <div
                className={`h-full rounded-3xl border border-cream-300 overflow-hidden flex flex-col ${
                  s.variant === "dark" ? "bg-mint-950" : "bg-white"
                }`}
              >
                {(s.onBack || s.tabTitle) && (
                  <div className="flex items-center gap-2 px-3 py-2.5 border-b border-cream-200 shrink-0">
                    {s.onBack && (
                      <button
                        type="button"
                        onClick={s.onBack}
                        aria-label={`Tilbage til ${s.tabTitle ?? ""}`.trim()}
                        className="h-7 w-7 rounded-full bg-cream-100 hover:bg-cream-200 flex items-center justify-center text-mint-950 shrink-0"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {s.tabTitle && (
                      <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/60 truncate">
                        {s.tabTitle}
                      </div>
                    )}
                  </div>
                )}
                <div className="min-w-0 flex-1 overflow-y-auto overscroll-contain">
                  {s.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



export function ReceiptList({
  list, activeIndex, onPick,
}: {
  list: (Receipt & { label?: string; cadence?: string; expected?: number })[];
  activeIndex?: number;
  onPick: (i: number) => void;
}) {
  if (list.length === 0) {
    return (
      <div className="text-center py-10 px-5 text-sm text-mint-950/60 font-bold">
        Ingen betalinger
      </div>
    );
  }
  const hasSelection = activeIndex !== undefined;
  return (
    <>
      {list.map((r, i) => {
        const isActive = activeIndex === i;
        const stateClass = !hasSelection
          ? "bg-transparent hover:bg-cream-50 focus-visible:bg-cream-50"
          : isActive
            ? "bg-white hover:bg-cream-50 focus-visible:bg-white"
            : "bg-cream-50 opacity-50 hover:opacity-100 hover:bg-cream-100 focus-visible:opacity-100 focus-visible:bg-cream-100";
        const diff = typeof r.expected === "number" ? r.amount - r.expected : 0;
        const diffPct = typeof r.expected === "number" && r.expected > 0 ? Math.abs(diff) / r.expected : 0;
        // Treat tiny variances (<2%) as on plan.
        const showDiff = typeof r.expected === "number" && diffPct >= 0.02;
        const over = diff > 0;
        return (
          <button
            key={i}
            onClick={() => onPick(i)}
            aria-current={isActive ? "true" : undefined}
            className={`relative w-full text-left px-4 sm:px-5 py-3 flex items-center gap-3 transition-all outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-inset focus-visible:z-10 ${stateClass}`}
          >
            {isActive && (
              <span aria-hidden className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-mint-500" />
            )}
            <div className="flex-1 min-w-0">
              <div className="font-bold text-mint-950 truncate text-[15px] flex items-center gap-2 flex-wrap">
                {r.vendor}
                {r.label && (
                  <span className="inline-flex items-center rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-bold text-mint-950/60 tracking-wide">{r.label}</span>
                )}
                {r.cadence && (
                  <span className="inline-flex items-center rounded-full bg-mint-50 text-mint-950/70 border border-mint-100 px-2 py-0.5 text-[10px] font-bold tracking-wide">{r.cadence}</span>
                )}
              </div>
              <div className="text-[11px] text-mint-950/50 font-bold mt-0.5 font-numeric tabular">{r.date}</div>
            </div>
            <div className="flex flex-col items-end gap-0.5 shrink-0">
              <div className="font-numeric tabular font-bold text-[15px] text-mint-950">{kr(r.amount)}</div>
              {showDiff ? (
                <span
                  className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold font-numeric tabular ${
                    over
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  }`}
                  title={`Forventet ${kr(r.expected!)}`}
                >
                  {over ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                  {over ? "+" : "−"}{kr(Math.abs(diff))}
                </span>
              ) : typeof r.expected === "number" ? (
                <span className="text-[10px] text-mint-950/45 font-bold">som forventet</span>
              ) : null}
            </div>
          </button>
        );
      })}
    </>
  );
}



function OverviewView({
  categories: cats,
  onPick,
  onRebalance,
  onOpenCalendar,
  onNavigate,
}: {
  categories: Category[];
  onPick: (key: string) => void;
  onRebalance: (next: Record<string, number>) => void;
  onOpenCalendar: () => void;
  onNavigate: (v: View) => void;
}) {
  const totBudget = cats.reduce((a, c) => a + c.budget, 0);
  const totSpent = cats.reduce((a, c) => a + c.spent, 0);
  const status: Status = totSpent > totBudget ? "over" : totSpent / totBudget > 0.9 ? "warn" : "ok";
  return (
    <div className="space-y-6">
      <div className="px-1 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">Marts 2026</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">Dit budget</h1>
        </div>
        <button
          onClick={onOpenCalendar}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-950 text-cream-50 text-sm font-bold hover:bg-mint-900 transition-colors"
        >
          Kalenderoverblik <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4 order-1">
          <div className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
            {cats.map((c, i) => {
              const overPosts = c.posts.filter((p) =>
                p.status === "over" || (p.items?.some((i) => i.status === "over") ?? false)
              );
              const alertLabel = overPosts.length
                ? overPosts.length === 1
                  ? `${overPosts[0].name} over budget`
                  : `${overPosts.length} poster over budget`
                : undefined;
              return (
                <div key={c.key} className={""}>
                  <RowButton
                    onClick={() => onPick(c.key)}
                    left={<c.icon className="h-5 w-5" />}
                    name={c.name}
                    spent={c.spent}
                    budget={c.budget}
                    status={c.status}
                    trendData={c.trend}
                    alertLabel={alertLabel}
                  />
                </div>
              );
            })}
            {INITIAL_DREAMS.map((d) => {
              const pct = Math.min(100, Math.round((d.saved / d.target) * 100));
              return (
                <div key={d.key} className="border-t border-cream-200">
                  <button
                    onClick={() => toast.info("Drømme-detaljer kommer snart")}
                    className="w-full text-left px-5 sm:px-6 py-5 hover:bg-purple-50/40 transition-colors group flex items-center gap-5"
                  >
                    <div className="shrink-0 h-11 w-11 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-700">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-mint-950">{d.name}</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                          Mål
                        </span>
                      </div>
                      <div className="text-xs text-mint-950/50 font-bold mt-0.5">
                        {pct}% sparet op · {d.deadline}
                      </div>
                      <div className="mt-3 flex items-center gap-4">
                        <div className="flex-1">
                          <div className="h-2 rounded-full bg-purple-100 overflow-hidden">
                            <div className="h-full bg-purple-500" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                        <div className="shrink-0 text-right w-24">
                          <div className="font-numeric font-bold tabular text-sm text-purple-700 flex items-center justify-end gap-1.5">
                            {krShort(d.monthly)}
                          </div>
                          <div className="text-[11px] text-mint-950/40 font-bold font-numeric tabular mt-0.5">/md</div>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-mint-950/30 group-hover:text-mint-950 transition-colors shrink-0" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <aside className="lg:col-span-1 order-2">
          <div className="lg:sticky lg:top-32 space-y-6">
            <HeaderCard
              eyebrow="Marts 2026"
              title="Dit budget"
              hideTitle
              spent={totSpent}
              budget={totBudget}
              status={status}
              trendData={totalTrend}
              color="#10b981"
            />
            <OverviewKpis categories={cats} />
          </div>
        </aside>
      </div>
      <CategoryPostsTabs categories={cats} onNavigate={onNavigate} />
      <CategoryPostsCarousel categories={cats} onNavigate={onNavigate} />

      <OverviewInsights categories={cats} onPick={onPick} />
      <BudgetByPostPanel categories={cats} onPick={onPick} />
      <UnexpectedPanel categories={cats} onNavigate={onNavigate} />
      <ServiceDeductionSuggestion categories={cats} onNavigate={onNavigate} />
      <RebalancePanel categories={cats} onApply={onRebalance} />
    </div>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-xs font-bold text-mint-950/60 hover:text-mint-950 px-2 py-1 -ml-2 rounded-md hover:bg-cream-100 transition-colors mb-2"
    >
      <ArrowLeft className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function CategoryView({ cat, onPick, onBack }: { cat: Category; onPick: (key: string) => void; onBack: () => void }) {
  return (
    <div className="space-y-6">
      <div className="px-1">
        <BackButton onClick={onBack} label="Tilbage til overblik" />
        <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">Kategori</div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight flex items-center gap-3">
          <cat.icon className="h-8 w-8 sm:h-10 sm:w-10" />
          {cat.name}
        </h1>
      </div>


      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4 order-1">
          <ListCard
            items={cat.posts}
            render={(p) => {
              const overItems = p.items?.filter((i) => i.status === "over") ?? [];
              const alertLabel = overItems.length
                ? overItems.length === 1
                  ? `${overItems[0].name} over budget`
                  : `${overItems.length} ting over budget`
                : undefined;
              return (
                <RowButton
                  onClick={() => onPick(p.key)}
                  name={p.name}
                  helper={p.helper}
                  spent={p.spent}
                  budget={p.budget}
                  status={p.status}
                  trendData={p.trend}
                  alertLabel={alertLabel}
                />
              );
            }}
          />
        </div>
        <aside className="lg:col-span-1 order-2">
          <div className="lg:sticky lg:top-32 space-y-6">
            <HeaderCard
              eyebrow="Kategori"
              title={cat.name}
              hideTitle
              spent={cat.spent}
              budget={cat.budget}
              status={cat.status}
              trendData={cat.trend}
              color={cat.status === "over" ? "#fb7185" : cat.status === "warn" ? "#fbbf24" : "#10b981"}
            />
            <BudgetVsSpentChart items={cat.posts} onPick={onPick} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function PostView({ cat, post, onPick, onBack }: { cat: Category; post: Post; onPick: (key: string) => void; onBack: () => void }) {
  return (
    <div className="space-y-6">
      <div className="px-1">
        <BackButton onClick={onBack} label={`Tilbage til ${cat.name}`} />
        <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">{cat.name}</div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">{post.name}</h1>
      </div>


      {post.status === "over" && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 flex items-start gap-4">
          <Flame className="h-5 w-5 text-rose-600 mt-0.5 shrink-0" />
          <div>
            <div className="font-bold text-rose-700">Du har overforbrug i {post.name.toLowerCase()}</div>
            <p className="text-sm text-rose-700/80 mt-1">
              Én post trækker hele kategorien ned. Tryk på den med rød badge nedenfor for at se hvorfor.
            </p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4 order-1">
          <ListCard
            items={post.items ?? []}
            render={(it) => (
              <RowButton
                onClick={() => onPick(it.key)}
                name={it.name}
                spent={it.spent}
                budget={it.budget}
                status={it.status}
                
              />
            )}
          />
        </div>
        <aside className="lg:col-span-1 order-2">
          <div className="lg:sticky lg:top-32 space-y-6">
            <HeaderCard
              eyebrow={cat.name}
              title={post.name}
              hideTitle
              spent={post.spent}
              budget={post.budget}
              status={post.status}
              trendData={post.trend}
              color={post.status === "over" ? "#fb7185" : post.status === "warn" ? "#fbbf24" : "#10b981"}
            />
            <BudgetVsSpentChart items={post.items ?? []} onPick={onPick} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function ItemView({
  cat, post, item, onReceipt, onAdjustFixed, onBack,
}: {
  cat: Category; post: Post; item: Item;
  onReceipt: (i: number) => void;
  onAdjustFixed: (fasteIndex: number, oldAmount: number, newAmount: number, monthlyDelta: number) => void;
  onBack: () => void;
}) {
  const c = statusColor(item.status);
  const fast = item.faste?.reduce((a, f) => a + f.amount, 0) ?? 0;
  const buffer = Math.max(0, item.budget - item.spent);
  const satTilSide = Math.max(0, item.spent - fast - buffer);
  const color = item.status === "over" ? "#fb7185" : item.status === "warn" ? "#fbbf24" : "#10b981";
  const [adjustOpen, setAdjustOpen] = useState(false);
  const hasFaste = (item.faste?.length ?? 0) > 0;

  return (
    <div className="space-y-6">
      <div className="px-1 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <BackButton onClick={onBack} label={`Tilbage til ${post.name}`} />
          <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">{cat.name} · {post.name}</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">{item.name}</h1>
        </div>
        {hasFaste && (
          <Button
            onClick={() => setAdjustOpen(true)}
            className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2"
          >
            <Target className="h-4 w-4" /> Justér beløb
          </Button>
        )}
      </div>

      {item.status === "over" && item.typical != null && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 flex items-start gap-4">
          <Flame className="h-5 w-5 text-rose-600 mt-0.5 shrink-0" />
          <div>
            <div className="font-bold text-rose-700">Hvorfor over?</div>
            <p className="text-sm text-rose-700/90 mt-1 leading-relaxed">
              <span className="font-numeric font-bold tabular">{kr(item.spent)}</span> i marts mod et snit på{" "}
              <span className="font-numeric font-bold tabular">{kr(item.typical)}</span>. Det er{" "}
              <span className="font-numeric font-bold tabular">+{kr(item.spent - item.typical)}</span> mere end normalt —
              primært en højere aconto fra <span className="font-bold">Altid Energi</span> efter vinterens forbrug.
            </p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6 order-1">
          {/* nøgletal stribe */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Loft" value={item.loft != null ? kr(item.loft) : "—"} tone={item.status === "over" ? "rose" : "mint"} />
            <Stat label="Typisk" value={item.typical != null ? kr(item.typical) : "—"} sub={item.typical ? "snit 12 mdr" : undefined} />
            <Stat label="Fast" value={kr(fast)} sub="aconto/abo" />
            <Stat label="Buffer" value={kr(buffer)} tone={buffer === 0 ? "rose" : "mint"} />
          </div>

          {/* faste betalinger */}
          {item.faste && item.faste.length > 0 && (
            <section>
              <h3 className="font-display text-lg font-bold px-1 mb-3">Faste betalinger</h3>
              <div className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
                {item.faste.map((f, i) => (
                  <div key={i} className={`px-5 sm:px-6 py-4 flex items-center justify-between gap-4 ${""}`}>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-mint-100 text-mint-700 flex items-center justify-center text-xs font-bold">
                        {f.name.slice(0, 1)}
                      </div>
                      <div>
                        <div className="font-bold">{f.name}</div>
                        <div className="text-xs text-mint-950/50 font-bold">{f.cadence}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-numeric font-bold tabular">{kr(f.amount)}</div>
                      <div className="text-xs text-mint-950/50 font-bold">Forventet {f.next}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* seneste betalinger */}
          {item.seneste && item.seneste.length > 0 && (
            <section>
              <h3 className="font-display text-lg font-bold px-1 mb-3">Seneste betalinger</h3>
              <div className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
                {item.seneste.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => onReceipt(i)}
                    className={`w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-cream-50 transition-colors group ${""}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-mint-700" />
                      </div>
                      <div>
                        <div className="font-bold">{r.vendor}</div>
                        <div className="text-xs text-mint-950/50 font-bold font-numeric tabular">{r.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className={`font-numeric font-bold tabular ${i === 0 && item.status === "over" ? c.text : ""}`}>{kr(r.amount)}</div>
                      <ArrowRight className="h-4 w-4 text-mint-950/30 group-hover:text-mint-950" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-1 order-2">
          <div className="lg:sticky lg:top-32 space-y-6">
            <HeaderCard
              eyebrow={`${cat.name} · ${post.name}`}
              title={item.name}
              hideTitle
              spent={item.spent}
              budget={item.budget}
              status={item.status}
              color={color}
              loft={item.loft}
            />
          </div>
        </aside>
      </div>

      {hasFaste && item.faste && (
        <AdjustFixedPaymentDialog
          open={adjustOpen}
          onOpenChange={setAdjustOpen}
          item={item}
          catName={cat.name}
          postName={post.name}
          onApply={onAdjustFixed}
        />
      )}
    </div>
  );
}

function ItemBreakdownChart({ item }: { item: Item }) {
  const fast = item.faste?.reduce((a, f) => a + f.amount, 0) ?? 0;
  const variabel = Math.max(0, item.spent - fast);
  const tilbage = Math.max(0, item.budget - item.spent);
  const over = Math.max(0, item.spent - item.budget);
  const data = [
    { name: "Fast", value: fast, fill: "#022c22" },
    { name: "Variabelt", value: variabel, fill: "#10b981" },
    tilbage > 0
      ? { name: "Tilbage", value: tilbage, fill: "#e8dfd1" }
      : { name: "Overforbrug", value: over, fill: "#fb7185" },
  ].filter((d) => d.value > 0);
  const total = data.reduce((a, d) => a + d.value, 0);

  return (
    <section className="bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
      <div className="flex items-end justify-between mb-3 px-1">
        <h2 className="font-display text-xl font-bold">Sammensætning</h2>
        <span className="text-xs text-mint-950/50 font-bold">denne måned</span>
      </div>
      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((d) => <Cell key={d.name} fill={d.fill} />)}
            </Pie>
            <Tooltip
              contentStyle={{ background: "white", border: "1px solid #e8dfd1", borderRadius: 12, fontSize: 12 }}
              formatter={(v: number, name: string) => [`${krShort(v)} (${Math.round((v / total) * 100)}%)`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 space-y-1.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-2 text-mint-950/70">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.fill }} />
              {d.name}
            </span>
            <span className="font-numeric tabular text-mint-950">{kr(d.value)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stat({ label, value, sub, tone = "mint" }: { label: string; value: string; sub?: string; tone?: "mint" | "rose" }) {
  const valueClass = tone === "rose" ? "text-rose-600" : "text-mint-950";
  return (
    <div className="bg-white rounded-2xl border border-cream-300 p-4">
      <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">{label}</div>
      <div className={`mt-1 font-numeric font-bold tabular text-xl ${valueClass}`}>{value}</div>
      {sub && <div className="text-xs text-mint-950/40 font-bold mt-0.5">{sub}</div>}
    </div>
  );
}

export function ReceiptView({ receipt, cat, post, item, onBack }: { receipt: Receipt; cat?: Category; post?: Post; item?: Item; onBack?: () => void }) {
  return (
    <div className="max-w-md mx-auto">
      {onBack && (
        <div className="mb-3">
          <BackButton onClick={onBack} label="Tilbage" />
        </div>
      )}
      <div className="bg-white rounded-3xl border border-cream-300 p-8 shadow-[0_8px_40px_-12px_rgba(2,44,34,0.15)]">
        {(cat || post || item) && (
          <div className="mb-4 flex items-center gap-2 flex-wrap">
            {cat && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream-100 text-mint-950 border border-cream-300">
                <cat.icon className="h-3 w-3" />
                {cat.name}
              </span>
            )}
            {post && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream-100 text-mint-950/70 border border-cream-300">
                {post.name}
              </span>
            )}
            {item && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-mint-50 text-mint-700 border border-mint-200">
                {item.name}
              </span>
            )}
          </div>
        )}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">{receipt.vendor}</h1>
            <div className="text-sm text-mint-950/60 font-bold mt-1">Overført fra {receipt.account}</div>
          </div>
          <div className="text-sm text-mint-950/60 font-bold font-numeric tabular shrink-0">{receipt.date}</div>
        </div>

        <div className="mt-6 border-t border-dashed border-cream-300" />

        <ul className="mt-2 divide-y divide-cream-200">
          {receipt.lines.map((l, i) => (
            <li key={i} className="flex items-center justify-between py-3">
              <span className="text-mint-950">{l.label}</span>
              <span className="font-numeric font-bold tabular">{kr(l.amount)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2 border-t border-dashed border-cream-300" />

        <div className="mt-6 flex items-end justify-between">
          <span className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">I alt</span>
          <span className="font-numeric font-bold tabular text-3xl">{kr(receipt.amount)}</span>
        </div>
      </div>

      <p className="text-center text-xs text-mint-950/50 font-bold mt-4">
        Trukket fra konto {receipt.account.split("·")[1]?.trim()}
      </p>
    </div>
  );
}

// =================================================================
function OverviewKpis({ categories: cats }: { categories: Category[] }) {
  const totBudget = cats.reduce((a, c) => a + c.budget, 0);
  const totSpent = cats.reduce((a, c) => a + c.spent, 0);
  const tilbage = Math.max(0, totBudget - totSpent);
  const daysLeft = 11;
  const perDay = tilbage > 0 ? Math.round(tilbage / daysLeft) : 0;

  const monthsOver = useMemo(() => {
    let n = 0;
    for (let i = 0; i < 12; i++) {
      const f = cats.reduce((a, c) => a + (c.trend[i]?.v ?? 0), 0);
      if (f > totBudget) n++;
    }
    return n;
  }, [cats, totBudget]);
  const monthsOverSpark = useMemo(() => {
    const out: { m: number; v: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const f = cats.reduce((a, c) => a + (c.trend[i]?.v ?? 0), 0);
      out.push({ m: 1, v: Math.max(0, f - totBudget) });
    }
    return out;
  }, [cats, totBudget]);

  return (
    <div className="lg:sticky lg:top-32 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
      <KpiCard
        label="Tilbage i måneden"
        value={kr(tilbage)}
        tone={tilbage === 0 ? "rose" : "mint"}
        icon={<Wallet className="h-4 w-4" />}
        sub={`af ${kr(totBudget)} budget`}
      />
      <KpiCard
        label="Snit pr. dag tilbage"
        value={kr(perDay)}
        tone="mint"
        icon={<Target className="h-4 w-4" />}
        sub={`${daysLeft} dage tilbage`}
      />
      <KpiCard
        label="Måneder over i år"
        value={`${monthsOver} / 12`}
        tone={monthsOver >= 3 ? "rose" : monthsOver >= 1 ? "warn" : "mint"}
        icon={<Flame className="h-4 w-4" />}
        spark={monthsOverSpark}
      />
    </div>
  );
}

// =================================================================
const INSIGHT_COLORS = ["#10b981", "#f59e0b", "#6366f1", "#ec4899", "#06b6d4", "#84cc16", "#f97316", "#a855f7"];

function OverviewInsights({ categories: cats, onPick }: { categories: Category[]; onPick: (key: string) => void }) {
  const totBudget = cats.reduce((a, c) => a + c.budget, 0);
  const totSpent = cats.reduce((a, c) => a + c.spent, 0);

  const donutData = cats.map((c, i) => ({
    key: c.key,
    name: c.name,
    value: c.spent,
    fill: INSIGHT_COLORS[i % INSIGHT_COLORS.length],
  }));

  const months = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];
  const areaData = useMemo(() => {
    const expected = totalMonthlyExpected(cats);
    return Array.from({ length: 12 }, (_, i) => {
      const spent = cats.reduce((a, c) => a + (c.trend[i]?.v ?? 0), 0);
      const budget = expected[i] || totBudget;
      return {
        month: months[i],
        budget,
        spent,
        over: spent > budget ? spent - budget : 0,
      };
    });
  }, [cats, totBudget]);

  const top = [...cats].sort((a, b) => b.spent - a.spent).slice(0, 4);

  return (
    <section className="grid lg:grid-cols-5 gap-6">
      {/* Donut */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
        <div className="flex items-end justify-between mb-3 px-1">
          <h2 className="font-display text-xl font-bold">Hvor pengene går hen</h2>
          <span className="text-xs text-mint-950/50 font-bold">denne måned</span>
        </div>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={92}
                paddingAngle={2}
                stroke="none"
                onClick={(d: any) => d?.key && onPick(d.key)}
                cursor="pointer"
              >
                {donutData.map((d) => <Cell key={d.key} fill={d.fill} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: "white", border: "1px solid #e8dfd1", borderRadius: 12, fontSize: 12 }}
                formatter={(v: number, name: string) => [`${kr(v)} (${Math.round((v / totSpent) * 100)}%)`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {donutData.map((d) => (
            <button
              key={d.key}
              onClick={() => onPick(d.key)}
              className="flex items-center justify-between text-xs font-bold px-2 py-1.5 rounded-lg hover:bg-cream-50 transition-colors"
            >
              <span className="flex items-center gap-2 text-mint-950/70 min-w-0">
                <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ background: d.fill }} />
                <span className="truncate">{d.name}</span>
              </span>
              <span className="font-numeric tabular text-mint-950 shrink-0">{Math.round((d.value / totSpent) * 100)}%</span>
            </button>
          ))}
        </div>
      </div>

      {/* Area: 12-month budget vs spent */}
      <div className="lg:col-span-3 bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
        <div className="flex items-end justify-between mb-3 px-1">
          <h2 className="font-display text-xl font-bold">12 måneders forbrug</h2>
          <span className="text-xs text-mint-950/50 font-bold">vs. budgetloft</span>
        </div>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={areaData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spentArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#5b6f68" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#5b6f68" }} tickLine={false} axisLine={false} tickFormatter={(v) => krShort(v)} width={48} />
              <Tooltip
                contentStyle={{ background: "white", border: "1px solid #e8dfd1", borderRadius: 12, fontSize: 12 }}
                formatter={(v: number, name: string) => [kr(v), name === "spent" ? "Forbrug" : name === "budget" ? "Budget" : "Overforbrug"]}
              />
              <Area type="monotone" dataKey="spent" stroke="#10b981" strokeWidth={2} fill="url(#spentArea)" />
              <Bar dataKey="over" fill="#fb7185" radius={[4, 4, 0, 0]} barSize={10} />
              <Line type="monotone" dataKey="budget" stroke="#022c22" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              <Legend
                verticalAlign="bottom"
                height={24}
                iconType="circle"
                wrapperStyle={{ fontSize: 11, fontWeight: 700 }}
                formatter={(v) => (v === "spent" ? "Forbrug" : v === "budget" ? "Budget" : "Overforbrug")}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top 4 leaderboard */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
        <div className="flex items-end justify-between mb-4 px-1">
          <h2 className="font-display text-xl font-bold">Største poster</h2>
          <span className="text-xs text-mint-950/50 font-bold">tryk for at dykke ned</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {top.map((c, i) => {
            const pct = Math.round((c.spent / c.budget) * 100);
            const tone = c.status === "over" ? "text-rose-600" : c.status === "warn" ? "text-amber-600" : "text-mint-950";
            return (
              <button
                key={c.key}
                onClick={() => onPick(c.key)}
                className="text-left bg-cream-50 hover:bg-cream-100 rounded-2xl p-4 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-xl bg-white border border-cream-300 flex items-center justify-center" style={{ color: INSIGHT_COLORS[i % INSIGHT_COLORS.length] }}>
                    <c.icon className="h-4 w-4" />
                  </span>
                  <span className="font-bold text-sm text-mint-950 truncate">{c.name}</span>
                </div>
                <div className={`mt-3 font-numeric font-bold tabular text-2xl ${tone}`}>{kr(c.spent)}</div>
                <div className="text-[11px] text-mint-950/50 font-bold mt-0.5 font-numeric tabular">{pct}% af {kr(c.budget)}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}




function KpiCard({
  label, value, sub, tone = "mint", icon, spark,
}: {
  label: string; value: string; sub?: string;
  tone?: "mint" | "rose" | "warn";
  icon?: React.ReactNode;
  spark?: { m: number; v: number }[];
}) {
  const toneCls =
    tone === "rose" ? "text-rose-600" :
    tone === "warn" ? "text-sun-700" :
    "text-mint-700";
  const sparkColor =
    tone === "rose" ? "#fb7185" :
    tone === "warn" ? "#fbbf24" :
    "#10b981";
  return (
    <div className="bg-white rounded-3xl border border-cream-300 p-5 flex items-center gap-4">
      <div className={`h-10 w-10 rounded-2xl bg-cream-100 ${toneCls} flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">{label}</div>
        <div className={`font-display text-2xl font-bold tabular font-numeric mt-1 leading-tight ${toneCls}`}>{value}</div>
        {sub && <div className="text-xs text-mint-950/50 font-bold mt-1.5 font-numeric tabular">{sub}</div>}
      </div>
      {spark && (
        <div className="w-20 shrink-0">
          <Sparkline data={spark} color={sparkColor} height={44} />
        </div>
      )}
    </div>
  );
}

// =================================================================
// MyntrSuggestion — branded wrapper for all proactive suggestions
// =================================================================
// =================================================================
// BudgetByPostPanel — oversigt over budgetterede poster + simulator
// =================================================================
type Dream = { key: string; name: string; target: number; saved: number; deadline: string; monthly: number };
type Income = { key: string; name: string; amount: number };

const INITIAL_DREAMS: Dream[] = [
  { key: "nz-2027", name: "New Zealand 2027", target: 80000, saved: 18500, deadline: "Mar 2027", monthly: 4500 },
  { key: "kokken", name: "Nyt køkken", target: 120000, saved: 32000, deadline: "Dec 2027", monthly: 3500 },
  { key: "buffer", name: "Buffer (6 mdr.)", target: 90000, saved: 41000, deadline: "Løbende", monthly: 2000 },
];

const INITIAL_INCOMES: Income[] = [
  { key: "maja", name: "Maja løn", amount: 32500 },
  { key: "joachim", name: "Joachim løn", amount: 38200 },
];

function BudgetByPostPanel({
  categories: cats,
  onPick,
}: {
  categories: Category[];
  onPick: (key: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [dreams, setDreams] = useState<Dream[]>(INITIAL_DREAMS);
  const [incomes, setIncomes] = useState<Income[]>(INITIAL_INCOMES);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");

  const totalBudget = cats.reduce((a, c) => a + c.budget, 0);
  const postCount = cats.reduce((a, c) => a + c.posts.length, 0);
  const totalDreams = dreams.reduce((a, d) => a + d.monthly, 0);
  const totalIncome = incomes.reduce((a, i) => a + i.amount, 0);
  const radighed = totalIncome - totalBudget - totalDreams;

  function addIncome() {
    const amt = Number(newAmount);
    if (!newName.trim() || !Number.isFinite(amt) || amt <= 0) return;
    setIncomes((xs) => [...xs, { key: `inc-${Date.now()}`, name: newName.trim(), amount: amt }]);
    setNewName(""); setNewAmount(""); setAddOpen(false);
  }
  function removeIncome(k: string) {
    setIncomes((xs) => xs.filter((i) => i.key !== k));
  }

  return (
    <section className="rounded-3xl bg-white border border-cream-200 shadow-[0_8px_30px_-12px_rgba(2,44,34,0.10)] overflow-hidden">
      <div className="p-5 sm:p-6 flex items-start justify-between gap-4 flex-wrap border-b border-cream-200">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-mint-100 text-mint-700 flex items-center justify-center shrink-0">
            <Wallet className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Budgetterede poster</h3>
            <p className="text-sm text-mint-950/60 font-bold mt-1">
              {postCount} poster · {cats.length} kategorier · {dreams.length} mål · samlet <span className="font-numeric tabular">{kr(totalBudget + totalDreams)}</span>/md
            </p>
          </div>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2 shrink-0"
        >
          <Sparkles className="h-4 w-4" /> Rediger
        </Button>
      </div>

      <Accordion type="multiple" className="divide-y divide-cream-200">
        {cats.map((c) => {
          const Icon = c.icon;
          return (
            <AccordionItem key={c.key} value={c.key} className="border-0">
              <AccordionTrigger className="px-5 sm:px-6 py-4 hover:no-underline hover:bg-cream-50/60 [&>svg]:text-mint-950/40">
                <div className="flex items-center justify-between gap-3 flex-1 pr-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-2xl bg-cream-100 flex items-center justify-center text-mint-950 shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">{c.name}</div>
                      <div className="text-xs text-mint-950/50 font-bold mt-0.5">
                        {c.posts.length} poster
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-bold font-numeric tabular text-mint-950">
                    {kr(c.budget)}<span className="text-mint-950/40">/md</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-5 sm:px-6 pb-5">
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 pl-12">
                  {c.posts.map((p) => (
                    <li key={p.key} className="flex items-center justify-between gap-3 text-sm py-1">
                      <button onClick={() => onPick(c.key)} className="text-mint-950/70 truncate hover:underline text-left">
                        {p.name}
                      </button>
                      <span className="font-bold font-numeric tabular text-mint-950/80 shrink-0">{kr(p.budget)}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}

        {/* Drømme/mål rendered som særlige kategorier */}
        {dreams.map((d) => {
          const pct = Math.min(100, Math.round((d.saved / d.target) * 100));
          return (
            <AccordionItem key={d.key} value={d.key} className="border-0 bg-purple-50/40">
              <AccordionTrigger className="px-5 sm:px-6 py-4 hover:no-underline hover:bg-purple-50/70 [&>svg]:text-mint-950/40">
                <div className="flex items-center justify-between gap-3 flex-1 pr-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 ring-1 ring-purple-200">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold flex items-center gap-2">
                        {d.name}
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100 rounded-full px-2 py-0.5">Mål</span>
                      </div>
                      <div className="text-xs text-mint-950/50 font-bold mt-0.5">
                        {pct}% sparet op · {d.deadline}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-bold font-numeric tabular text-mint-950">
                    {kr(d.monthly)}<span className="text-mint-950/40">/md</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-5 sm:px-6 pb-5">
                <div className="pl-12">
                  <div className="h-1.5 rounded-full bg-purple-100 overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-1.5 text-xs text-mint-950/60 font-bold font-numeric tabular">
                    <span>{kr(d.saved)} sparet</span><span>Mål: {kr(d.target)}</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <div className="px-5 sm:px-6 py-3 border-t border-cream-200 bg-cream-50/40">
        <button
          onClick={() => toast.info("Tilføj kategori/mål kommer snart")}
          className="w-full rounded-xl border border-dashed border-mint-700/40 text-mint-700 hover:bg-mint-50 font-bold text-sm py-2.5 flex items-center justify-center gap-2"
        >
          <Plus className="h-4 w-4" /> Tilføj kategori eller mål
        </button>
      </div>

      {/* Indtægter */}
      <div className="p-5 sm:p-6 border-t border-cream-200">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-mint-100 text-mint-700 flex items-center justify-center shrink-0">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div>
              <div className="font-bold">Indtægter</div>
              <div className="text-xs text-mint-950/50 font-bold mt-0.5">{incomes.length} kilder · samlet <span className="font-numeric tabular">{kr(totalIncome)}</span>/md</div>
            </div>
          </div>
          <Button
            onClick={() => setAddOpen(true)}
            variant="outline"
            className="rounded-full font-bold gap-2 border-cream-200"
          >
            <Plus className="h-4 w-4" /> Tilføj
          </Button>
        </div>
        <ul className="divide-y divide-cream-100 rounded-2xl border border-cream-200 bg-white">
          {incomes.map((i) => (
            <li key={i.key} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-bold text-sm">{i.name}</span>
              <div className="flex items-center gap-3">
                <span className="font-bold font-numeric tabular text-mint-950">{kr(i.amount)}<span className="text-mint-950/40">/md</span></span>
                <button onClick={() => removeIncome(i.key)} className="text-mint-950/40 hover:text-mint-950" aria-label="Fjern">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Rådighedsbeløb */}
        <div className="mt-5 rounded-2xl bg-mint-950 text-cream-50 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-cream-50/60 mb-3">Rådighedsbeløb</div>
          <ul className="space-y-1.5 text-sm font-bold">
            <li className="flex items-center justify-between"><span className="text-cream-50/70">Indtægter</span><span className="font-numeric tabular">{kr(totalIncome)}</span></li>
            <li className="flex items-center justify-between"><span className="text-cream-50/70">− Budgetterede poster</span><span className="font-numeric tabular">−{kr(totalBudget)}</span></li>
            <li className="flex items-center justify-between"><span className="text-cream-50/70">− Drømme & mål</span><span className="font-numeric tabular">−{kr(totalDreams)}</span></li>
          </ul>
          <div className="h-px bg-cream-50/15 my-3" />
          <div className="flex items-end justify-between">
            <span className="font-bold">Til rådighed/md</span>
            <span className={`font-display text-3xl font-bold font-numeric tabular ${radighed >= 0 ? "text-cream-50" : "text-red-300"}`}>{kr(radighed)}</span>
          </div>
        </div>
      </div>

      <BudgetSimulatorDialog open={open} onOpenChange={setOpen} categories={cats} />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Tilføj indtægt</DialogTitle>
            <DialogDescription>Fx løn, freelance eller ydelse.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <label className="text-xs font-bold text-mint-950/60 uppercase tracking-wider">Navn</label>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="fx Maja løn"
                className="mt-1 w-full rounded-xl border border-cream-200 bg-white px-3 py-2 text-sm font-bold focus:outline-none focus:border-mint-700"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-mint-950/60 uppercase tracking-wider">Beløb pr. md (kr)</label>
              <input
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value.replace(/[^0-9]/g, ""))}
                inputMode="numeric"
                placeholder="0"
                className="mt-1 w-full rounded-xl border border-cream-200 bg-white px-3 py-2 text-sm font-bold font-numeric tabular focus:outline-none focus:border-mint-700"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)} className="rounded-full font-bold">Annullér</Button>
            <Button onClick={addIncome} className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold">Tilføj</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function BudgetSimulatorDialog({
  open, onOpenChange, categories: cats,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  categories: Category[];
}) {
  type Draft = Record<string, number>; // postKey -> budget
  const initial = useMemo<Draft>(() => {
    const d: Draft = {};
    for (const c of cats) for (const p of c.posts) d[p.key] = p.budget;
    return d;
  }, [cats]);

  const [draft, setDraft] = useState<Draft>(initial);

  useEffect(() => {
    if (open) setDraft(initial);
  }, [open, initial]);

  const originalTotal = cats.reduce((a, c) => a + c.budget, 0);
  const newTotal = Object.values(draft).reduce((a, v) => a + (Number.isFinite(v) ? v : 0), 0);
  const delta = newTotal - originalTotal;
  const changed = Object.entries(draft).filter(([k, v]) => v !== initial[k]).length;

  function reset() {
    setDraft(initial);
  }

  function apply() {
    toast.success("Simulering anvendt", {
      description: `${changed} poster ændret · nyt budget ${kr(newTotal)}/md (${delta >= 0 ? "+" : ""}${kr(delta)})`,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Simulér dit budget</DialogTitle>
          <DialogDescription>
            Justér beløb for de enkelte poster og se hvordan dit samlede månedsbudget ændrer sig. Intet gemmes endnu.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto -mx-6 px-6 divide-y divide-cream-200">
          {cats.map((c) => {
            const Icon = c.icon;
            const catTotal = c.posts.reduce((a, p) => a + (draft[p.key] ?? 0), 0);
            return (
              <div key={c.key} className="py-4">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-mint-700" />
                    <span className="font-bold">{c.name}</span>
                  </div>
                  <span className="text-xs font-bold font-numeric tabular text-mint-950/60">
                    {kr(catTotal)}/md
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {c.posts.map((p) => {
                    const v = draft[p.key] ?? 0;
                    const diff = v - (initial[p.key] ?? 0);
                    return (
                      <li key={p.key} className="flex items-center gap-3">
                        <span className="flex-1 text-sm text-mint-950/80 truncate">{p.name}</span>
                        {diff !== 0 && (
                          <span className={`text-xs font-bold font-numeric tabular ${diff > 0 ? "text-rose-600" : "text-mint-700"}`}>
                            {diff > 0 ? "+" : ""}{krShort(diff)}
                          </span>
                        )}
                        <div className="relative">
                          <input
                            type="number"
                            value={v}
                            onChange={(e) => setDraft((d) => ({ ...d, [p.key]: Math.max(0, Number(e.target.value) || 0) }))}
                            className="w-28 rounded-lg border border-cream-300 bg-cream-50 px-3 py-1.5 pr-9 text-right text-sm font-bold font-numeric tabular focus:outline-none focus:border-mint-500 focus:bg-white"
                          />
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-mint-950/40 font-bold pointer-events-none">kr</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-cream-100 px-4 py-3 flex items-center justify-between gap-4 text-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-mint-950/50">Samlet/md</div>
            <div className="font-bold font-numeric tabular text-mint-950">
              {kr(originalTotal)} <ArrowRight className="inline h-3.5 w-3.5 mx-1 text-mint-950/40" /> {kr(newTotal)}
            </div>
          </div>
          <div className={`text-right font-bold font-numeric tabular ${delta > 0 ? "text-rose-600" : delta < 0 ? "text-mint-700" : "text-mint-950/50"}`}>
            {delta === 0 ? "Ingen ændring" : `${delta > 0 ? "+" : ""}${kr(delta)}`}
            <div className="text-xs text-mint-950/50 mt-0.5">{changed} {changed === 1 ? "post" : "poster"} ændret</div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="ghost" onClick={reset} disabled={changed === 0}>Nulstil</Button>
          <Button onClick={apply} disabled={changed === 0} className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2">
            Anvend simulering <ArrowRight className="h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MyntrSuggestion({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "muted";
}) {
  return (
    <section
      className={`relative rounded-3xl border p-[2px] ${
        tone === "muted"
          ? "border-cream-300 bg-gradient-to-br from-cream-200 to-cream-100"
          : "border-transparent bg-gradient-to-br from-sun-300 via-mint-300 to-mint-500"
      } shadow-[0_8px_30px_-12px_rgba(2,44,34,0.15)]`}
    >
      <div className="absolute -top-3 left-5 sm:left-6 z-10 inline-flex items-center gap-1.5 bg-mint-950 text-cream-50 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-[0_2px_8px_rgba(2,44,34,0.25)]">
        <Sparkles className="h-3 w-3" /> Myntr forslag
      </div>
      <div className="rounded-[1.4rem] bg-white overflow-hidden">{children}</div>
    </section>
  );
}

// =================================================================
// RebalancePanel — forslag baseret på 12 mdr. snit
// =================================================================
function RebalancePanel({
  categories: cats,
  onApply,
}: {
  categories: Category[];
  onApply: (next: Record<string, number>) => void;
}) {
  const suggestions = useMemo(() => {
    const raw = cats.map((c) => {
      const avg = c.trend.reduce((a, t) => a + t.v, 0) / c.trend.length;
      const delta = Math.round((avg - c.budget) / 50) * 50;
      return { key: c.key, name: c.name, icon: c.icon, current: c.budget, avg: Math.round(avg), delta };
    });
    const sum = raw.reduce((a, r) => a + r.delta, 0);
    if (sum !== 0 && raw.length > 0) {
      const sorted = [...raw].sort((a, b) => a.delta - b.delta);
      sorted[0].delta -= sum;
    }
    return raw.map((r) => ({ ...r, proposed: r.current + r.delta }));
  }, [cats]);

  const anyChange = suggestions.some((s) => s.delta !== 0);
  const moved = suggestions
    .filter((s) => s.delta !== 0)
    .reduce((a, s) => a + Math.abs(s.delta), 0) / 2;

  if (!anyChange) {
    return (
      <MyntrSuggestion tone="muted">
        <div className="p-6 pt-7 flex items-start gap-4">
          <div className="h-10 w-10 rounded-2xl bg-mint-100 text-mint-700 flex items-center justify-center shrink-0">
            <Check className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Dit budget matcher dit forbrug</h3>
            <p className="text-sm text-mint-950/60 font-bold mt-1">
              Vi ser ingen markante skævheder de sidste 12 måneder. Intet at rebalancere lige nu.
            </p>
          </div>
        </div>
      </MyntrSuggestion>
    );
  }

  function handleApply() {
    const next: Record<string, number> = {};
    for (const s of suggestions) next[s.key] = s.proposed;
    onApply(next);
    toast.success("Budget opdateret", {
      description: `${kr(moved)} flyttet mellem ${suggestions.filter((s) => s.delta !== 0).length} kategorier.`,
    });
  }

  return (
    <MyntrSuggestion>
      <div className="p-5 sm:p-6 pt-7 flex items-start justify-between gap-4 flex-wrap border-b border-cream-200">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-sun-100 text-sun-700 flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Justér efter 12 måneders forbrug</h3>
            <p className="text-sm text-mint-950/60 font-bold mt-1">
              Flyt {kr(moved)} fra kategorier med underforbrug til dem med overforbrug — uden at ændre dit samlede budget.
            </p>
          </div>
        </div>
        <Button
          onClick={handleApply}
          className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2 shrink-0"
        >
          Anvend forslag <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
      <ul>
        {suggestions.map((s, i) => {
          const Icon = s.icon;
          const tone = s.delta > 0 ? "rose" : s.delta < 0 ? "mint" : "muted";
          const toneText =
            tone === "rose" ? "text-rose-600" :
            tone === "mint" ? "text-mint-700" :
            "text-mint-950/40";
          return (
            <li
              key={s.key}
              className={`px-5 sm:px-6 py-4 flex items-center gap-4 ${""}`}
            >
              <div className="h-9 w-9 rounded-2xl bg-cream-100 flex items-center justify-center text-mint-950 shrink-0">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold">{s.name}</div>
                <div className="text-xs text-mint-950/50 font-bold mt-0.5">
                  Snit 12 mdr: <span className="font-numeric tabular">{kr(s.avg)}</span>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-sm font-bold font-numeric tabular">
                <span className="text-mint-950/50">{krShort(s.current)}</span>
                <ArrowRight className="h-3.5 w-3.5 text-mint-950/30" />
                <span className="text-mint-950">{krShort(s.proposed)}</span>
              </div>
              <div className={`shrink-0 w-20 text-right text-sm font-bold font-numeric tabular ${toneText}`}>
                {s.delta === 0 ? "—" : `${s.delta > 0 ? "+" : ""}${krShort(s.delta)}`}
              </div>
            </li>
          );
        })}
      </ul>
    </MyntrSuggestion>
  );
}

// =================================================================
// AdjustFixedPaymentDialog — multi-step
// =================================================================
type AdjustStep = "input" | "transfer" | "bank-confirm";

function AdjustFixedPaymentDialog({
  open, onOpenChange, item, catName, postName, onApply,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  item: Item;
  catName: string;
  postName: string;
  onApply: (fasteIndex: number, oldAmount: number, newAmount: number, monthlyDelta: number) => void;
}) {
  const faste = item.faste ?? [];
  const [fasteIdx, setFasteIdx] = useState(0);
  const [newAmount, setNewAmount] = useState<number>(faste[0]?.amount ?? 0);
  const [step, setStep] = useState<AdjustStep>("input");

  function reset(i = 0) {
    setFasteIdx(i);
    setNewAmount(faste[i]?.amount ?? 0);
    setStep("input");
  }

  function close() {
    onOpenChange(false);
    setTimeout(() => reset(0), 200);
  }

  const selected = faste[fasteIdx];
  if (!selected) return null;

  const cadenceFactor = /kvartal/i.test(selected.cadence) ? 1 / 3
    : /år/i.test(selected.cadence) ? 1 / 12
    : 1;
  const oldMonthly = Math.round(selected.amount * cadenceFactor);
  const newMonthly = Math.round(newAmount * cadenceFactor);
  const monthlyDelta = newMonthly - oldMonthly;

  const totalFast = faste.reduce((a, f, i) => {
    const cf = /kvartal/i.test(f.cadence) ? 1 / 3 : /år/i.test(f.cadence) ? 1 / 12 : 1;
    const amount = i === fasteIdx ? newAmount : f.amount;
    return a + amount * cf;
  }, 0);
  const oldTransfer = Math.ceil((totalFast - monthlyDelta) / 100) * 100;
  const newTransfer = Math.ceil(totalFast / 100) * 100;
  const transferDelta = newTransfer - oldTransfer;

  function confirmInput() {
    if (monthlyDelta === 0) {
      toast.info("Ingen ændring", { description: "Beløbet er det samme som før." });
      return;
    }
    onApply(fasteIdx, selected.amount, newAmount, monthlyDelta);
    setStep("transfer");
  }

  function confirmBank() {
    setStep("bank-confirm");
  }

  function finishBankAuto() {
    toast.success("Overførsel justeret i banken", {
      description: `Månedlig overførsel ændret til ${kr(newTransfer)}. Rådighedsbeløb reduceret med ${kr(Math.max(0, transferDelta))}/md.`,
    });
    close();
  }

  function finishManually() {
    toast("Husk at justere selv i banken", {
      description: `Sæt overførsel til budgetkontoen til ${kr(newTransfer)}/md.`,
    });
    close();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) close(); else onOpenChange(o); }}>
      <DialogContent className="sm:max-w-md bg-cream-50 border-cream-300">
        {step === "input" && (
          <>
            <DialogHeader>
              <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">
                {catName} · {postName} · {item.name}
              </div>
              <DialogTitle className="font-display text-2xl font-bold tracking-tight">
                Justér fast betaling
              </DialogTitle>
              <DialogDescription className="text-sm text-mint-950/60 font-bold">
                Skriv det nye beløb fra fakturaen. Vi opdaterer posten og hjælper dig med din månedlige overførsel.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-2">
              {faste.length > 1 && (
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">Hvilken betaling?</label>
                  <div className="mt-2 grid gap-2">
                    {faste.map((f, i) => (
                      <button
                        key={i}
                        onClick={() => { setFasteIdx(i); setNewAmount(f.amount); }}
                        className={`text-left px-4 py-3 rounded-2xl border-2 transition-colors ${
                          i === fasteIdx
                            ? "border-mint-500 bg-white"
                            : "border-cream-300 bg-white hover:border-mint-300"
                        }`}
                      >
                        <div className="font-bold">{f.name}</div>
                        <div className="text-xs text-mint-950/50 font-bold mt-0.5">{f.cadence}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-cream-300 p-4">
                <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">{selected.name}</div>
                <div className="text-xs text-mint-950/50 font-bold mt-0.5">{selected.cadence}</div>
                <div className="mt-3 flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="new-amount" className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold block mb-1">
                      Nyt beløb
                    </label>
                    <input
                      id="new-amount"
                      type="number"
                      value={newAmount}
                      onChange={(e) => setNewAmount(Number(e.target.value) || 0)}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-cream-300 focus:border-mint-500 outline-none font-numeric tabular font-bold text-lg bg-cream-50"
                    />
                  </div>
                  <div className="text-sm font-bold text-mint-950/60 pb-3">kr</div>
                </div>
                <div className="mt-3 text-xs text-mint-950/60 font-bold">
                  Tidligere: <span className="font-numeric tabular">{kr(selected.amount)}</span>
                  {monthlyDelta !== 0 && (
                    <>
                      {" · "}
                      <span className={monthlyDelta > 0 ? "text-rose-600" : "text-mint-700"}>
                        {monthlyDelta > 0 ? "+" : ""}{kr(monthlyDelta)}/md
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <DialogFooter className="mt-2 gap-2">
              <Button variant="ghost" onClick={close} className="rounded-full font-bold">Annullér</Button>
              <Button onClick={confirmInput} className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold">
                Justér post
              </Button>
            </DialogFooter>
          </>
        )}

        {step === "transfer" && (
          <>
            <DialogHeader>
              <div className="text-xs uppercase tracking-[0.18em] text-mint-700 font-bold flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> Post justeret
              </div>
              <DialogTitle className="font-display text-2xl font-bold tracking-tight">
                Husk din månedlige overførsel
              </DialogTitle>
              <DialogDescription className="text-sm text-mint-950/60 font-bold">
                Din overførsel til budgetkontoen bør justeres så den dækker den nye faste betaling.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-white rounded-2xl border-2 border-mint-200 p-5 mt-2">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">Overførsel til budgetkonto</div>
                  <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                    <span className="font-numeric tabular text-mint-950/40 line-through text-lg font-bold">{kr(oldTransfer)}</span>
                    <ArrowRight className="h-4 w-4 text-mint-950/40" />
                    <span className="font-display font-bold text-3xl tabular font-numeric text-mint-700">{kr(newTransfer)}</span>
                  </div>
                  <div className="text-xs text-mint-950/60 font-bold mt-2">
                    {transferDelta > 0
                      ? <>Det er <span className="text-rose-600">+{kr(transferDelta)}/md</span> mere — husk at opdatere det i din bank.</>
                      : transferDelta < 0
                      ? <>Det er <span className="text-mint-700">{kr(transferDelta)}/md</span> mindre — du kan sænke beløbet i banken.</>
                      : <>Ingen ændring i overførsel — beløbet udlignes i budgettet.</>}
                  </div>
                </div>
                <Wallet className="h-6 w-6 text-mint-700 shrink-0" />
              </div>
            </div>

            <DialogFooter className="mt-2 gap-2 flex-col sm:flex-row">
              <Button variant="ghost" onClick={finishManually} className="rounded-full font-bold">
                Jeg gør det selv
              </Button>
              <Button onClick={confirmBank} className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2">
                <Sparkles className="h-4 w-4" /> Justér automatisk i banken
              </Button>
            </DialogFooter>
          </>
        )}

        {step === "bank-confirm" && (
          <>
            <DialogHeader>
              <div className="text-xs uppercase tracking-[0.18em] text-rose-600 font-bold flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5" /> Bekræft ændring
              </div>
              <DialogTitle className="font-display text-2xl font-bold tracking-tight">
                Det går ud over dit rådighedsbeløb
              </DialogTitle>
              <DialogDescription className="text-sm text-mint-950/60 font-bold">
                Vi flytter automatisk overførslen i din bank — men en højere overførsel betyder mindre at bruge frit.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-rose-50 rounded-2xl border-2 border-rose-200 p-5 mt-2">
              <div className="text-[11px] uppercase tracking-[0.16em] text-rose-600 font-bold">Rådighedsbeløb ændres</div>
              <div className="mt-1 font-display text-3xl font-bold font-numeric tabular text-rose-600">
                {transferDelta > 0 ? `−${kr(transferDelta)}` : kr(Math.abs(transferDelta))}/md
              </div>
              <p className="text-sm text-mint-950 font-bold mt-2 leading-relaxed">
                Den nye overførsel bliver <span className="font-numeric tabular">{kr(newTransfer)}/md</span>.
                Du kan altid ændre den igen herfra.
              </p>
            </div>

            <DialogFooter className="mt-2 gap-2">
              <Button variant="ghost" onClick={() => setStep("transfer")} className="rounded-full font-bold">
                Annullér
              </Button>
              <Button onClick={finishBankAuto} className="bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold gap-2">
                <Check className="h-4 w-4" /> Ja, justér i banken
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

// =================================================================
// Calendar view (yearly grid): months × categories, foldable to posts,
// with year-over-year comparison and embedded Myntr-forslag.
// =================================================================

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];
const CURRENT_MONTH = 2; // Marts (0-indexed)

// Deterministic small hash
function hashStr(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Infer a payment cadence from item characteristics so the calendar shows
// realistic spikes (insurance quarterly, rent monthly, etc.) instead of a
// smooth trend.
type Cadence = { months: number[]; perPayment: number };
function paymentSchedule(itemKey: string, itemName: string, monthlyBudget: number): Cadence {
  const annual = monthlyBudget * 12;
  const name = itemName.toLowerCase();
  const h = hashStr(itemKey + itemName);

  // Yearly
  if (/ejendomsskat|abonnement.*år|årlig/.test(name)) {
    return { months: [h % 12], perPayment: annual };
  }
  // Half-yearly
  if (/forsikring|husfors/.test(name)) {
    const start = h % 6;
    return { months: [start, start + 6], perPayment: annual / 2 };
  }
  // Quarterly
  if (/vand|varme|hofor|kvartal/.test(name)) {
    const start = h % 3;
    return { months: [start, start + 3, start + 6, start + 9], perPayment: annual / 4 };
  }
  // Sparse (3-5 a year) for "vedligehold"/oplevelser
  if (/vedlige|maling|oplevelser|have/.test(name)) {
    const n = 3 + (h % 3);
    const ms: number[] = [];
    for (let i = 0; i < n; i++) ms.push(Math.floor((i * 12 + (h % 4)) / n) % 12);
    return { months: Array.from(new Set(ms)), perPayment: annual / n };
  }
  // Default: monthly
  return { months: Array.from({ length: 12 }, (_, i) => i), perPayment: monthlyBudget };
}

type CellAmount = { amount: number; lastYear: number };

function monthlyForItem(it: Item): CellAmount[] {
  const sched = paymentSchedule(it.key, it.name, it.budget);
  const ly: CellAmount[] = Array.from({ length: 12 }, () => ({ amount: 0, lastYear: 0 }));
  sched.months.forEach((m) => {
    // Mild variance so numbers look natural without making equal-split bills wildly uneven.
    const variance = 0.98 + ((hashStr(`${it.key}-${m}`) % 5) / 100); // 0.98..1.02
    const lyVariance = 0.90 + ((hashStr(`${it.key}-ly-${m}`) % 8) / 100); // 0.90..0.97
    ly[m % 12].amount = Math.round(sched.perPayment * variance);
    ly[m % 12].lastYear = Math.round(sched.perPayment * lyVariance);
  });
  return ly;
}

function aggregate(rows: CellAmount[][]): CellAmount[] {
  return Array.from({ length: 12 }, (_, i) => ({
    amount: rows.reduce((a, r) => a + r[i].amount, 0),
    lastYear: rows.reduce((a, r) => a + r[i].lastYear, 0),
  }));
}

type CellDetail = {
  catName: string;
  postName: string;
  postKey: string;
  catKey: string;
  monthIndex: number;
  amount: number;
  lastYear: number;
  monthlyBudget: number;
  cadenceLabel: string;
  paymentsPerYear: number;
  annualBudget: number;
  annualPaid: number;
  annualExpected: number;
  receipts: { receipt: Receipt; itemName: string; itemKey: string; receiptIndex: number }[];
  items: { name: string; key: string; amount: number }[];
};

function cadenceFromMonthly(monthly: CellAmount[]): { label: string; count: number } {
  const count = monthly.filter((m) => m.amount > 0).length;
  if (count <= 1) return { label: "Årligt", count };
  if (count === 2) return { label: "Halvårligt", count };
  if (count >= 3 && count <= 4) return { label: "Kvartalsvis", count };
  if (count >= 11) return { label: "Månedligt", count };
  return { label: `${count} betalinger/år`, count };
}

function CalendarView({
  categories: cats,
  onBack,
  onNavigate,
}: {
  categories: Category[];
  onBack: () => void;
  onNavigate: (v: View) => void;
}) {
  const [compareLY, setCompareLY] = useState(false);
  const [cellDetail, setCellDetail] = useState<CellDetail | null>(null);


  const catColor = useMemo(() => {
    const m: Record<string, string> = {};
    cats.forEach((c, i) => { m[c.key] = INSIGHT_COLORS[i % INSIGHT_COLORS.length]; });
    return m;
  }, [cats]);

  // Build row data
  const data = useMemo(() => {
    return cats.map((c) => {
      const postRows = c.posts.map((p) => {
        const items = p.items ?? [{ key: p.key, name: p.name, budget: p.budget, spent: p.spent, status: p.status, trend: p.trend } as Item];
        const itemMonthly = items.map((it) => monthlyForItem(it));
        const postMonthly = aggregate(itemMonthly);
        return { post: p, items, itemMonthly, postMonthly };
      });
      const catMonthly = aggregate(postRows.map((pr) => pr.postMonthly));
      return { cat: c, postRows, catMonthly };
    });
  }, [cats]);

  const totalMonthly = useMemo(() => aggregate(data.map((d) => d.catMonthly)), [data]);
  const yearTotal = totalMonthly.reduce((a, m) => a + m.amount, 0);
  const yearTotalLY = totalMonthly.reduce((a, m) => a + m.lastYear, 0);
  const yearDelta = yearTotal - yearTotalLY;

  // Detect items that have risen vs last year for the Myntr suggestion.
  const suggestions = useMemo(() => {
    const out: { itemName: string; catKey: string; postKey: string; itemKey: string; rise: number; pct: number }[] = [];
    data.forEach(({ cat: c, postRows }) => {
      postRows.forEach(({ post: p, items, itemMonthly }) => {
        items.forEach((it, idx) => {
          const cur = itemMonthly[idx].reduce((a, m) => a + m.amount, 0);
          const last = itemMonthly[idx].reduce((a, m) => a + m.lastYear, 0);
          if (last > 0 && (cur - last) / last > 0.10) {
            out.push({
              itemName: it.name, catKey: c.key, postKey: p.key, itemKey: it.key,
              rise: cur - last, pct: (cur - last) / last,
            });
          }
        });
      });
    });
    return out.sort((a, b) => b.rise - a.rise).slice(0, 1);
  }, [data]);

  function fmt(n: number) {
    if (n === 0) return "";
    return n.toLocaleString("da-DK");
  }

  function renderRow(opts: {
    name: string;
    indent?: boolean;
    color?: string;
    onNameClick?: () => void;
    onCellClick?: (i: number) => void;
    monthly: CellAmount[];
    annualBudget: number;
    bold?: boolean;
    muted?: boolean;
    key?: string;
  }) {
    const total = opts.monthly.reduce((a, m) => a + m.amount, 0);
    const totalLY = opts.monthly.reduce((a, m) => a + m.lastYear, 0);
    const budgetDelta = total - opts.annualBudget;
    const rowBg = opts.bold ? "bg-cream-100" : "bg-white";
    const textWeight = opts.bold ? "font-bold text-mint-950" : "font-semibold text-mint-950/80";
    return (
      <tr key={opts.key} className={`${rowBg} ${opts.bold ? "border-t-2 border-cream-300" : ""}`}>
        <th className={`sticky left-0 z-10 ${rowBg} text-left px-4 py-3.5 border-b border-cream-200`}>
          <div className={`flex items-center gap-2.5 ${opts.indent ? "pl-8" : ""}`}>
            {opts.color && !opts.indent && <span className="h-3 w-3 rounded-sm shrink-0" style={{ background: opts.color }} />}
            <button
              onClick={opts.onNameClick}
              disabled={!opts.onNameClick}
              className={`text-[13px] truncate text-left ${opts.onNameClick ? "hover:underline" : ""} ${textWeight}`}
            >
              {opts.name}
            </button>
          </div>
        </th>
        {opts.monthly.map((m, i) => {
          const isThis = i === CURRENT_MONTH;
          const empty = m.amount === 0;
          const diff = m.amount - m.lastYear;
          const clickable = !!opts.onCellClick && !empty;
          const baseTone = empty ? "text-mint-950/20" : opts.bold ? "text-mint-950 font-bold" : "text-mint-950/80";
          return (
            <td
              key={i}
              className={`px-3 py-3.5 text-right border-b border-cream-200 font-numeric tabular text-xs ${
                isThis ? "bg-mint-50/40" : ""
              } ${baseTone} ${clickable ? "cursor-pointer hover:bg-mint-50/70 transition-colors" : ""}`}
              onClick={clickable ? () => opts.onCellClick!(i) : undefined}
            >
              <div className="leading-tight">{fmt(m.amount) || "·"}</div>
              {compareLY && !empty && (
                <div className={`text-[10px] font-bold leading-tight mt-0.5 ${
                  diff > 0 ? "text-rose-500" : diff < 0 ? "text-mint-700" : "text-mint-950/30"
                }`}>
                  {diff > 0 ? "▲" : diff < 0 ? "▼" : "·"} {fmt(Math.abs(diff))}
                </div>
              )}
            </td>
          );
        })}
        <td className={`px-4 py-3.5 text-right border-b border-cream-200 ${opts.bold ? "bg-cream-200" : "bg-cream-50"} font-numeric tabular text-xs ${opts.bold ? "font-bold text-mint-950" : "font-semibold text-mint-950/80"}`}>
          {fmt(total) || "·"}
          {compareLY && totalLY > 0 && (
            <div className={`text-[10px] font-bold mt-0.5 ${
              total - totalLY > 0 ? "text-rose-500" : total - totalLY < 0 ? "text-mint-700" : "text-mint-950/30"
            }`}>
              {total - totalLY > 0 ? "▲" : "▼"} {fmt(Math.abs(total - totalLY))}
            </div>
          )}
        </td>
        <td className={`px-4 py-3.5 text-right border-b border-cream-200 ${opts.bold ? "bg-cream-200" : "bg-cream-50"} font-numeric tabular text-xs ${opts.bold ? "font-bold text-mint-950/80" : "text-mint-950/60"}`}>
          {fmt(Math.round(total / 12)) || "·"}
        </td>
        <td className={`px-4 py-3.5 text-right border-b border-cream-200 ${opts.bold ? "bg-cream-200" : "bg-cream-50"} font-numeric tabular text-xs`}>
          <div className={`${opts.bold ? "font-bold text-mint-950/80" : "text-mint-950/60"}`}>
            {fmt(opts.annualBudget) || "·"}
          </div>
          {opts.annualBudget > 0 && (
            <div className={`text-[10px] font-bold leading-tight mt-0.5 ${
              budgetDelta > 0 ? "text-rose-500" : budgetDelta < 0 ? "text-mint-700" : "text-mint-950/30"
            }`}>
              {budgetDelta > 0 ? "+" : ""}{fmt(budgetDelta)}
            </div>
          )}
        </td>
      </tr>
    );
  }

  const monthCols = 12;

  return (
    <div className="space-y-8">
      <div className="px-1 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <BackButton onClick={onBack} label="Tilbage til overblik" />
          <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">Årskalender</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">2026</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCompareLY((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              compareLY
                ? "bg-mint-950 text-cream-50 hover:bg-mint-900"
                : "bg-white border border-cream-300 text-mint-950 hover:bg-cream-100"
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            {compareLY ? "Skjul sidste år" : "Sammenlign med sidste år"}
          </button>
        </div>
      </div>

      {suggestions.length > 0 && (
        <MyntrSuggestion>
          <div className="p-5 sm:p-6 pt-7 flex items-start gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="font-display text-lg font-bold text-mint-950">
                Dine {suggestions[0].itemName.toLowerCase()} er steget med {Math.round(suggestions[0].pct * 100)}%
              </div>
              <p className="text-sm text-mint-950/70 font-bold mt-1 leading-relaxed">
                I år koster {suggestions[0].itemName} <span className="font-numeric tabular">{kr(suggestions[0].rise)}</span> mere end sidste år.
                Vi anbefaler at justere både dit budget og din månedlige overførsel til budgetkontoen, så du undgår at komme bagud.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNavigate({ level: "item", cat: suggestions[0].catKey, post: suggestions[0].postKey, item: suggestions[0].itemKey })}
                className="px-3 py-2 rounded-full text-xs font-bold text-mint-950 hover:bg-mint-50 transition-colors"
              >
                Se posten
              </button>
              <button
                onClick={() => {
                  toast.success("Budget justeret automatisk", {
                    description: `Vi har øget dit budget og månedlige overførsel til ${suggestions[0].itemName.toLowerCase()} med ${kr(Math.round(suggestions[0].rise / 12))}/md.`,
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-950 text-cream-50 text-sm font-bold hover:bg-mint-900 transition-colors"
              >
                <Check className="h-4 w-4" /> Justér budget
              </button>
            </div>
          </div>
        </MyntrSuggestion>
      )}

      <section className="bg-white rounded-3xl border border-cream-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-mint-950 text-cream-50">
                <th className="sticky left-0 z-20 bg-mint-950 text-left px-3 py-3 text-xs font-bold uppercase tracking-wider">
                  Kategori
                </th>
                {MONTH_LABELS.map((m, i) => (
                  <th
                    key={m}
                    className={`px-2 py-3 text-right text-[11px] font-bold uppercase tracking-wider ${
                      i === CURRENT_MONTH ? "bg-mint-900" : ""
                    }`}
                  >
                    {m}
                  </th>
                ))}
                <th className="px-3 py-3 text-right text-[11px] font-bold uppercase tracking-wider bg-mint-900">I alt/år</th>
                <th className="px-3 py-3 text-right text-[11px] font-bold uppercase tracking-wider bg-mint-900">Gns./md</th>
                <th className="px-3 py-3 text-right text-[11px] font-bold uppercase tracking-wider bg-mint-900">Budgetteret</th>
              </tr>
            </thead>
            <tbody>
              {data.map(({ cat: c, postRows, catMonthly }) => {
                const catAnnualBudget = postRows.reduce((a, pr) => a + pr.post.budget * 12, 0);
                return (
                  <React.Fragment key={c.key}>
                    {renderRow({
                      name: c.name,
                      color: catColor[c.key],
                      onNameClick: () => onNavigate({ level: "category", cat: c.key }),
                      monthly: catMonthly,
                      annualBudget: catAnnualBudget,
                      bold: true,
                    })}
                    {postRows.map(({ post: p, items, itemMonthly, postMonthly }) => {
                      const cadence = cadenceFromMonthly(postMonthly);
                      const annualBudget = p.budget * 12;
                      return renderRow({
                        key: `${c.key}-${p.key}`,
                        name: p.name,
                        indent: true,
                        onNameClick: () => onNavigate({ level: "post", cat: c.key, post: p.key }),
                        monthly: postMonthly,
                        annualBudget,
                        onCellClick: (monthIndex) => {
                          const annualPaid = postMonthly.slice(0, CURRENT_MONTH + 1).reduce((a, m) => a + m.amount, 0);
                          const annualExpected = postMonthly.slice(CURRENT_MONTH + 1).reduce((a, m) => a + m.amount, 0);
                          const receipts: CellDetail["receipts"] = [];
                          items.forEach((it) => {
                            (it.seneste ?? []).forEach((r, ri) => {
                              const parts = r.date.split("/");
                              const mm = parts[1] ? parseInt(parts[1].split("-")[0], 10) - 1 : -1;
                              if (mm === monthIndex) receipts.push({ receipt: r, itemName: it.name, itemKey: it.key, receiptIndex: ri });
                            });
                          });
                          const itemBreakdown = items.map((it, idx) => ({
                            name: it.name,
                            key: it.key,
                            amount: itemMonthly[idx][monthIndex].amount,
                          })).filter((it) => it.amount > 0);
                          setCellDetail({
                            catName: c.name,
                            postName: p.name,
                            postKey: p.key,
                            catKey: c.key,
                            monthIndex,
                            amount: postMonthly[monthIndex].amount,
                            lastYear: postMonthly[monthIndex].lastYear,
                            monthlyBudget: p.budget,
                            cadenceLabel: cadence.label,
                            paymentsPerYear: cadence.count,
                            annualBudget,
                            annualPaid,
                            annualExpected,
                            receipts,
                            items: itemBreakdown,
                          });
                        },
                      });
                    })}
                  </React.Fragment>
                );
              })}
              {/* Total row */}
              {(() => {
                const totalAnnualBudget = data.reduce((a, d) => a + d.postRows.reduce((s, pr) => s + pr.post.budget * 12, 0), 0);
                const totalBudgetDelta = yearTotal - totalAnnualBudget;
                return (
                  <tr className="bg-mint-50/50 border-t-2 border-mint-950">
                    <th className="sticky left-0 z-10 bg-mint-50 text-left px-3 py-3 text-xs font-bold uppercase tracking-wider text-mint-950">
                      I alt
                    </th>
                    {totalMonthly.map((m, i) => (
                      <td
                        key={i}
                        className={`px-2 py-3 text-right font-numeric tabular text-xs font-bold ${
                          i === CURRENT_MONTH ? "bg-mint-100/50" : ""
                        }`}
                      >
                        {fmt(m.amount) || "·"}
                      </td>
                    ))}
                    <td className="px-3 py-3 text-right font-numeric tabular text-sm font-bold italic bg-mint-100/50">
                      {fmt(yearTotal)}
                    </td>
                    <td className="px-3 py-3 text-right font-numeric tabular text-xs font-bold bg-mint-100/50 text-mint-950/70">
                      {fmt(Math.round(yearTotal / 12))}
                    </td>
                    <td className="px-3 py-3 text-right font-numeric tabular text-xs font-bold bg-mint-100/50">
                      <div className="italic text-mint-950/70">{fmt(totalAnnualBudget)}</div>
                      {totalAnnualBudget > 0 && (
                        <div className={`text-[10px] font-bold mt-0.5 ${
                          totalBudgetDelta > 0 ? "text-rose-600" : totalBudgetDelta < 0 ? "text-mint-700" : "text-mint-950/40"
                        }`}>
                          {totalBudgetDelta > 0 ? "+" : ""}{fmt(totalBudgetDelta)}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })()}
            </tbody>
          </table>
        </div>
      </section>

      {compareLY && (
        <div className="px-1 text-xs font-bold text-mint-950/60">
          År-til-dato: {kr(yearTotal)} ·{" "}
          <span className={yearDelta > 0 ? "text-rose-600" : "text-mint-700"}>
            {yearDelta > 0 ? "+" : ""}{kr(yearDelta)} vs. sidste år
          </span>
        </div>
      )}

      <p className="text-xs text-mint-950/50 font-bold px-1 leading-relaxed">
        Kategori-rækker er markeret med fed. Klik på et navn for at dykke ned i posten — eller på et beløb for at se detaljer. Beløb i nuværende måned er fremhævet.
      </p>

      <Dialog open={!!cellDetail} onOpenChange={(o) => !o && setCellDetail(null)}>
        <DialogContent className="max-w-lg">
          {cellDetail && (() => {
            const d = cellDetail;
            const isPast = d.monthIndex <= CURRENT_MONTH;
            const isCurrent = d.monthIndex === CURRENT_MONTH;
            const status = isCurrent ? "Denne måned" : isPast ? "Betalt" : "Forventet";
            const lyDiff = d.amount - d.lastYear;
            const budDiff = d.amount - d.monthlyBudget;
            return (
              <>
                <DialogHeader>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-mint-950/50 font-bold">
                    {MONTH_LABELS[d.monthIndex]} 2026 · {d.catName}
                  </div>
                  <DialogTitle className="font-display text-2xl">{d.postName}</DialogTitle>
                  <DialogDescription className="flex items-center gap-2 flex-wrap text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cream-100 text-mint-950">
                      {d.cadenceLabel}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full ${
                      isPast ? "bg-mint-100 text-mint-900" : "bg-sun-100 text-sun-800"
                    }`}>
                      {status}
                    </span>
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {/* Big amount */}
                  <div className="rounded-2xl bg-cream-50 border border-cream-200 p-4">
                    <div className="text-[11px] uppercase tracking-wider text-mint-950/50 font-bold">
                      {isPast ? "Betalt" : "Forventet"} denne måned
                    </div>
                    <div className="font-numeric tabular text-3xl font-bold text-mint-950 mt-1">
                      {kr(d.amount)}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-mint-950/50 font-bold">vs. budget/md</div>
                        <div className="font-numeric tabular text-sm font-bold mt-0.5">
                          {kr(d.monthlyBudget)}
                        </div>
                        <div className={`text-[11px] font-bold mt-0.5 ${
                          budDiff > 0 ? "text-rose-600" : budDiff < 0 ? "text-mint-700" : "text-mint-950/40"
                        }`}>
                          {budDiff > 0 ? "▲ over med " : budDiff < 0 ? "▼ under med " : "På budget "}
                          {budDiff !== 0 && kr(Math.abs(budDiff))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-mint-950/50 font-bold">vs. sidste år</div>
                        <div className="font-numeric tabular text-sm font-bold mt-0.5">
                          {kr(d.lastYear)}
                        </div>
                        <div className={`text-[11px] font-bold mt-0.5 ${
                          lyDiff > 0 ? "text-rose-600" : lyDiff < 0 ? "text-mint-700" : "text-mint-950/40"
                        }`}>
                          {lyDiff > 0 ? "▲ steget med " : lyDiff < 0 ? "▼ faldet med " : "Uændret "}
                          {lyDiff !== 0 && kr(Math.abs(lyDiff))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Year split */}
                  <div className="rounded-2xl border border-cream-200 p-4">
                    <div className="text-[11px] uppercase tracking-wider text-mint-950/50 font-bold mb-3">
                      Året som helhed
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-mint-950/50 font-bold">Budgetteret</div>
                        <div className="font-numeric tabular text-sm font-bold mt-1">{kr(d.annualBudget)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-mint-950/50 font-bold">Betalt</div>
                        <div className="font-numeric tabular text-sm font-bold mt-1 text-mint-950">{kr(d.annualPaid)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-mint-950/50 font-bold">Forventet</div>
                        <div className="font-numeric tabular text-sm font-bold mt-1 text-mint-950/70">{kr(d.annualExpected)}</div>
                      </div>
                    </div>
                  </div>

                  {/* Item breakdown */}
                  {d.items.length > 1 && (
                    <div className="rounded-2xl border border-cream-200 divide-y divide-cream-200">
                      {d.items.map((it) => (
                        <div key={it.key} className="flex items-center justify-between px-4 py-2.5">
                          <span className="text-sm font-bold text-mint-950 truncate">{it.name}</span>
                          <span className="font-numeric tabular text-sm font-bold">{kr(it.amount)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Receipt snippet */}
                  {d.receipts.length > 0 && (
                    <div className="rounded-2xl border border-cream-200 overflow-hidden">
                      <div className="px-4 py-2 bg-cream-50 text-[11px] uppercase tracking-wider text-mint-950/60 font-bold">
                        Kvittering{d.receipts.length > 1 ? "er" : ""}
                      </div>
                      {d.receipts.slice(0, 2).map((r, idx) => {
                        return (

                          <button
                            key={idx}
                            onClick={() => {
                              onNavigate({ level: "receipt", cat: d.catKey, post: d.postKey, item: r.itemKey, receiptIndex: r.receiptIndex });
                              setCellDetail(null);
                            }}
                            className="w-full px-4 py-3 flex items-start gap-3 hover:bg-cream-50 transition-colors text-left border-t border-cream-200 first:border-t-0"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-3">
                                <span className="font-bold text-mint-950 truncate">{r.receipt.vendor}</span>
                                <span className="font-numeric tabular font-bold shrink-0">{kr(r.receipt.amount)}</span>
                              </div>
                              <div className="text-[11px] text-mint-950/50 font-bold mt-0.5">
                                {r.receipt.date} · {r.itemName}
                              </div>
                              <div className="text-[11px] text-mint-950/60 font-bold mt-1 truncate">
                                {r.receipt.lines.slice(0, 3).map((l) => l.label).join(" · ")}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-mint-950/40 mt-1 shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <DialogFooter className="gap-2 sm:gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setCellDetail(null)}
                    className="rounded-full font-bold"
                  >
                    Luk
                  </Button>
                  <Button
                    onClick={() => {
                      onNavigate({ level: "post", cat: d.catKey, post: d.postKey });
                      setCellDetail(null);
                    }}
                    className="rounded-full font-bold bg-mint-950 hover:bg-mint-800 text-cream-50 gap-2"
                  >
                    Åbn {d.postName} <ArrowRight className="h-4 w-4" />
                  </Button>
                </DialogFooter>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Expose the per-item schedule so the overview area chart can show the same
// expected budget loft (instead of a flat line).
export function totalMonthlyExpected(cats: Category[]): number[] {
  const out = Array.from({ length: 12 }, () => 0);
  cats.forEach((c) => c.posts.forEach((p) => {
    const items = p.items ?? [{ key: p.key, name: p.name, budget: p.budget } as Item];
    items.forEach((it) => {
      const sched = paymentSchedule(it.key, it.name, it.budget);
      sched.months.forEach((m) => { out[m % 12] += sched.perPayment; });
    });
  }));
  return out.map((n) => Math.round(n));
}

// =================================================================
// Uventede udgifter: items hvor faktisk forbrug afviger fra budget.
// =================================================================

type Unexpected = {
  catKey: string;
  postKey: string;
  itemKey: string;
  catName: string;
  postName: string;
  itemName: string;
  budget: number;
  spent: number;
  delta: number; // spent - budget
  pct: number;   // delta / max(budget, 1)
  kind: "over" | "under" | "unbudgeted";
};

function collectUnexpected(cats: Category[]): Unexpected[] {
  const out: Unexpected[] = [];
  const THRESHOLD = 0.15; // 15% deviation

  cats.forEach((c) => {
    c.posts.forEach((p) => {
      const items = p.items ?? [{ key: p.key, name: p.name, budget: p.budget, spent: p.spent, status: p.status, trend: p.trend } as Item];
      items.forEach((it) => {
        const delta = it.spent - it.budget;
        if (it.budget <= 0 && it.spent > 0) {
          out.push({
            catKey: c.key, postKey: p.key, itemKey: it.key,
            catName: c.name, postName: p.name, itemName: it.name,
            budget: it.budget, spent: it.spent, delta, pct: 1, kind: "unbudgeted",
          });
          return;
        }
        const pct = delta / Math.max(it.budget, 1);
        if (Math.abs(pct) < THRESHOLD) return;
        out.push({
          catKey: c.key, postKey: p.key, itemKey: it.key,
          catName: c.name, postName: p.name, itemName: it.name,
          budget: it.budget, spent: it.spent, delta, pct,
          kind: delta > 0 ? "over" : "under",
        });
      });
    });
  });

  return out.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

function UnexpectedPanel({
  categories: cats,
  onNavigate,
}: {
  categories: Category[];
  onNavigate: (v: View) => void;
}) {
  const items = useMemo(() => collectUnexpected(cats), [cats]);

  const overs = items.filter((i) => i.kind !== "under");
  const unders = items.filter((i) => i.kind === "under");
  const totalOver = overs.reduce((a, i) => a + Math.max(0, i.delta), 0);
  const totalUnder = unders.reduce((a, i) => a + Math.abs(i.delta), 0);

  if (!items.length) return null;

  return (
    <section className="bg-white rounded-3xl border border-cream-300 p-5 sm:p-6">
      <div className="flex items-end justify-between mb-4 px-1 gap-4 flex-wrap">
        <div>
          <h2 className="font-display text-xl font-bold">Uventede udgifter</h2>
          <p className="text-xs text-mint-950/50 font-bold mt-1">
            Poster hvor det faktiske forbrug afviger fra dit budget med mere end 15%.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-rose-700">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            +{kr(totalOver)} over
          </span>
          <span className="inline-flex items-center gap-1.5 text-mint-900">
            <span className="h-2 w-2 rounded-full bg-mint-500" />
            −{kr(totalUnder)} under
          </span>
        </div>
      </div>

      <div className="divide-y divide-cream-200 border border-cream-200 rounded-2xl overflow-hidden">
        {items.map((i) => {
          const isOver = i.kind !== "under";
          const isUnbudgeted = i.kind === "unbudgeted";
          const tone = isOver ? "text-rose-600" : "text-mint-900";
          const bgTone = isOver ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-mint-50 border-mint-200 text-mint-900";
          const label = isUnbudgeted ? "Ikke budgetteret" : isOver ? "Over budget" : "Under budget";
          const pctLabel = isUnbudgeted ? "+100%" : `${i.pct > 0 ? "+" : ""}${Math.round(i.pct * 100)}%`;
          return (
            <button
              key={`${i.catKey}/${i.postKey}/${i.itemKey}`}
              onClick={() => onNavigate({ level: "item", cat: i.catKey, post: i.postKey, item: i.itemKey })}
              className="w-full text-left px-4 sm:px-5 py-4 hover:bg-cream-50 transition-colors flex items-center gap-4 group"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-mint-950 truncate">{i.itemName}</span>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${bgTone}`}>
                    {label} · {pctLabel}
                  </span>
                </div>
                <div className="text-xs text-mint-950/50 font-bold mt-0.5 truncate">
                  {i.catName} · {i.postName}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-mint-950/40 font-bold font-numeric tabular">
                  {kr(i.budget)} budget
                </div>
                <div className={`font-numeric font-bold tabular text-sm ${tone}`}>
                  {i.delta > 0 ? "+" : ""}{kr(i.delta)}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-mint-950/30 group-hover:text-mint-950 transition-colors shrink-0" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

// =================================================================
// Servicefradrag / håndværkerfradrag suggestion.
// =================================================================

type DeductionMatch = {
  catKey: string;
  postKey: string;
  itemKey: string;
  itemName: string;
  catName: string;
  spent: number;
  kind: "service" | "haandvaerker";
};

// Keyword map → deduction type (mock heuristic).
const SERVICE_KEYWORDS = ["havehjælp", "have", "rengøring", "vinduespudser", "børnepasning", "babysitter"];
const HAANDVAERKER_KEYWORDS = ["maling", "vvs", "elektriker", "tag", "isolering", "vinduer", "varmepumpe"];

function findDeductions(cats: Category[]): DeductionMatch[] {
  const out: DeductionMatch[] = [];
  cats.forEach((c) => c.posts.forEach((p) => {
    const items = p.items ?? [];
    items.forEach((it) => {
      if (it.spent <= 0) return;
      const n = it.name.toLowerCase();
      if (SERVICE_KEYWORDS.some((k) => n.includes(k))) {
        out.push({ catKey: c.key, postKey: p.key, itemKey: it.key, itemName: it.name, catName: c.name, spent: it.spent, kind: "service" });
      } else if (HAANDVAERKER_KEYWORDS.some((k) => n.includes(k))) {
        out.push({ catKey: c.key, postKey: p.key, itemKey: it.key, itemName: it.name, catName: c.name, spent: it.spent, kind: "haandvaerker" });
      }
    });
  }));
  return out;
}

function ServiceDeductionSuggestion({
  categories: cats,
  onNavigate,
}: {
  categories: Category[];
  onNavigate: (v: View) => void;
}) {
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => findDeductions(cats), [cats]);
  if (matches.length === 0) return null;

  // Pick the largest match to feature in the headline.
  const primary = [...matches].sort((a, b) => b.spent - a.spent)[0];
  const totalSpent = matches.reduce((a, m) => a + m.spent, 0);

  // Servicefradrag: op til 11.900 kr/person (2026, mock-tal). Refusion ~25%.
  const SERVICE_CAP = 11900;
  const HAANDV_CAP = 27800;
  const REFUND_PCT = 0.25;
  const estRefund = matches.reduce((a, m) => {
    const cap = m.kind === "service" ? SERVICE_CAP : HAANDV_CAP;
    return a + Math.min(m.spent, cap) * REFUND_PCT;
  }, 0);

  const kindLabel = primary.kind === "service" ? "servicefradrag" : "håndværkerfradrag";

  return (
    <>
      <MyntrSuggestion>
        <div className="p-5 sm:p-6 pt-7 flex items-start gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="font-display text-lg font-bold text-mint-950">
              Du kan få {kindLabel} for {primary.itemName.toLowerCase()}
            </div>
            <p className="text-sm text-mint-950/70 font-bold mt-1 leading-relaxed">
              Du har brugt <span className="font-numeric tabular">{kr(totalSpent)}</span> i år på
              {matches.length > 1 ? ` ${matches.length} poster` : " en post"} der giver fradrag.
              Vi anslår at du kan få ca. <span className="font-numeric tabular text-mint-950">{kr(Math.round(estRefund))}</span> retur via skat.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {matches.slice(0, 4).map((m) => (
                <button
                  key={`${m.catKey}/${m.postKey}/${m.itemKey}`}
                  onClick={() => onNavigate({ level: "item", cat: m.catKey, post: m.postKey, item: m.itemKey })}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 text-[11px] font-bold text-mint-950 transition-colors"
                >
                  {m.itemName} · {kr(m.spent)}
                  <ArrowRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-950 text-cream-50 text-sm font-bold hover:bg-mint-900 transition-colors"
            >
              Se hvordan <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </MyntrSuggestion>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Sådan får du {kindLabel}</DialogTitle>
            <DialogDescription>
              Hvis du har betalt for service eller håndværk i hjemmet, kan du trække en del fra i skat.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-sm text-mint-950">
            <div className="bg-cream-50 rounded-2xl p-4 border border-cream-200">
              <div className="text-[11px] uppercase tracking-[0.16em] text-mint-950/50 font-bold">Anslået refusion</div>
              <div className="mt-1 font-numeric font-bold tabular text-2xl text-mint-950">
                ≈ {kr(Math.round(estRefund))}
              </div>
              <div className="text-xs text-mint-950/50 font-bold mt-1">
                ud af {kr(totalSpent)} i år · ca. 25% retur
              </div>
            </div>

            <ol className="space-y-3 list-none">
              {[
                { n: 1, t: "Gem dine kvitteringer", d: "Du finder dine relevante betalinger nedenfor — vi har allerede markeret dem." },
                { n: 2, t: "Tjek at arbejdet kvalificerer", d: `${primary.kind === "service" ? "Servicefradrag dækker rengøring, havehjælp, børnepasning m.m." : "Håndværkerfradrag dækker grøn renovering: isolering, varmepumpe, vinduer m.m."}` },
                { n: 3, t: "Indberet til SKAT", d: "Log ind på skat.dk og tilføj fradraget under \"Servicefradrag\" på din forskudsopgørelse eller årsopgørelse." },
              ].map((s) => (
                <li key={s.n} className="flex items-start gap-3">
                  <span className="h-7 w-7 rounded-full bg-mint-950 text-cream-50 flex items-center justify-center font-bold text-xs font-numeric tabular shrink-0">
                    {s.n}
                  </span>
                  <div>
                    <div className="font-bold">{s.t}</div>
                    <div className="text-xs text-mint-950/70 font-bold mt-0.5 leading-relaxed">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="text-xs text-mint-950/50 font-bold leading-relaxed border-t border-cream-200 pt-3">
              Beløb er vejledende. Loft i 2026: {kr(SERVICE_CAP)}/person for servicefradrag, {kr(HAANDV_CAP)}/person for håndværkerfradrag.
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)} className="rounded-full font-bold">
              Luk
            </Button>
            <Button
              onClick={() => {
                setOpen(false);
                toast.success("Påmindelse oprettet", { description: "Vi minder dig om at indberette næste gang du åbner Myntr." });
              }}
              className="bg-mint-950 hover:bg-mint-900 text-cream-50 rounded-full font-bold gap-2"
            >
              <Check className="h-4 w-4" /> Mind mig om det
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
