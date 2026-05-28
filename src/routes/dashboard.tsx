import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  ArrowDownRight, ArrowUpRight, Bell, Search, Plus,
  Wallet, PiggyBank, TrendingUp, CreditCard, Coffee, ShoppingBag, Home, Car, Utensils, Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Myntr" },
      { name: "description", content: "Your money, at a glance. Track spending, savings, and goals in real time." },
    ],
  }),
  component: Dashboard,
});

const balanceData = Array.from({ length: 30 }, (_, i) => ({
  d: i + 1,
  v: 8000 + Math.round(Math.sin(i / 3) * 600 + i * 120 + Math.random() * 250),
}));

const spendData = [
  { m: "Jan", in: 4200, out: 3100 },
  { m: "Feb", in: 4400, out: 3600 },
  { m: "Mar", in: 4100, out: 2800 },
  { m: "Apr", in: 4800, out: 3300 },
  { m: "May", in: 5200, out: 3700 },
  { m: "Jun", in: 5000, out: 3200 },
  { m: "Jul", in: 5600, out: 4100 },
];

const categoryData = [
  { name: "Groceries", value: 620, color: "#10b981" },
  { name: "Rent", value: 1400, color: "#8b5cf6" },
  { name: "Eats", value: 320, color: "#fbbf24" },
  { name: "Transit", value: 180, color: "#3b82f6" },
  { name: "Fun", value: 240, color: "#fb7185" },
];

const transactions = [
  { e: Utensils, n: "Tartine Bakery", c: "Eats", a: -18.5, t: "Today" },
  { e: ShoppingBag, n: "Uniqlo", c: "Shopping", a: -64.0, t: "Today" },
  { e: TrendingUp, n: "Dividend · VOO", c: "Income", a: 42.18, t: "Yesterday" },
  { e: Coffee, n: "Blue Bottle", c: "Coffee", a: -6.75, t: "Yesterday" },
  { e: Home, n: "Rent · April", c: "Housing", a: -1400.0, t: "Apr 1" },
  { e: Car, n: "Lyft", c: "Transit", a: -14.2, t: "Mar 31" },
  { e: CreditCard, n: "Spotify", c: "Subscriptions", a: -10.99, t: "Mar 30" },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-cream-100 flex">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Topbar />
        <div className="px-4 sm:px-8 py-6 space-y-6">
          <Greeting />
          <StatCards />
          <div className="grid lg:grid-cols-3 gap-6">
            <BalanceChart />
            <CategoryBreakdown />
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            <CashflowChart />
            <Goals />
          </div>
          <Transactions />
        </div>
      </main>
    </div>
  );
}

function Sidebar() {
  const items = [
    { l: "Overview", a: true },
    { l: "Accounts" }, { l: "Spending" }, { l: "Goals" },
    { l: "Bills" }, { l: "Invest" }, { l: "Settings" },
  ];
  return (
    <aside className="hidden md:flex flex-col w-60 bg-sidebar text-sidebar-foreground p-5 sticky top-0 h-screen">
      <Link to="/" className="flex items-center gap-2">
        <span className="grid place-items-center h-8 w-8 rounded-xl bg-mint-400 text-mint-950 font-display font-black">M</span>
        <span className="font-display font-extrabold text-xl text-mint-50">Myntr</span>
      </Link>
      <nav className="mt-8 space-y-1 text-sm">
        {items.map(i => (
          <a key={i.l} href="#" className={`block rounded-xl px-3 py-2 font-medium ${i.a ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60"}`}>{i.l}</a>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl bg-sidebar-accent p-4">
        <Sparkles className="h-5 w-5 text-sun-300" />
        <div className="mt-2 font-display font-bold text-sm">Try Myntr Plus</div>
        <p className="text-xs text-mint-200/80 mt-1">Unlock forecasts & auto-savings.</p>
        <button className="mt-3 w-full rounded-full bg-sun-300 text-mint-950 text-xs font-bold py-2">Upgrade</button>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <div className="sticky top-0 z-30 bg-cream-100/80 backdrop-blur border-b border-border">
      <div className="flex items-center gap-3 px-4 sm:px-8 h-16">
        <div className="md:hidden flex items-center gap-2">
          <span className="grid place-items-center h-8 w-8 rounded-xl bg-mint-500 text-mint-950 font-display font-black">M</span>
        </div>
        <div className="flex-1 max-w-md relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search transactions, merchants..."
            className="w-full bg-card border border-border rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button className="hidden sm:inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-4 py-2 text-sm font-semibold">
          <Plus className="h-4 w-4" /> Add money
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
        <div className="text-sm text-muted-foreground">Good morning, Alex 👋</div>
        <h1 className="font-display font-black text-3xl md:text-4xl tracking-tight">Here's your money today.</h1>
      </div>
      <div className="flex items-center gap-2 text-xs">
        {["7D","1M","3M","1Y","All"].map((t,i) => (
          <button key={t} className={`px-3 py-1.5 rounded-full font-semibold ${i===1 ? "bg-mint-950 text-mint-100" : "bg-card border border-border"}`}>{t}</button>
        ))}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, change, positive, accent }: any) {
  return (
    <div className="rounded-3xl bg-card border border-border p-5">
      <div className="flex items-center justify-between">
        <div className={`h-10 w-10 rounded-2xl grid place-items-center ${accent}`}><Icon className="h-5 w-5" /></div>
        <span className={`inline-flex items-center text-xs font-bold rounded-full px-2 py-1 tabular ${positive ? "bg-mint-100 text-mint-700" : "bg-rose-100 text-rose-600"}`}>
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
      <Stat icon={Wallet} label="Total balance" value="$12,438.20" change="8.4%" positive accent="bg-mint-100 text-mint-700" />
      <Stat icon={TrendingUp} label="This month income" value="$5,600.00" change="12%" positive accent="bg-iris-100 text-iris-700" />
      <Stat icon={CreditCard} label="This month spend" value="$3,184.42" change="3.1%" positive={false} accent="bg-rose-100 text-rose-600" />
      <Stat icon={PiggyBank} label="Savings rate" value="42%" change="5%" positive accent="bg-sun-100 text-sun-700" />
    </div>
  );
}

function BalanceChart() {
  return (
    <div className="lg:col-span-2 rounded-3xl bg-card border border-border p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Balance trend</div>
          <div className="font-sans font-bold text-2xl tabular-nums mt-1">$12,438.20</div>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-mint-100 text-mint-700 px-3 py-1 font-bold">+ $948 this month</span>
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
            <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" tickFormatter={(v)=>`$${(v/1000).toFixed(1)}k`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1", fontFamily: "Hyperlegible Sans" }} formatter={(v: any)=>[`$${v}`,"Balance"]} />
            <Area type="monotone" dataKey="v" stroke="#059669" strokeWidth={2.5} fill="url(#g1)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CategoryBreakdown() {
  const total = categoryData.reduce((s, c) => s + c.value, 0);
  return (
    <div className="rounded-3xl bg-card border border-border p-6">
      <div className="text-sm text-muted-foreground">Where it goes</div>
      <div className="font-sans font-bold text-2xl tabular-nums mt-1">${total.toLocaleString()}</div>
      <div className="h-44 mt-3">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3} stroke="none">
              {categoryData.map((c, i) => <Cell key={i} fill={c.color} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1" }} formatter={(v:any)=>`$${v}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-2 space-y-1.5 text-sm">
        {categoryData.map(c => (
          <li key={c.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
              {c.name}
            </span>
            <span className="tabular text-muted-foreground">${c.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CashflowChart() {
  return (
    <div className="lg:col-span-2 rounded-3xl bg-card border border-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Cashflow</div>
          <div className="font-display font-bold text-lg mt-1">Income vs spending</div>
        </div>
        <div className="flex gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-mint-500" />Income</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-iris-500" />Spending</span>
        </div>
      </div>
      <div className="h-64 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={spendData} barGap={6}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd1" vertical={false} />
            <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" />
            <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9a8f7f" tickFormatter={(v)=>`$${v/1000}k`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8dfd1" }} />
            <Bar dataKey="in" name="Income" fill="#10b981" radius={[8,8,0,0]} />
            <Bar dataKey="out" name="Spending" fill="#8b5cf6" radius={[8,8,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Goals() {
  const goals = [
    { n: "Iceland Trip", e: "🧊", c: 1820, g: 3000, color: "bg-mint-500" },
    { n: "Emergency Fund", e: "🛟", c: 4200, g: 6000, color: "bg-iris-500" },
    { n: "New Bike", e: "🚲", c: 380, g: 900, color: "bg-sun-400" },
  ];
  return (
    <div className="rounded-3xl bg-mint-950 text-mint-50 p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-mint-200/70">Goals</div>
          <div className="font-sans font-bold text-2xl tabular-nums mt-1">3 in progress</div>
        </div>
        <button className="rounded-full bg-sun-300 text-mint-950 text-xs font-bold px-3 py-1.5">+ New</button>
      </div>
      <div className="mt-5 space-y-4">
        {goals.map(g => {
          const pct = Math.round((g.c / g.g) * 100);
          return (
            <div key={g.n}>
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2 font-semibold">{g.e} {g.n}</span>
                <span className="font-sans tabular-nums text-mint-200/80">${g.c} / ${g.g}</span>
              </div>
              <div className="mt-2 h-2 bg-mint-900/60 rounded-full overflow-hidden">
                <div className={`h-full ${g.color}`} style={{ width: `${pct}%` }} />
              </div>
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
        <div className="font-display font-bold text-xl">Recent activity</div>
        <a href="#" className="text-sm text-mint-700 font-semibold">View all →</a>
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
              {t.a > 0 ? "+" : "−"}${Math.abs(t.a).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
