import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  ArrowDownRight, ArrowUpRight, Bell, Search, Plus,
  Wallet, PiggyBank, TrendingUp, CreditCard, Coffee, ShoppingBag, Home, Car, Utensils, Sparkles,
  TrendingDown, Pizza, Milk, Beer, Cookie, Croissant, Apple, Flame,
  BellRing, Check, X, Target,
} from "@/components/icon";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import myntrLogo from "@/assets/myntr-wordmark-white.svg";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { categories as budgetCategories } from "@/routes/budget";


export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Myntr" },
      { name: "description", content: "Dit forbrug, dine vaner, dine tendenser. Følg dine penge i realtid." },
    ],
  }),
  component: Dashboard,
});

// ---------- mock data ----------
export const kr = (n: number) => `${n.toLocaleString("da-DK")} kr`;

const balanceData = Array.from({ length: 30 }, (_, i) => ({
  d: i + 1,
  v: 18000 + Math.round(Math.sin(i / 3) * 800 + i * 140 + Math.random() * 300),
}));

const spendData = [
  { m: "Jan", ind: 32000, ud: 24100 },
  { m: "Feb", ind: 33400, ud: 26600 },
  { m: "Mar", ind: 32100, ud: 22800 },
  { m: "Apr", ind: 34800, ud: 25300 },
  { m: "Maj", ind: 35200, ud: 27700 },
  { m: "Jun", ind: 34000, ud: 24200 },
  { m: "Jul", ind: 35600, ud: 28100 },
];

const categoryData = [
  { name: "Dagligvarer", value: 4820, color: "#10b981" },
  { name: "Bolig", value: 9400, color: "#8b5cf6" },
  { name: "Take-away", value: 1320, color: "#fbbf24" },
  { name: "Transport", value: 980, color: "#3b82f6" },
  { name: "Fritid", value: 1640, color: "#fb7185" },
];

// Sub-poster per kategori — drill-down detaljer
const categoryDetails: Record<string, { name: string; value: number; emoji: string; count: number }[]> = {
  "Dagligvarer": [
    { name: "Kaffe", emoji: "☕", value: 612, count: 18 },
    { name: "Frugt & grønt", emoji: "🥦", value: 940, count: 22 },
    { name: "Mejeri", emoji: "🥛", value: 720, count: 14 },
    { name: "Kød & fisk", emoji: "🥩", value: 1180, count: 9 },
    { name: "Brød & bageri", emoji: "🥐", value: 480, count: 16 },
    { name: "Snacks & slik", emoji: "🍫", value: 388, count: 11 },
    { name: "Andet", emoji: "🛒", value: 500, count: 7 },
  ],
  "Bolig": [
    { name: "Husleje", emoji: "🏠", value: 8400, count: 1 },
    { name: "El & varme", emoji: "💡", value: 620, count: 2 },
    { name: "Internet", emoji: "📶", value: 249, count: 1 },
    { name: "Forsikring", emoji: "🛡️", value: 131, count: 1 },
  ],
  "Take-away": [
    { name: "Wolt", emoji: "🛵", value: 720, count: 4 },
    { name: "Pizza", emoji: "🍕", value: 380, count: 2 },
    { name: "Sushi", emoji: "🍣", value: 220, count: 1 },
  ],
  "Transport": [
    { name: "Rejsekort (DOT)", emoji: "🚇", value: 540, count: 2 },
    { name: "Donkey Republic", emoji: "🚲", value: 180, count: 6 },
    { name: "Voi", emoji: "🛴", value: 140, count: 8 },
    { name: "Taxi", emoji: "🚖", value: 120, count: 1 },
  ],
  "Fritid": [
    { name: "Bio & koncerter", emoji: "🎬", value: 580, count: 2 },
    { name: "Bøger", emoji: "📚", value: 320, count: 3 },
    { name: "Gym", emoji: "🏋️", value: 399, count: 1 },
    { name: "Streaming", emoji: "📺", value: 341, count: 4 },
  ],
};

const transactions = [
  { e: Coffee,     n: "Joe & The Juice", c: "Kaffe", a: -52, t: "I dag" },
  { e: ShoppingBag,n: "Netto", c: "Dagligvarer", a: -218, t: "I dag" },
  { e: TrendingUp, n: "Udbytte · Novo Nordisk", c: "Investering", a: 412, t: "I går" },
  { e: Milk,       n: "Føtex · Skyr Vanilje", c: "Dagligvarer", a: -38, t: "I går" },
  { e: Pizza,      n: "Wolt · Mother", c: "Take-away", a: -189, t: "I går" },
  { e: Home,       n: "Husleje · September", c: "Bolig", a: -8900, t: "1. sep" },
  { e: Car,        n: "DOT Rejsekort", c: "Transport", a: -340, t: "31. aug" },
  { e: CreditCard, n: "Spotify Family", c: "Abonnement", a: -99, t: "30. aug" },
];

// trending products — "Spotify Wrapped" style
type Trend = {
  name: string;
  icon: any;
  unit: string;          // "kr/md" or "kopper/uge"
  now: number;
  prev: number;
  series: number[];      // 12 months
  tone: "up" | "down";   // visual direction (down = improvement)
  insight: string;
  summary: string;       // narrative story for popover
  emoji: string;
  color: string;         // line color for combined chart
};

const MONTHS = ["Okt","Nov","Dec","Jan","Feb","Mar","Apr","Maj","Jun","Jul","Aug","Sep"];

const trends: Trend[] = [
  {
    name: "Kaffe", icon: Coffee, emoji: "☕", unit: "kr/md", now: 612, prev: 540,
    series: [380, 365, 445, 410, 525, 470, 560, 510, 595, 555, 640, 612],
    tone: "up", insight: "Du har drukket 47 kopper kaffe ude i sidste måned. +13% mod sidste år.",
    summary: "Dit kaffeforbrug er steget stødt sammen med indkøb af babyudstyr de sidste 3 måneder. Mange morgener på vej hjem fra apoteket — typisk Joe & The Juice eller Espresso House.",
    color: "#b45309",
  },
  {
    name: "Pizza", icon: Pizza, emoji: "🍕", unit: "kr/md", now: 189, prev: 540,
    series: [620, 555, 510, 495, 420, 460, 340, 380, 280, 305, 210, 189],
    tone: "down", insight: "Pizza-forbruget er dalet 65% siden januar. Det er en hel måneds husleje sparet.",
    summary: "Du bestiller pizza markant sjældnere i weekenden — kun 2 gange i september mod 9 i januar. Det matcher dit nye løbe-mønster om søndagen.",
    color: "#fb7185",
  },
  {
    name: "Skyr", icon: Milk, emoji: "🥛", unit: "bægre/md", now: 28, prev: 8,
    series: [6, 9, 8, 13, 11, 17, 15, 22, 19, 26, 24, 28],
    tone: "up", insight: "Du har spist skyr 28 gange i september. Sundheds-skiftet er reelt.",
    summary: "Skyr-forbruget er 3,5-doblet på et halvt år. Du køber næsten altid vanilje hos Føtex om morgenen — typisk samme tur som rugbrødet.",
    color: "#3b82f6",
  },
  {
    name: "Take-away", icon: Utensils, emoji: "🥡", unit: "kr/md", now: 1320, prev: 1980,
    series: [1980, 1880, 1740, 1690, 1580, 1620, 1480, 1510, 1410, 1430, 1350, 1320],
    tone: "down", insight: "Take-away er nede med 33%. Mest fra færre Wolt-bestillinger om søndagen.",
    summary: "Wolt-bestillinger om søndagen er halveret siden marts. Du madplanlægger i højere grad — fredage er stadig favorit-aftenen for Mother.",
    color: "#8b5cf6",
  },
  {
    name: "Bagerturen", icon: Croissant, emoji: "🥐", unit: "kr/md", now: 410, prev: 260,
    series: [240, 275, 280, 315, 320, 355, 360, 380, 385, 400, 405, 410],
    tone: "up", insight: "Lagkagehuset om søndagen er blevet en vane — det koster 410 kr/md nu.",
    summary: "Søndagsbageren hos Lagkagehuset er blevet en fast rutine siden april. Gennemsnitligt 95 kr pr. besøg — typisk croissant og kanelsnegl.",
    color: "#fbbf24",
  },
  {
    name: "Streaming", icon: CreditCard, emoji: "📺", unit: "kr/md", now: 318, prev: 318,
    series: [318, 318, 318, 318, 318, 318, 318, 318, 318, 318, 318, 318],
    tone: "up", insight: "5 aktive abonnementer. Du har ikke åbnet Disney+ i 4 måneder.",
    summary: "Du betaler for 5 streamingtjenester men brugte kun 2 sidste måned. Disney+ og Viaplay er ikke åbnet i hhv. 4 og 2 måneder.",
    color: "#10b981",
  },
];


// ---------- shell ----------
function Dashboard() {
  const [followed, setFollowed] = useState<string[]>(["Kaffe","Pizza","Skyr","Take-away"]);
  const [notify, setNotify] = useState<string[]>(["Kaffe"]);
  const toggle = (name: string) =>
    setFollowed(f => (f.includes(name) ? f.filter(x => x !== name) : [...f, name]));
  const toggleNotify = (name: string) =>
    setNotify(n => (n.includes(name) ? n.filter(x => x !== name) : [...n, name]));

  return (
    <div className="min-h-screen bg-cream-100 flex">
      <AppSidebar />
      <main className="flex-1 min-w-0 pb-20 md:pb-0">
        <Topbar />
        <div className="px-4 sm:px-8 py-6 space-y-6">
          <Greeting />
          <BudgetCategoriesGrid />
          <WrappedTeaser />
          <TrendsOverview followed={followed} onToggle={toggle} notify={notify} onToggleNotify={toggleNotify} />
          <Goals followed={followed} />
          <SavingsPotential />
          <StatCards />
          <div className="grid lg:grid-cols-3 gap-6">
            <BalanceChart />
            <CategoryBreakdown />
          </div>
          <DeepDive />
          <TopMerchants />
          <Subscriptions />
          <CashflowChart />
          <Transactions />
        </div>
      </main>
      <AppBottomNav />
    </div>
  );
}


function BudgetCategoriesGrid() {
  const items = budgetCategories.slice(0, 8);
  const totalBudget = items.reduce((a, c) => a + c.budget, 0);
  const totalSpent = items.reduce((a, c) => a + c.spent, 0);
  const overallPct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  return (
    <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-end justify-between gap-3 mb-5">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
            Marts 2026 · Budget
          </div>
          <h2 className="font-display text-2xl font-bold mt-1 tracking-tight">
            Kategorier
          </h2>
        </div>
        <Link
          to="/budget"
          className="text-xs font-bold uppercase tracking-[0.16em] text-mint-700 hover:text-mint-950 shrink-0"
        >
          Se budget →
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {items.map((c) => {
          const pct = c.budget > 0 ? Math.min(999, Math.round((c.spent / c.budget) * 100)) : 0;
          const arcPct = Math.min(100, pct);
          const over = c.status === "over" || c.spent > c.budget;
          const warn = c.status === "warn";
          const ring = over ? "stroke-rose-500" : warn ? "stroke-sun-400" : "stroke-mint-500";
          const text = over ? "text-rose-600" : warn ? "text-sun-600" : "text-mint-700";
          const remaining = c.budget - c.spent;
          const Icon = c.icon;
          const C = 2 * Math.PI * 28;
          return (
            <Link
              key={c.key}
              to="/budget"
              className="group flex flex-col items-center text-center rounded-2xl border border-cream-200 bg-cream-50/40 hover:bg-cream-50 px-3 py-4 transition-colors"
            >
              <div className="relative h-20 w-20">
                <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
                  <circle cx="36" cy="36" r="28" className="stroke-cream-200 fill-none" strokeWidth="6" />
                  <circle
                    cx="36"
                    cy="36"
                    r="28"
                    className={`${ring} fill-none transition-all`}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={C}
                    strokeDashoffset={C - (C * arcPct) / 100}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Icon className="h-4 w-4 text-mint-950/70" />
                  <div className={`text-[11px] font-bold font-numeric tabular leading-none mt-0.5 ${text}`}>
                    {pct}%
                  </div>
                </div>
              </div>
              <div className="mt-3 text-sm font-bold text-mint-950 truncate w-full">{c.name}</div>
              <div className="text-[11px] font-bold font-numeric tabular text-mint-950/55 mt-0.5">
                {kr(c.spent)} / {kr(c.budget)}
              </div>
              <div className={`text-[11px] font-bold font-numeric tabular mt-0.5 ${over ? "text-rose-600" : "text-mint-700"}`}>
                {over ? `${kr(-remaining)} over` : `${kr(remaining)} tilbage`}
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-5 pt-4 border-t border-cream-200 flex items-baseline justify-between gap-3">
        <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
          I alt brugt
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-display font-bold font-numeric tabular text-lg text-mint-950">
            {kr(totalSpent)}
          </span>
          <span className="text-[11px] font-bold text-mint-950/55 font-numeric tabular">
            af {kr(totalBudget)} · {overallPct}%
          </span>
        </div>
      </div>
    </section>
  );
}

function Sidebar() {
  const items = [
    { l: "Oversigt", a: true, to: "/dashboard" as const },
    { l: "Året i tal", to: "/wrapped" as const, badge: "Nyt" },
    { l: "Konti" }, { l: "Forbrug" }, { l: "Tendenser" },
    { l: "Mål" }, { l: "Regninger" }, { l: "Invester" }, { l: "Indstillinger" },
  ];
  return (
    <aside className="hidden md:flex flex-col w-60 bg-sidebar text-sidebar-foreground p-5 sticky top-0 h-screen">
      <Link to="/" className="flex items-center text-mint-100">
        <img src={myntrLogo} alt="Myntr" className="h-7 w-auto" />
      </Link>
      <nav className="mt-8 space-y-1 text-sm">
        {items.map(i => {
          const cls = `flex items-center justify-between rounded-xl px-3 py-2 font-medium ${i.a ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60"}`;
          const inner = (
            <>
              <span>{i.l}</span>
              {i.badge && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-sun-300 text-mint-950 rounded-full px-1.5 py-0.5">
                  {i.badge}
                </span>
              )}
            </>
          );
          return i.to ? (
            <Link key={i.l} to={i.to} className={cls}>{inner}</Link>
          ) : (
            <a key={i.l} href="#" className={cls}>{inner}</a>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl bg-sidebar-accent p-4">
        <Sparkles className="h-5 w-5 text-sun-300" />
        <div className="mt-2 font-display font-bold text-sm">Prøv Myntr Plus</div>
        <p className="text-xs text-mint-200/80 mt-1">Lås prognoser og auto-opsparing op.</p>
        <button className="mt-3 w-full rounded-full bg-sun-300 text-mint-950 text-xs font-bold py-2">Opgrader</button>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <div className="hidden md:block sticky top-0 z-30 bg-cream-100/80 backdrop-blur border-b border-border">
      <div className="flex items-center gap-3 px-4 sm:px-8 h-16">
        <div className="md:hidden flex items-center gap-2 text-mint-100">
          <img src={myntrLogo} alt="Myntr" className="h-8 w-auto object-contain text-mint-100" />
        </div>
        <div className="flex-1 max-w-md relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Søg transaktioner, butikker..."
            className="w-full bg-card border border-border rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button className="hidden sm:inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-4 py-2 text-sm font-semibold">
          <Plus className="h-4 w-4" /> Tilføj penge
        </button>
        <button className="h-10 w-10 grid place-items-center rounded-full bg-card border border-border">
          <Bell className="h-4 w-4" />
        </button>
        <div className="h-10 w-10 rounded-full bg-iris-300 grid place-items-center font-display font-bold">A</div>
      </div>
    </div>
  );
}

function Greeting() {
  return (
    <div className="flex items-end justify-between flex-wrap gap-4">
      <div>
        <div className="text-sm text-muted-foreground">Godmorgen, Anna 👋</div>
        <h1 className="font-display font-black text-3xl md:text-4xl tracking-tight">Her er dine penge i dag.</h1>
      </div>
      <div className="flex items-center gap-2 text-xs">
        {["7D","1M","3M","1Å","Alt"].map((t,i) => (
          <button key={t} className={`px-3 py-1.5 rounded-full font-semibold ${i===1 ? "bg-mint-950 text-mint-100" : "bg-card border border-border"}`}>{t}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- WRAPPED HERO: top-of-page overview ----------
function WrappedTeaser() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="relative">
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 z-10 rounded-full bg-iris-800/60 border border-iris-600 text-iris-200 hover:text-cream-50 hover:bg-iris-700 p-1.5 transition-colors"
        aria-label="Luk"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <Link
        to="/wrapped"
        className="group block rounded-3xl bg-iris-900 text-cream-50 p-5 md:p-7 overflow-hidden relative hover:bg-iris-800 transition-colors"
      >
        <div className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-iris-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-6 h-52 w-52 rounded-full bg-sun-300/15 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-center gap-5">
          <div className="h-14 w-14 rounded-2xl bg-iris-300 text-iris-950 grid place-items-center text-2xl flex-shrink-0">
            ✨
          </div>
          <div className="flex-1 min-w-[220px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-iris-800/60 border border-iris-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-iris-200">
              <Sparkles className="h-3 w-3 text-sun-300" /> Året i tal · uge 22
            </div>
            <h2 className="mt-2 font-display font-black text-2xl md:text-3xl tracking-[-0.02em] leading-tight">
              Du har sparet <span className="text-sun-300">31.200 kr</span> i år.
            </h2>
            <p className="text-cream-50 text-sm mt-1">
              Se hele din Myntr Wrapped — funfacts, missede mål og hvad du faktisk fik for pengene.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sun-300 text-mint-950 px-5 py-2.5 text-sm font-bold group-hover:gap-3 transition-all">
            Start showet <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </div>
  );
}




function Pill({ children, tone = "down" }: { children: React.ReactNode; tone?: "up" | "down" }) {
  const cls = tone === "down"
    ? "bg-mint-500/15 text-mint-300 border-mint-500/30"
    : "bg-sun-300/15 text-sun-300 border-sun-300/30";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${cls}`}>
      {children}
    </span>
  );
}

function BigStat({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: "mint" | "iris" | "rose" | "sun" }) {
  const map: Record<string, string> = {
    mint: "bg-mint-900/40 border-mint-700/40",
    iris: "bg-iris-700/30 border-iris-500/40",
    rose: "bg-rose-500/15 border-rose-500/30",
    sun:  "bg-sun-300/15 border-sun-300/30",
  };
  return (
    <div className={`rounded-2xl border p-4 ${map[tone]}`}>
      <div className="text-[10px] uppercase tracking-widest text-mint-200/70 font-bold">{label}</div>
      <div className="font-sans font-bold text-xl md:text-2xl tabular-nums mt-1 text-mint-50">{value}</div>
      <div className="text-xs text-mint-200/70 mt-0.5 tabular-nums">{sub}</div>
    </div>
  );
}

// ---------- STAT CARDS ----------
function Stat({ icon: Icon, label, value, change, positive, accent }: any) {
  return (
    <div className="rounded-3xl bg-card border border-border p-5">
      <div className="flex items-center justify-between">
        <div className={`h-10 w-10 rounded-2xl grid place-items-center ${accent}`}><Icon className="h-5 w-5" /></div>
        <span className={`inline-flex items-center gap-0.5 text-xs font-bold rounded-full px-2 py-1 tabular-nums ${positive ? "bg-mint-100 text-mint-700" : "bg-rose-100 text-rose-600"}`}>
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />} {change}
        </span>
      </div>
      <div className="mt-4 text-sm text-muted-foreground">{label}</div>
      <div className="font-sans font-bold text-3xl tabular-nums mt-1">{value}</div>
    </div>
  );
}

function StatCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Stat icon={Wallet} label="Samlet saldo" value="84.318 kr" change="8,4%" positive accent="bg-mint-100 text-mint-700" />
      <Stat icon={TrendingUp} label="Indtægt denne måned" value="35.600 kr" change="12%" positive accent="bg-iris-100 text-iris-700" />
      <Stat icon={CreditCard} label="Forbrug denne måned" value="22.184 kr" change="3,1%" positive={false} accent="bg-rose-100 text-rose-600" />
      <Stat icon={PiggyBank} label="Opsparingsrate" value="42%" change="5%" positive accent="bg-sun-100 text-sun-700" />
    </div>
  );
}

// ---------- TRENDS OVERVIEW (combined monthly chart) ----------
function TrendsOverview({
  followed,
  onToggle,
  notify,
  onToggleNotify,
}: {
  followed: string[];
  onToggle: (n: string) => void;
  notify: string[];
  onToggleNotify: (n: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const followedTrends = trends.filter(t => followed.includes(t.name));
  const unfollowedTrends = trends.filter(t => !followed.includes(t.name));

  // Build one row per month, with one normalized key per followed trend (index = 100 at start).
  const data = MONTHS.map((m, i) => {
    const row: Record<string, number | string> = { m };
    followedTrends.forEach(t => {
      const base = t.series[0] || 1;
      row[t.name] = Math.round((t.series[i] / base) * 100);
    });
    return row;
  });

  return (
    <section className="rounded-3xl bg-card border border-border p-5 md:p-7">
      <div className="flex items-end justify-between mb-5 flex-wrap gap-2">
        <div>
          <div className="text-xs uppercase tracking-widest font-bold text-mint-700">Følg dit forbrug</div>
          <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">​Dit forbrug</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Hover på en linje eller klik et kort for historien bag, og vælg om du vil følge eller få besked.
          </p>
        </div>
      </div>

      {/* Combined chart — full width on top */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd1" vertical={false} />
            <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" />
            <YAxis
              tickLine={false}
              axisLine={false}
              fontSize={11}
              stroke="#9a8f7f"
              tickFormatter={(v) => `${v}`}
              width={40}
            />
            <Tooltip
              cursor={{ stroke: "#9a8f7f", strokeDasharray: "3 3", strokeOpacity: 0.4 }}
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                // Only the hovered series — fall back to first if nothing hovered
                const focusName = hovered ?? (payload[0]?.dataKey as string);
                const p = payload.find((x: any) => x.dataKey === focusName);
                if (!p) return null;
                const t = trends.find(x => x.name === focusName);
                if (!t) return null;
                const monthIdx = MONTHS.indexOf(String(label));
                const raw = monthIdx >= 0 ? t.series[monthIdx] : null;
                return (
                  <div className="rounded-xl border border-border bg-card shadow-md p-3 text-xs max-w-[240px]" style={{ fontFamily: "Hyperlegible Sans" }}>
                    <div className="flex items-center gap-2">
                      <span className="text-base leading-none">{t.emoji}</span>
                      <span className="font-bold">{t.name}</span>
                      <span className="ml-auto text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
                    </div>
                    {raw !== null && (
                      <div className="mt-1 font-sans font-bold text-base tabular-nums" style={{ color: t.color }}>
                        {raw.toLocaleString("da-DK")} <span className="text-[10px] text-muted-foreground font-normal">{t.unit}</span>
                      </div>
                    )}
                    <div className="text-[10px] text-muted-foreground tabular-nums mt-0.5">
                      Indeks: {p.value}
                    </div>
                    <p className="mt-2 text-[11px] text-foreground/80 leading-snug line-clamp-3">{t.summary}</p>
                    <div className="mt-2 text-[10px] uppercase tracking-wider font-bold text-mint-700">
                      Klik linjen for detaljer →
                    </div>
                  </div>
                );
              }}
            />
            {followedTrends.map((t) => {
              const isHover = hovered === t.name;
              const dimmed = hovered && !isHover;
              const EmojiDot = (props: any) => {
                const { cx, cy, index } = props;
                if (cx == null || cy == null) return null;
                const isLast = index === MONTHS.length - 1;
                return (
                  <g>
                    <circle cx={cx} cy={cy} r={isLast ? 4 : 2.5} fill={t.color} stroke="#fff" strokeWidth={1.5} opacity={dimmed ? 0.15 : 1} />
                    {isLast && (
                      <text
                        x={cx + 10}
                        y={cy + 4}
                        textAnchor="start"
                        fontSize={12}
                        opacity={dimmed ? 0.15 : 1}
                      >
                        {t.emoji}
                      </text>
                    )}
                  </g>
                );
              };
              return (
                <Line
                  key={t.name}
                  type="monotone"
                  dataKey={t.name}
                  stroke={t.color}
                  strokeWidth={isHover ? 3.5 : 2.25}
                  strokeOpacity={dimmed ? 0.15 : 1}
                  dot={<EmojiDot />}
                  activeDot={{
                    r: 6,
                    stroke: t.color,
                    strokeWidth: 2,
                    fill: "#fff",
                    style: { cursor: "pointer" },
                    onMouseEnter: () => setHovered(t.name),
                    onClick: () => {
                      setHovered(t.name);
                      setOpen(t.name);
                    },
                  }}
                  isAnimationActive={false}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(t.name)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => {
                    setHovered(t.name);
                    setOpen(t.name);
                  }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trend cards — one per category */}
      {(() => {
        const renderCard = (t: Trend) => {
          const delta = t.prev === 0 ? 0 : Math.round(((t.now - t.prev) / t.prev) * 100);
          const isImprovement = t.tone === "down";
          const badgeCls = isImprovement ? "bg-mint-100 text-mint-700" : "bg-sun-100 text-sun-700";
          const arrow =
            delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />;
          const isFollowed = followed.includes(t.name);
          const isNotify = notify.includes(t.name);
          const isOpen = open === t.name;
          const sparkData = t.series.map((v, i) => ({ i, v }));
          return (
            <Popover key={t.name} open={isOpen} onOpenChange={(o) => setOpen(o ? t.name : null)}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  onMouseEnter={() => setHovered(t.name)}
                  onMouseLeave={() => setHovered(null)}
                  className={`group text-left rounded-2xl border bg-cream-50 p-4 transition-all hover:border-foreground/20 hover:-translate-y-0.5 w-full ${
                    isOpen ? "border-foreground/30 shadow-sm" : "border-border"
                  }`}
                  aria-label={`Detaljer for ${t.name}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-9 w-9 rounded-xl grid place-items-center flex-shrink-0 text-lg leading-none"
                      style={{ backgroundColor: `${t.color}22` }}
                      aria-hidden
                    >
                      {t.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-bold text-sm leading-tight truncate">
                        {t.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mt-0.5">
                        {t.unit}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-0.5 text-[10px] font-bold rounded-full px-1.5 py-0.5 tabular-nums ${badgeCls}`}
                    >
                      {arrow}
                      {Math.abs(delta)}%
                    </span>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div className="font-sans font-bold text-2xl tabular-nums leading-none">
                      {t.now.toLocaleString("da-DK")}
                    </div>
                    <div className="h-10 flex-1 max-w-[140px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={sparkData}>
                          <Line
                            type="monotone"
                            dataKey="v"
                            stroke={t.color}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggle(t.name);
                      }}
                      className={`inline-flex items-center gap-1 text-[10px] font-bold rounded-full px-2.5 py-1 transition-colors ${
                        isFollowed
                          ? "bg-mint-100 text-mint-700"
                          : "bg-mint-950 text-mint-100 hover:bg-mint-900"
                      }`}
                    >
                      {isFollowed ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      {isFollowed ? "Følger" : "Følg"}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleNotify(t.name);
                      }}
                      aria-label={isNotify ? "Slå notifikation fra" : "Få besked ved stigninger"}
                      className={`inline-flex items-center justify-center h-7 w-7 rounded-full transition-colors ${
                        isNotify
                          ? "bg-mint-500 text-mint-950"
                          : "bg-cream-200 text-mint-950 hover:bg-cream-300"
                      }`}
                    >
                      {isNotify ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="center"
                side="top"
                sideOffset={8}
                className="w-80 p-0 overflow-hidden rounded-2xl border-border"
              >
                <TrendPopover
                  t={t}
                  isFollowed={isFollowed}
                  isNotify={isNotify}
                  onToggleFollow={() => onToggle(t.name)}
                  onToggleNotify={() => onToggleNotify(t.name)}
                />
              </PopoverContent>
            </Popover>
          );
        };

        return (
          <>
            {followedTrends.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {followedTrends.map((t) => (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-cream-50 pl-2.5 pr-1 py-1 text-xs font-semibold"
                    style={{ boxShadow: `inset 0 0 0 1px ${t.color}33` }}
                  >
                    <span
                      className="h-5 w-5 rounded-full grid place-items-center text-[11px] leading-none"
                      style={{ backgroundColor: `${t.color}22` }}
                      aria-hidden
                    >
                      {t.emoji}
                    </span>
                    <span>{t.name}</span>
                    <button
                      type="button"
                      onClick={() => onToggle(t.name)}
                      aria-label={`Fjern ${t.name}`}
                      className="h-5 w-5 rounded-full grid place-items-center text-muted-foreground hover:bg-cream-200 hover:text-foreground transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {unfollowedTrends.length > 0 && (
              <div className="mt-8">
                <div className="flex items-end justify-between mb-3 gap-2">
                  <div>
                    <div className="text-xs uppercase tracking-widest font-bold text-mint-700">Opdag</div>
                    <h4 className="font-display font-black text-xl tracking-tight">Tendenser</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Vaner du ikke følger endnu. Swipe og tilføj dem du vil holde øje med.
                    </p>
                  </div>
                </div>
                <div
                  className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
                  style={{ scrollbarWidth: "none" }}
                >
                  {unfollowedTrends.map((t) => (
                    <div key={t.name} className="snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[32%]">
                      {renderCard(t)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        );
      })()}
    </section>
  );
}

function TrendPopover({
  t,
  isFollowed,
  isNotify,
  onToggleFollow,
  onToggleNotify,
}: {
  t: Trend;
  isFollowed: boolean;
  isNotify: boolean;
  onToggleFollow: () => void;
  onToggleNotify: () => void;
}) {
  const Icon = t.icon;
  const delta = t.prev === 0 ? 0 : Math.round(((t.now - t.prev) / t.prev) * 100);
  const isImprovement = t.tone === "down";
  const data = t.series.map((v, i) => ({ m: MONTHS[i], v }));
  const yearTotal = t.unit.startsWith("kr") ? t.series.reduce((a, b) => a + b, 0) : null;
  const min = Math.min(...t.series);
  const max = Math.max(...t.series);

  return (
    <div>
      {/* Header band in category color */}
      <div className="p-4" style={{ background: `${t.color}14` }}>
        <div className="flex items-center gap-2.5">
          <span
            className="h-9 w-9 rounded-xl grid place-items-center text-lg"
            style={{ backgroundColor: `${t.color}26`, color: t.color }}
            aria-hidden
          >
            <Icon className="h-5 w-5" />
          </span>
          <div className="flex-1 min-w-0">
            <div className="font-display font-bold text-base leading-tight">{t.name}</div>
            <div className="text-[11px] text-muted-foreground">Sidste 12 mdr.</div>
          </div>
          <span
            className={`text-[11px] font-bold rounded-full px-2 py-0.5 tabular-nums ${
              isImprovement ? "bg-mint-100 text-mint-700" : "bg-sun-100 text-sun-700"
            }`}
          >
            {delta >= 0 ? "+" : ""}
            {delta}%
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">Nu</div>
            <div className="font-sans font-bold text-2xl tabular-nums leading-none">
              {t.now.toLocaleString("da-DK")}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5 tabular-nums">
              {t.unit} · før {t.prev.toLocaleString("da-DK")}
            </div>
          </div>
          <div className="h-14 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line type="monotone" dataKey="v" stroke={t.color} strokeWidth={2.25} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-cream-100 px-2 py-1.5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Min</div>
            <div className="text-xs font-bold tabular-nums">{min.toLocaleString("da-DK")}</div>
          </div>
          <div className="rounded-lg bg-cream-100 px-2 py-1.5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Maks</div>
            <div className="text-xs font-bold tabular-nums">{max.toLocaleString("da-DK")}</div>
          </div>
          <div className="rounded-lg bg-cream-100 px-2 py-1.5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
              {yearTotal !== null ? "År" : "Snit"}
            </div>
            <div className="text-xs font-bold tabular-nums">
              {yearTotal !== null
                ? `${yearTotal.toLocaleString("da-DK")}`
                : Math.round(t.series.reduce((a, b) => a + b, 0) / t.series.length).toLocaleString("da-DK")}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-cream-100 p-3 space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Historien</div>
          <p className="text-xs text-foreground/90 leading-snug">{t.summary}</p>
        </div>
        <p className="text-[11px] text-muted-foreground leading-snug italic">{t.insight}</p>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onToggleFollow}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-bold px-3 py-2 transition-colors ${
              isFollowed
                ? "bg-rose-100 text-rose-600 hover:bg-rose-100/80"
                : "bg-mint-950 text-mint-100 hover:bg-mint-900"
            }`}
          >
            {isFollowed ? (
              <>
                <X className="h-3.5 w-3.5" /> Stop med at følge
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" /> Følg vane
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onToggleNotify}
            aria-pressed={isNotify}
            aria-label={isNotify ? "Slå notifikation fra" : "Slå notifikation til ved stigninger"}
            title={isNotify ? "Notifikation til (stigninger)" : "Få besked ved stigninger"}
            className={`inline-flex items-center justify-center rounded-full h-9 w-9 transition-colors ${
              isNotify
                ? "bg-mint-500 text-mint-950 hover:bg-mint-400"
                : "bg-cream-200 text-mint-950 hover:bg-cream-300"
            }`}
          >
            {isNotify ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
          </button>
        </div>
        {isNotify && (
          <p className="text-[11px] text-mint-700 font-semibold flex items-center gap-1">
            <BellRing className="h-3 w-3" /> Du får besked hvis {t.name.toLowerCase()}-forbruget stiger.
          </p>
        )}
      </div>
    </div>
  );
}

// ---------- DEEP DIVE on a single product (coffee) ----------
const coffeeMonthly = [
  { m: "Okt", v: 380 }, { m: "Nov", v: 410 }, { m: "Dec", v: 430 },
  { m: "Jan", v: 460 }, { m: "Feb", v: 490 }, { m: "Mar", v: 520 },
  { m: "Apr", v: 545 }, { m: "Maj", v: 560 }, { m: "Jun", v: 575 },
  { m: "Jul", v: 590 }, { m: "Aug", v: 600 }, { m: "Sep", v: 612 },
];

const coffeeShops = [
  { n: "Joe & The Juice", x: 18, kr: 234 },
  { n: "Espresso House", x: 12, kr: 168 },
  { n: "Coffee Collective", x: 9, kr: 144 },
  { n: "7-Eleven", x: 8, kr: 66 },
];

function DeepDive() {
  return (
    <section className="rounded-3xl bg-card border border-border p-6 md:p-8">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-mint-100 grid place-items-center text-2xl">☕</div>
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-mint-700">Dyk ned</div>
            <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">Dit kaffe-forbrug</h3>
          </div>
        </div>
        <div className="flex gap-2">
          {["Kaffe","Pizza","Skyr","Take-away"].map((c,i) => (
            <button key={c} className={`px-3 py-1.5 rounded-full text-xs font-semibold ${i===0 ? "bg-mint-950 text-mint-100" : "bg-cream-200 text-mint-950"}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-end gap-6 flex-wrap mb-2">
            <div>
              <div className="text-xs text-muted-foreground">Brugt i alt på kaffe i år</div>
              <div className="font-sans font-bold text-4xl tabular-nums">6.420 kr</div>
            </div>
            <div className="flex items-center gap-1 text-sm font-bold text-sun-700 bg-sun-100 rounded-full px-3 py-1">
              <Flame className="h-4 w-4" /> +13% mod sidste år
            </div>
          </div>
          <div className="h-56 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={coffeeMonthly}>
                <defs>
                  <linearGradient id="coffeeG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd1" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" />
                <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" tickFormatter={(v)=>`${v} kr`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1", fontFamily: "Hyperlegible Sans" }} formatter={(v: any) => [`${v} kr`, "Kaffe"]} />
                <Area type="monotone" dataKey="v" stroke="#d97706" strokeWidth={2.5} fill="url(#coffeeG)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-cream-50 border border-border p-5">
          <div className="text-xs uppercase tracking-widest font-bold text-mint-700">Top kaffebarer</div>
          <ul className="mt-3 space-y-3">
            {coffeeShops.map(s => (
              <li key={s.n}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{s.n}</span>
                  <span className="font-sans font-bold tabular-nums">{s.kr} kr</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                    <div className="h-full bg-mint-500" style={{ width: `${(s.x / 18) * 100}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums w-16 text-right">{s.x} køb</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-border">
            <div className="text-xs text-muted-foreground">Hvis du beholder denne kurs</div>
            <div className="font-sans font-bold text-xl tabular-nums">7.340 kr/år</div>
            <div className="text-xs text-mint-700 font-semibold mt-1">≈ 2 weekendture til Berlin ✈️</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- BALANCE / CATEGORY ----------
function BalanceChart() {
  return (
    <div className="lg:col-span-2 rounded-3xl bg-card border border-border p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Saldo-udvikling</div>
          <div className="font-sans font-bold text-2xl tabular-nums mt-1">84.318 kr</div>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-mint-100 text-mint-700 px-3 py-1 font-bold tabular-nums">+ 6.480 kr denne måned</span>
        </div>
      </div>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceData}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd1" vertical={false} />
            <XAxis dataKey="d" tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" />
            <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" tickFormatter={(v)=>`${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1", fontFamily: "Hyperlegible Sans" }} formatter={(v: any)=>[`${v} kr`, "Saldo"]} />
            <Area type="monotone" dataKey="v" stroke="#059669" strokeWidth={2.5} fill="url(#g1)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CategoryBreakdown() {
  const total = categoryData.reduce((s, c) => s + c.value, 0);
  const [selected, setSelected] = useState<string | null>(null);
  const active = selected ? categoryData.find(c => c.name === selected) : null;
  const items = selected ? categoryDetails[selected] ?? [] : [];
  const itemsTotal = items.reduce((s, i) => s + i.value, 0);

  return (
    <div className="rounded-3xl bg-card border border-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">
            {active ? `${active.name} — fordeling` : "Hvor pengene går hen"}
          </div>
          <div className="font-sans font-bold text-2xl tabular-nums mt-1">
            {kr(active ? active.value : total)}
          </div>
        </div>
        {active && (
          <button
            onClick={() => setSelected(null)}
            className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Tilbage
          </button>
        )}
      </div>

      {!active && (
        <>
          <div className="h-44 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3} stroke="none">
                  {categoryData.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1", fontFamily: "Hyperlegible Sans" }} formatter={(v:any)=>`${v} kr`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1.5 text-sm">
            {categoryData.map(c => {
              const hasDetails = !!categoryDetails[c.name];
              return (
                <li key={c.name}>
                  <button
                    type="button"
                    disabled={!hasDetails}
                    onClick={() => hasDetails && setSelected(c.name)}
                    className="w-full flex items-center justify-between py-1.5 px-2 -mx-2 rounded-lg hover:bg-muted/60 transition-colors disabled:cursor-default disabled:hover:bg-transparent text-left"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                      {c.name}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="font-sans tabular-nums text-muted-foreground">{kr(c.value)}</span>
                      {hasDetails && <span className="text-muted-foreground/60 text-xs">›</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {active && (
        <div className="mt-4">
          <ul className="space-y-2">
            {items.map(it => {
              const pct = itemsTotal ? Math.round((it.value / itemsTotal) * 100) : 0;
              return (
                <li key={it.name} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="text-base leading-none">{it.emoji}</span>
                      <span className="font-medium">{it.name}</span>
                      <span className="text-xs text-muted-foreground">· {it.count} køb</span>
                    </span>
                    <span className="font-sans tabular-nums">{kr(it.value)}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: active.color }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

// ---------- TOP BUTIKKER ----------
const topMerchants = [
  { name: "Netto", domain: "netto.dk", category: "Dagligvarer", spend: 2840, count: 18, color: "#ffcc00" },
  { name: "Føtex", domain: "foetex.dk", category: "Dagligvarer", spend: 1980, count: 11, color: "#e60028" },
  { name: "Wolt", domain: "wolt.com", category: "Take-away", spend: 1420, count: 7, color: "#00c2e8" },
  { name: "Joe & The Juice", domain: "joejuice.com", category: "Kaffe", spend: 612, count: 18, color: "#ff5fa2" },
  { name: "Lagkagehuset", domain: "lagkagehuset.dk", category: "Bagerturen", spend: 410, count: 9, color: "#5b3a29" },
  { name: "Spotify", domain: "spotify.com", category: "Streaming", spend: 99, count: 1, color: "#1db954" },
  { name: "DOT", domain: "dinoffentligetransport.dk", category: "Transport", spend: 540, count: 2, color: "#ee2e24" },
  { name: "Matas", domain: "matas.dk", category: "Personlig pleje", spend: 320, count: 3, color: "#6b2c91" },
];

function MerchantLogo({ name, domain, color }: { name: string; domain: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="h-11 w-11 rounded-2xl grid place-items-center font-display font-black text-white shrink-0"
        style={{ background: color }}
      >
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <div className="h-11 w-11 rounded-2xl bg-white border border-border grid place-items-center overflow-hidden shrink-0">
      <img
        src={`https://logo.clearbit.com/${domain}`}
        alt={`${name} logo`}
        className="h-7 w-7 object-contain"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function TopMerchants() {
  const sorted = [...topMerchants].sort((a, b) => b.spend - a.spend);
  const max = sorted[0].spend;
  const total = sorted.reduce((s, m) => s + m.spend, 0);
  return (
    <section className="rounded-3xl bg-card border border-border p-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Dine top-butikker</div>
          <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight mt-1">
            Her bruger du flest penge
          </h3>
        </div>
        <div className="text-sm text-muted-foreground">
          I alt <span className="font-sans font-bold tabular-nums text-foreground">{kr(total)}</span> · sidste 30 dage
        </div>
      </div>

      <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3">
        {sorted.map((m, i) => {
          const pct = Math.round((m.spend / max) * 100);
          return (
            <li key={m.name} className="flex items-center gap-3 py-2">
              <span className="text-xs font-sans font-bold tabular-nums text-muted-foreground w-5">
                {i + 1}
              </span>
              <MerchantLogo name={m.name} domain={m.domain} color={m.color} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="font-semibold truncate">{m.name}</div>
                  <div className="font-sans font-bold tabular-nums text-sm shrink-0">{kr(m.spend)}</div>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground mt-0.5">
                  <span className="truncate">{m.category} · {m.count} køb</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-1.5">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: m.color }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---------- SUBSCRIPTIONS / FASTE UDGIFTER ----------
type Sub = {
  name: string;
  domain: string;
  category: string;
  price: number;        // kr/md
  cadence: string;
  lastUsed: string;
  color: string;
  alert?: { type: "duplicate" | "unused" | "raise"; text: string; save: number };
};

const subscriptions: Sub[] = [
  {
    name: "Disney+", domain: "disneyplus.com", category: "Streaming",
    price: 89, cadence: "Månedligt", lastUsed: "Ikke åbnet i 4 mdr.", color: "#0c2a6b",
    alert: {
      type: "duplicate",
      text: "Vi kan se du betaler for Disney+, men det er allerede inkluderet i dit YouSee-abonnement.",
      save: 89,
    },
  },
  {
    name: "Viaplay", domain: "viaplay.dk", category: "Streaming",
    price: 129, cadence: "Månedligt", lastUsed: "Ikke åbnet i 2 mdr.", color: "#001a70",
    alert: {
      type: "unused",
      text: "Du har ikke streamet på Viaplay siden juli. Pause eller opsig?",
      save: 129,
    },
  },
  {
    name: "Spotify Family", domain: "spotify.com", category: "Musik",
    price: 169, cadence: "Månedligt", lastUsed: "Brugt i dag", color: "#1db954",
  },
  {
    name: "Netflix Standard", domain: "netflix.com", category: "Streaming",
    price: 119, cadence: "Månedligt", lastUsed: "Brugt i går", color: "#e50914",
    alert: {
      type: "raise",
      text: "Netflix har hævet prisen fra 99 til 119 kr/md. Skift til reklame-tier og spar 60 kr/md.",
      save: 60,
    },
  },
  {
    name: "iCloud 200 GB", domain: "icloud.com", category: "Cloud",
    price: 29, cadence: "Månedligt", lastUsed: "Aktiv backup", color: "#0a84ff",
  },
  {
    name: "Fitness World", domain: "fitnessworld.com", category: "Fitness",
    price: 299, cadence: "Månedligt", lastUsed: "Sidste besøg: 38 dage", color: "#e30613",
    alert: {
      type: "unused",
      text: "Du har ikke været i Fitness World i over en måned. Frys medlemskab og spar 299 kr/md.",
      save: 299,
    },
  },
  {
    name: "YouSee Mobil + TV", domain: "yousee.dk", category: "Tele",
    price: 449, cadence: "Månedligt", lastUsed: "Aktiv", color: "#005fab",
  },
];

function SubscriptionLogo({ name, domain, color, size = 11 }: { name: string; domain: string; color: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const sizeCls = size === 11 ? "h-11 w-11" : "h-9 w-9";
  const imgCls = size === 11 ? "h-7 w-7" : "h-6 w-6";
  if (failed) {
    return (
      <div className={`${sizeCls} rounded-2xl grid place-items-center font-display font-black text-white shrink-0`} style={{ background: color }}>
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <div className={`${sizeCls} rounded-2xl bg-white border border-border grid place-items-center overflow-hidden shrink-0`}>
      <img
        src={`https://logo.clearbit.com/${domain}`}
        alt={`${name} logo`}
        className={`${imgCls} object-contain`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function Subscriptions() {
  const [cancelled, setCancelled] = useState<string[]>([]);
  const active = subscriptions.filter(s => !cancelled.includes(s.name));
  const totalMonth = active.reduce((s, x) => s + x.price, 0);
  const potentialSave = active.reduce((s, x) => s + (x.alert?.save ?? 0), 0);
  const alerts = active.filter(s => s.alert);

  return (
    <section className="rounded-3xl bg-card border border-border p-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs uppercase tracking-widest font-bold text-mint-700">Faste udgifter</div>
          <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight mt-1">
            Dine abonnementer
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {active.length} aktive · <span className="font-sans font-bold tabular-nums text-foreground">{kr(totalMonth)}</span> /md ·{" "}
            <span className="font-sans font-bold tabular-nums text-foreground">{kr(totalMonth * 12)}</span> /år
          </p>
        </div>
        {potentialSave > 0 && (
          <div className="rounded-2xl bg-iris-50 border border-iris-200 px-4 py-2">
            <div className="text-[10px] uppercase tracking-widest font-bold text-iris-700">Du kan spare</div>
            <div className="font-sans font-bold text-xl tabular-nums text-iris-900">{kr(potentialSave)} /md</div>
          </div>
        )}
      </div>

      {/* Smart alerts */}
      {alerts.length > 0 && (
        <div className="mt-5 space-y-3">
          {alerts.map(s => (
            <div key={s.name} className="rounded-2xl border border-border bg-cream-50 p-3 flex items-center gap-3">
              <SubscriptionLogo name={s.name} domain={s.domain} color={s.color} size={9} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-iris-100 text-iris-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" />
                    {s.alert!.type === "duplicate" ? "Dobbelt-abonnement" : s.alert!.type === "unused" ? "Bruges ikke" : "Pris hævet"}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums font-bold">Spar {kr(s.alert!.save)} /md</span>
                </div>
                <p className="text-sm text-foreground mt-0.5 leading-snug truncate">{s.alert!.text}</p>
              </div>
              <button
                type="button"
                onClick={() => setCancelled(c => [...c, s.name])}
                className="inline-flex items-center justify-center gap-1 rounded-full text-xs font-bold px-3 py-2 bg-mint-950 text-mint-100 hover:bg-mint-900 transition-colors shrink-0"
              >
                <X className="h-3 w-3" /> Opsig
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Full list */}
      <ul className="mt-5 divide-y divide-border border-t border-border">
        {active.map(s => (
          <li key={s.name} className="flex items-center gap-3 py-3">
            <SubscriptionLogo name={s.name} domain={s.domain} color={s.color} size={9} />
            <div className="flex-1 min-w-0">
              <div className="font-semibold truncate">{s.name}</div>
              <div className="text-xs text-muted-foreground truncate">{s.category} · {s.lastUsed}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-sans font-bold tabular-nums text-sm">{kr(s.price)}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">/md</div>
            </div>
            <button
              type="button"
              onClick={() => setCancelled(c => [...c, s.name])}
              className="ml-2 inline-flex items-center justify-center h-8 w-8 rounded-full bg-cream-100 text-muted-foreground hover:bg-rose-100 hover:text-rose-600 transition-colors shrink-0"
              aria-label={`Opsig ${s.name}`}
              title={`Opsig ${s.name}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>

      {cancelled.length > 0 && (
        <div className="mt-4 text-xs text-mint-700 font-semibold flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5" /> {cancelled.length} abonnement{cancelled.length === 1 ? "" : "er"} opsagt.
        </div>
      )}
    </section>
  );
}

function CashflowChart() {
  return (
    <div className="lg:col-span-2 rounded-3xl bg-card border border-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Pengestrøm</div>
          <div className="font-display font-bold text-lg mt-1">Indtægt vs. forbrug</div>
        </div>
        <div className="flex gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-mint-500" />Indtægt</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-iris-500" />Forbrug</span>
        </div>
      </div>
      <div className="h-64 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={spendData} barGap={6}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd1" vertical={false} />
            <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" />
            <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" tickFormatter={(v)=>`${v/1000}k`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1", fontFamily: "Hyperlegible Sans" }} formatter={(v: any)=>`${v.toLocaleString("da-DK")} kr`} />
            <Bar dataKey="ind" name="Indtægt" fill="#10b981" radius={[8,8,0,0]} />
            <Bar dataKey="ud" name="Forbrug" fill="#8b5cf6" radius={[8,8,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Goals({ followed = [] }: { followed?: string[] }) {
  // Each followed habit pumps its monthly savings into "Ferie til Kroatien"
  const boost = followed.reduce((sum, name) => {
    const t = trends.find(x => x.name === name);
    if (!t) return sum;
    return sum + Math.max(0, t.prev - t.now); // potential monthly saving
  }, 0);
  const goals = [
    { n: "Ferie til Kroatien", e: "🏖️", c: 8200, g: 18000, color: "bg-mint-500", boost: boost * 3 },
    { n: "Buffer-konto", e: "🛟", c: 24000, g: 40000, color: "bg-iris-500", boost: 0 },
    { n: "Ny cykel", e: "🚲", c: 2800, g: 7500, color: "bg-sun-400", boost: 0 },
  ];
  return (
    <div className="rounded-3xl bg-mint-950 text-mint-50 p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-widest text-mint-200/70">Drømme</div>
          <div className="font-sans font-bold text-2xl tabular-nums mt-1">3 i gang</div>
        </div>
        <Link
          to="/dreams"
          className="rounded-full bg-sun-300 text-mint-950 text-xs font-bold px-3 py-1.5 hover:bg-sun-200 transition-colors"
        >
          Administrer
        </Link>
      </div>
      <div className="mt-5 space-y-4">
        {goals.map(g => {
          const projected = g.c + g.boost;
          const pct = Math.round((g.c / g.g) * 100);
          const boostPct = Math.min(100 - pct, Math.round((g.boost / g.g) * 100));
          return (
            <div key={g.n}>
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2 font-semibold">{g.e} {g.n}</span>
                <span className="font-sans tabular-nums text-mint-200/80">{kr(g.c)} / {kr(g.g)}</span>
              </div>
              <div className="mt-2 h-2 bg-mint-900/60 rounded-full overflow-hidden flex">
                <div className={`h-full ${g.color}`} style={{ width: `${pct}%` }} />
                {g.boost > 0 && (
                  <div className="h-full bg-sun-300 animate-pulse" style={{ width: `${boostPct}%` }} />
                )}
              </div>
              {g.boost > 0 && (
                <div className="mt-1.5 text-[11px] text-sun-300 font-bold tabular-nums flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> +{kr(g.boost)} fra fulgte vaner (næste 3 mdr.) → {kr(projected)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Transactions() {
  return (
    <div className="rounded-3xl bg-card border border-border p-6">
      <div className="flex items-center justify-between">
        <div className="font-display font-bold text-xl">Seneste aktivitet</div>
        <a href="#" className="text-sm text-mint-700 font-semibold">Se alle →</a>
      </div>
      <div className="mt-4 divide-y divide-border">
        {transactions.map((t, i) => (
          <div key={i} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-cream-200 grid place-items-center">
                <t.e className="h-4 w-4 text-cream-700" />
              </div>
              <div>
                <div className="font-semibold text-sm">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.c} · {t.t}</div>
              </div>
            </div>
            <div className={`font-sans font-bold tabular-nums ${t.a > 0 ? "text-mint-700" : "text-foreground"}`}>
              {t.a > 0 ? "+" : "−"}{kr(Math.abs(t.a))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- SAVINGS POTENTIAL ----------
export type Swap = {
  id: string;
  category: string;
  emoji: string;
  from: string;
  to: string;
  fromPrice: number;
  toPrice: number;
  freq: number; // times per month
  note: string;
  vibe: "lille" | "mellem" | "stor";
};

export const SWAPS: Swap[] = [
  {
    id: "nutella",
    category: "Dagligvarer",
    emoji: "🍫",
    from: "Nutella 400g",
    to: "Rema Lyx nøddechokolade-smør",
    fromPrice: 39,
    toPrice: 18,
    freq: 3,
    note: "Blindtest-vinder hos flere madmedier. Samme creamy bid, halv pris.",
    vibe: "lille",
  },
  {
    id: "kaffe",
    category: "Kaffe",
    emoji: "☕",
    from: "Joe & The Juice latte",
    to: "Hjemmebryg + havremælk i termokop",
    fromPrice: 52,
    toPrice: 6,
    freq: 12,
    note: "Behold fredagskaffen ude — drop bare hverdagene. Du mister ikke ritualet.",
    vibe: "stor",
  },
  {
    id: "wolt",
    category: "Take-away",
    emoji: "🍕",
    from: "Wolt-pizza onsdag",
    to: "Frosset stenovnspizza + en god øl",
    fromPrice: 189,
    toPrice: 55,
    freq: 2,
    note: "Stadig pizza-aften. Bare uden 45 min ventetid og 39 kr i levering.",
    vibe: "stor",
  },
  {
    id: "vand",
    category: "Drikkevarer",
    emoji: "💧",
    from: "San Pellegrino fra Irma",
    to: "SodaStream derhjemme",
    fromPrice: 22,
    toPrice: 3,
    freq: 8,
    note: "Boblerne er de samme. Glasflasken er ikke pointen.",
    vibe: "mellem",
  },
  {
    id: "skyr",
    category: "Morgenmad",
    emoji: "🥣",
    from: "Arla skyr vanilje",
    to: "Rema 1000 hyttepost skyr",
    fromPrice: 24,
    toPrice: 14,
    freq: 6,
    note: "Samme protein, samme creme. Bare uden marketing-budgettet.",
    vibe: "lille",
  },
  {
    id: "sub",
    category: "Abonnementer",
    emoji: "📺",
    from: "Disney+ (set 2 gange i år)",
    to: "Opsig — del med søster når I gider",
    fromPrice: 79,
    toPrice: 0,
    freq: 1,
    note: "Du har set 2 afsnit siden marts. Tag den tilbage når du faktisk vil binge.",
    vibe: "mellem",
  },
];

function SavingsPotential() {
  const [accepted, setAccepted] = useState<string[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = SWAPS.filter(s => !dismissed.includes(s.id));
  const monthlyPotential = visible.reduce((sum, s) => sum + (s.fromPrice - s.toPrice) * s.freq, 0);
  const acceptedMonthly = accepted.reduce((sum, id) => {
    const s = SWAPS.find(x => x.id === id);
    return sum + (s ? (s.fromPrice - s.toPrice) * s.freq : 0);
  }, 0);

  return (
    <section className="rounded-3xl bg-cream-50 border border-cream-300 text-mint-950 p-6 md:p-8">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-sun-300 text-mint-950 grid place-items-center">
            <PiggyBank className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-mint-950/60">Sparepotentiale</div>
            <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">
              Op til {kr(monthlyPotential)}/md uden at miste det sjove
            </h3>
            <p className="text-sm text-mint-950/70 mt-1 max-w-xl">
              Små bytter på ting du alligevel ikke lægger mærke til. Sig ja til dem du vil prøve — vi følger op.
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-cream-300 px-4 py-2.5 min-w-[160px]">
          <div className="text-[10px] uppercase tracking-widest text-mint-950/60 font-bold">På 12 mdr.</div>
          <div className="font-sans font-bold text-xl tabular-nums text-mint-600">
            {kr(monthlyPotential * 12)}
          </div>
          {acceptedMonthly > 0 && (
            <div className="text-[10px] text-mint-950/70 mt-1">
              Du har sagt ja til {kr(acceptedMonthly)}/md
            </div>
          )}
        </div>
      </div>

      <div className="-mx-6 md:-mx-8 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3 pb-2 pl-6 md:pl-8 pr-6 md:pr-8">
          {visible.map(s => (
            <div key={s.id} className="snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[32%]">
              <SwapCard
                s={s}
                accepted={accepted.includes(s.id)}
                onAccept={() => setAccepted(a => a.includes(s.id) ? a.filter(x => x !== s.id) : [...a, s.id])}
                onDismiss={() => setDismissed(d => [...d, s.id])}
              />
            </div>
          ))}
        </div>
      </div>


      {visible.length === 0 && (
        <div className="text-center py-8 text-mint-950/70 text-sm">
          Du har set alle forslag. Vi finder nye i næste uge ✨
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <Link
          to="/savings-tips"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-mint-700 hover:text-mint-900"
        >
          Se alle spare tips <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

export function SwapCard({ s, accepted, onAccept, onDismiss }: {
  s: Swap; accepted: boolean; onAccept: () => void; onDismiss: () => void;
}) {
  const monthly = (s.fromPrice - s.toPrice) * s.freq;
  const vibeLabel = s.vibe === "stor" ? "Stort hit" : s.vibe === "mellem" ? "Solidt" : "Lille gevinst";
  return (
    <div className={`rounded-2xl border p-4 relative overflow-hidden transition-colors ${
      accepted
        ? "bg-sun-100/70 border-sun-400/60"
        : "bg-cream-100 border-cream-300"
    }`}>
      <button
        onClick={onDismiss}
        className="absolute top-3 right-3 h-7 w-7 grid place-items-center rounded-full bg-cream-200 hover:bg-cream-300 text-mint-950/60 hover:text-mint-950 transition-colors"
        aria-label="Skjul forslag"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <div className="flex items-center gap-2 pr-8">
        <span className="text-2xl">{s.emoji}</span>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-mint-950/50 font-bold">{s.category} · {vibeLabel}</div>
          <div className="font-display font-bold text-base leading-tight text-mint-950">Byt {s.from}</div>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-cream-50 border border-cream-200 p-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-mint-950/50 line-through">{s.from}</span>
          <span className="font-sans tabular-nums text-mint-950/50 line-through">{kr(s.fromPrice)}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-mint-950 font-semibold">→ {s.to}</span>
          <span className="font-sans tabular-nums text-mint-600 font-bold">{kr(s.toPrice)}</span>
        </div>
      </div>

      <p className="text-[11px] text-mint-950/60 mt-2 leading-relaxed">{s.note}</p>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-mint-950/50 font-bold">Potentiale</div>
          <div className="font-sans font-bold text-lg tabular-nums text-mint-600 leading-none">
            +{kr(monthly)}<span className="text-[10px] text-mint-950/50 font-normal">/md</span>
          </div>
          <div className="text-[10px] text-mint-950/50 mt-0.5">{s.freq}× om måneden</div>
        </div>
        <button
          onClick={onAccept}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
            accepted
              ? "bg-mint-500 text-cream-50"
              : "bg-mint-950 text-cream-50 hover:bg-mint-800"
          }`}
        >
          {accepted ? <><Check className="h-3.5 w-3.5" /> Prøver det</> : <><Plus className="h-3.5 w-3.5" /> Prøv bytte</>}
        </button>
      </div>
    </div>
  );
}
