import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { ArrowUpRight, Sparkles, ShieldCheck, PiggyBank, TrendingUp, Zap, Wallet, Receipt, Target } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Myntr — Money that finally makes sense" },
      { name: "description", content: "Track spending, crush goals, and grow savings. Myntr is the playful private finance app for everyday people." },
      { property: "og:title", content: "Myntr — Money that finally makes sense" },
      { property: "og:description", content: "Track spending, crush goals, and grow savings. The playful finance app for everyday people." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <Ticker />
      <USPs />
      <FeatureShowcase />
      <HowItWorks />
      <Pricing />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 text-mint-800 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" /> New · AI Spend Insights
            </span>
            <h1 className="mt-5 font-display font-black text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight">
              Money that <span className="italic text-mint-700">finally</span> makes
              <span className="block">
                <span className="bg-sun-300 px-2 rounded-2xl">sense.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Myntr is the playful, no-nonsense finance app that turns your accounts, bills, and goals into one beautiful daily ritual.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-6 py-3 font-semibold hover:bg-mint-900 transition">
                Open the dashboard <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 font-semibold hover:bg-cream-200">
                See features
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {["bg-mint-400","bg-sun-300","bg-iris-300","bg-rose-400","bg-sky-300"].map(c => (
                  <div key={c} className={`h-8 w-8 rounded-full border-2 border-background ${c}`} />
                ))}
              </div>
              <span><b className="text-foreground tabular">120,000+</b> people Myntring daily</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCard() {
  return (
    <div className="relative">
      <div className="absolute -top-6 -left-6 h-28 w-28 rounded-3xl bg-sun-300 rotate-6" />
      <div className="absolute -bottom-8 -right-4 h-32 w-32 rounded-full bg-iris-300/70" />
      <div className="relative rounded-[2rem] bg-mint-950 text-mint-50 p-6 shadow-2xl shadow-mint-900/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-mint-200/70">Total balance</div>
            <div className="font-display font-black text-4xl mt-1 tabular">$12,438.20</div>
          </div>
          <div className="rounded-full bg-mint-400 text-mint-950 px-3 py-1 text-xs font-bold tabular">+8.4%</div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            { l: "Mon", h: 35 }, { l: "Tue", h: 60 }, { l: "Wed", h: 45 },
            { l: "Thu", h: 80 }, { l: "Fri", h: 55 }, { l: "Sat", h: 92 },
          ].map((d, i) => (
            <div key={i} className="rounded-xl bg-mint-900/60 p-2 flex flex-col items-center justify-end h-24">
              <div className="w-full rounded-md bg-mint-400" style={{ height: `${d.h}%` }} />
              <div className="text-[10px] mt-1 text-mint-200/70">{d.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-2">
          {[
            { e: "🛒", n: "Whole Foods", c: "Groceries", a: "-$48.20", t: "text-rose-400" },
            { e: "💼", n: "Acme Payroll", c: "Income", a: "+$2,400.00", t: "text-mint-400" },
            { e: "☕", n: "Blue Bottle", c: "Coffee", a: "-$6.75", t: "text-rose-400" },
          ].map((r, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-mint-900/40 px-3 py-2">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-mint-800 grid place-items-center">{r.e}</div>
                <div>
                  <div className="text-sm font-semibold">{r.n}</div>
                  <div className="text-[11px] text-mint-200/70">{r.c}</div>
                </div>
              </div>
              <div className={`font-semibold tabular ${r.t}`}>{r.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Ticker() {
  const items = ["Bank-grade encryption", "No hidden fees", "Open banking", "FDIC insured partners", "256-bit security", "iOS & Android", "Free forever plan"];
  return (
    <div className="border-y border-border bg-cream-100 py-4 overflow-hidden">
      <div className="ticker-mask">
        <div className="flex gap-10 whitespace-nowrap animate-[scroll_30s_linear_infinite] font-display font-semibold text-cream-700">
          {[...items, ...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-500" /> {t}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-33.33%)}}`}</style>
    </div>
  );
}

function USPs() {
  const items = [
    { icon: ShieldCheck, t: "Private by default", d: "Your data never gets sold. End-to-end encrypted, always.", bg: "bg-iris-100", fg: "text-iris-700" },
    { icon: Zap, t: "Set up in 3 minutes", d: "Connect every account, see everything, instantly.", bg: "bg-sun-100", fg: "text-sun-700" },
    { icon: PiggyBank, t: "Auto-save magic", d: "Round-ups, rules, and smart pots that just work.", bg: "bg-mint-100", fg: "text-mint-700" },
    { icon: TrendingUp, t: "Grow with insight", d: "Trends, forecasts, and gentle nudges — no shame.", bg: "bg-rose-100", fg: "text-rose-600" },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="font-display font-black text-4xl md:text-5xl tracking-tight">A finance app that doesn't <span className="italic">lecture</span> you.</h2>
        <p className="mt-4 text-muted-foreground text-lg">Four reasons people switch to Myntr in their first week.</p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-3xl border border-border bg-card p-6 hover:-translate-y-1 transition">
            <div className={`h-12 w-12 rounded-2xl ${it.bg} ${it.fg} grid place-items-center`}>
              <it.icon className="h-6 w-6" />
            </div>
            <div className="mt-5 font-display font-bold text-xl">{it.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-[2rem] bg-iris-500 text-white p-8 md:p-10 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-iris-300/40" />
          <Wallet className="h-8 w-8" />
          <h3 className="mt-4 font-display font-black text-3xl md:text-4xl leading-tight">One wallet. Every account. Zero spreadsheets.</h3>
          <p className="mt-3 text-iris-100 max-w-md">Banks, cards, crypto, and cash — finally living in one place that's actually nice to open.</p>
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
            {["Chase","Amex","Apple","Venmo","Coinbase","Cash"].map(b => (
              <div key={b} className="rounded-xl bg-white/10 backdrop-blur px-3 py-3 text-center text-sm font-semibold">{b}</div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[2rem] bg-sun-300 text-cream-900 p-8 relative overflow-hidden">
            <Target className="h-8 w-8" />
            <h3 className="mt-4 font-display font-black text-2xl md:text-3xl">Goals that actually finish.</h3>
            <p className="mt-2 max-w-md text-sm">Visual progress bars, friendly reminders, automatic deposits. Buy that thing already.</p>
            <div className="mt-5 rounded-2xl bg-cream-50 p-4">
              <div className="flex justify-between text-sm font-semibold"><span>Iceland trip</span><span className="tabular">$1,820 / $3,000</span></div>
              <div className="mt-2 h-2 rounded-full bg-cream-300 overflow-hidden">
                <div className="h-full bg-mint-500" style={{width:"60%"}} />
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-mint-100 text-mint-900 p-8 relative overflow-hidden">
            <Receipt className="h-8 w-8" />
            <h3 className="mt-4 font-display font-black text-2xl md:text-3xl">Bills that never surprise you.</h3>
            <p className="mt-2 max-w-md text-sm">Subscriptions, rent, utilities — predicted weeks ahead with calendar view.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Create your space", d: "Sign up in seconds. No paperwork, no credit checks." },
    { n: "02", t: "Connect everything", d: "Link your accounts with bank-grade open banking." },
    { n: "03", t: "Live your life", d: "We'll do the math. You enjoy the upside." },
  ];
  return (
    <section id="how" className="bg-mint-950 text-mint-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <h2 className="font-display font-black text-4xl md:text-5xl max-w-xl">From chaos to calm in three steps.</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {steps.map(s => (
            <div key={s.n} className="rounded-3xl border border-mint-800 p-8 bg-mint-900/30">
              <div className="font-display font-black text-mint-400 text-5xl tabular">{s.n}</div>
              <div className="mt-4 font-display font-bold text-2xl">{s.t}</div>
              <p className="mt-2 text-mint-200/80">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { n: "Starter", p: "Free", d: "For tracking the basics.", f: ["Up to 2 accounts","Spending insights","Mobile + web"], cta: "Start free", v: "outline" },
    { n: "Plus", p: "$6", d: "For making real progress.", f: ["Unlimited accounts","Goals & pots","Bill forecasts","Round-up savings"], cta: "Go Plus", v: "primary", featured: true },
    { n: "Family", p: "$12", d: "For households of up to 6.", f: ["Everything in Plus","Shared spaces","Allowances","Priority support"], cta: "Get Family", v: "outline" },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="font-display font-black text-4xl md:text-5xl">Honest pricing. Always.</h2>
        <p className="mt-3 text-muted-foreground">Cancel anytime. No surprise fees. Ever.</p>
      </div>
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div key={t.n} className={`rounded-3xl p-8 border ${t.featured ? "bg-mint-950 text-mint-50 border-mint-950 scale-[1.02]" : "bg-card border-border"}`}>
            <div className="flex items-center justify-between">
              <div className="font-display font-bold text-xl">{t.n}</div>
              {t.featured && <span className="text-xs font-bold rounded-full bg-sun-300 text-mint-950 px-2 py-1">POPULAR</span>}
            </div>
            <div className="mt-4 font-display font-black text-5xl tabular">{t.p}<span className="text-base font-medium opacity-70">/mo</span></div>
            <p className={`mt-2 text-sm ${t.featured ? "text-mint-200/80" : "text-muted-foreground"}`}>{t.d}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {t.f.map(i => (
                <li key={i} className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${t.featured ? "bg-mint-400" : "bg-mint-500"}`} /> {i}
                </li>
              ))}
            </ul>
            <button className={`mt-8 w-full rounded-full px-4 py-3 font-semibold ${t.featured ? "bg-sun-300 text-mint-950 hover:bg-sun-400" : "bg-foreground text-background hover:opacity-90"}`}>{t.cta}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-8">
      <div className="rounded-[2.5rem] bg-sun-300 p-10 md:p-16 text-cream-900 relative overflow-hidden">
        <div className="absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-mint-500/80" />
        <div className="absolute top-6 right-10 h-8 w-8 rounded-full bg-iris-500" />
        <h2 className="font-display font-black text-4xl md:text-6xl max-w-2xl leading-[0.95]">Your money, in a better mood.</h2>
        <p className="mt-4 max-w-xl">Join 120,000 people who actually look forward to checking their finances.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/dashboard" className="rounded-full bg-mint-950 text-mint-100 px-6 py-3 font-semibold">Try the dashboard</Link>
          <a href="#pricing" className="rounded-full bg-white/70 px-6 py-3 font-semibold">See plans</a>
        </div>
      </div>
    </section>
  );
}
