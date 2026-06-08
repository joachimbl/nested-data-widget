import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  ArrowLeft, ArrowRight, Sparkles, Coffee, Pizza, Milk, Croissant, Flame, Target, PiggyBank,
} from "@/components/icon";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";

export const Route = createFileRoute("/wrapped")({
  head: () => ({
    meta: [
      { title: "Året i tal — Myntr Wrapped" },
      { name: "description", content: "Din økonomi som et Spotify Wrapped — funfacts, vaner og hvad du gik glip af." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Wrapped,
});

// ---------- mock data ----------
const monthly = [
  { m: "Jan", spent: 18420, saved: 1800 },
  { m: "Feb", spent: 16980, saved: 2400 },
  { m: "Mar", spent: 17240, saved: 2900 },
  { m: "Apr", spent: 14920, saved: 3100 },
  { m: "Maj", spent: 16100, saved: 2700 },
  { m: "Jun", spent: 19840, saved: 2200 },
  { m: "Jul", spent: 21200, saved: 1900 },
  { m: "Aug", spent: 18620, saved: 2800 },
  { m: "Sep", spent: 17110, saved: 3400 },
  { m: "Okt", spent: 14900, saved: 3700 },
  { m: "Nov", spent: 13800, saved: 4100 },
  { m: "Dec", spent: 13300, saved: 4200 },
];

const topMerchants = [
  { n: "Netto", v: 14820, x: 42 },
  { n: "Joe & The Juice", v: 4280, x: 56 },
  { n: "Wolt", v: 3960, x: 18 },
  { n: "DSB", v: 3120, x: 24 },
  { n: "Lagkagehuset", v: 2710, x: 31 },
];

// ---------- shell ----------
function Wrapped() {
  return (
    <div className="min-h-screen flex bg-mint-950 text-mint-50">
      <AppSidebar />
      <div className="flex-1 min-w-0 overflow-x-hidden pb-16 md:pb-0">
        <TopBar />
        <Slide bg="bg-mint-950">
          <Intro />
        </Slide>
        <Slide bg="bg-[#0a3a2c]">
          <BigNumber />
        </Slide>
        <Slide bg="bg-[#143d35]">
          <PizzaSwap />
        </Slide>
        <Slide bg="bg-[#0c2e26]">
          <CoffeeFact />
        </Slide>
        <Slide bg="bg-[#082d22]">
          <MonthlyChart />
        </Slide>
        <Slide bg="bg-[#143d35]">
          <TopMerchants />
        </Slide>
        <Slide bg="bg-[#0c2e26]">
          <MissedHints />
        </Slide>
        <Slide bg="bg-mint-950">
          <Outro />
        </Slide>
      </div>
      <AppBottomNav />
    </div>
  );
}

// ---------- shared bits ----------
function TopBar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3 bg-gradient-to-b from-mint-950/80 to-transparent backdrop-blur-sm">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-mint-100 text-sm font-semibold hover:text-sun-300 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Tilbage til dashboard
      </Link>
      <div className="flex items-center gap-2 text-mint-200 text-xs font-bold uppercase tracking-widest">
        <Sparkles className="h-3 w-3 text-sun-300" /> Året i tal · 2026
      </div>
    </header>
  );
}

function Slide({ children, bg }: { children: React.ReactNode; bg: string }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className={`min-h-dvh ${bg} relative overflow-hidden`}>
      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32 min-h-dvh flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

// ---------- 1. Intro ----------
function Intro() {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-mint-900/60 border border-mint-700 px-3 py-1 text-xs font-bold uppercase tracking-widest text-mint-200">
        <Sparkles className="h-3 w-3 text-sun-300" /> Myntr Wrapped · uge 22
      </div>
      <h1 className="mt-6 font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-[-0.04em] leading-[0.9]">
        Dit år i <span className="text-sun-300 italic">tal</span>.
      </h1>
      <p className="mt-6 text-mint-200/80 max-w-xl mx-auto text-lg">
        Scroll og se hvor dine penge gik hen — hvad du faktisk fik for dem, og hvad du gik glip af.
      </p>
      <div className="mt-10 inline-flex items-center gap-2 text-mint-200/60 text-xs font-semibold uppercase tracking-widest animate-bounce">
        Scroll ned ↓
      </div>
    </div>
  );
}

// ---------- 2. Big number ----------
function BigNumber() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.05]);
  return (
    <div ref={ref}>
      <div className="text-xs uppercase tracking-widest font-bold text-mint-300">I 2026 har du brugt</div>
      <motion.div
        style={{ scale }}
        className="font-display font-black text-[22vw] sm:text-[15vw] leading-[0.85] tracking-[-0.05em] text-sun-300 tabular-nums"
      >
        182.430<span className="text-mint-50">kr</span>
      </motion.div>
      <p className="mt-4 text-mint-200/80 max-w-md text-lg">
        Det er <span className="text-mint-50 font-bold">8% mindre</span> end sidste år.
        Det svarer cirka til <span className="text-sun-300 font-bold">19 weekendture til Berlin</span> eller
        <span className="text-sun-300 font-bold"> 2,3 nye køkkener</span>.
      </p>
    </div>
  );
}

// ---------- 3. Pizza swap ----------
function PizzaSwap() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <div className="text-xs uppercase tracking-widest font-bold text-mint-300 mb-3">Den store byttehandel</div>
        <h2 className="font-display font-black text-4xl sm:text-6xl leading-[0.95] tracking-[-0.03em]">
          Færre pizzaer.
          <br />
          <span className="text-sun-300">Mere skyr.</span>
        </h2>
        <p className="mt-5 text-mint-200/80 text-lg">
          Du bestilte <span className="text-mint-50 font-bold">65% mindre pizza</span> i år.
          Til gengæld blev du forelsket i skyr — <span className="text-mint-50 font-bold">+250%</span>.
        </p>
        <p className="mt-3 text-mint-200/60 text-sm">
          Hvis du bytter har sparet dig ~<span className="font-bold text-sun-300 tabular-nums">3.840 kr</span> i år.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <SwapCard icon={<Pizza className="h-8 w-8" />} label="Pizza" before="540" after="189" tone="down" />
        <SwapCard icon={<Milk className="h-8 w-8" />} label="Skyr" before="8" after="28" tone="up" unit="bægre" />
      </div>
    </div>
  );
}

function SwapCard({
  icon, label, before, after, tone, unit = "kr/md",
}: { icon: React.ReactNode; label: string; before: string; after: string; tone: "up" | "down"; unit?: string }) {
  return (
    <div className={`rounded-3xl p-5 border ${tone === "down" ? "bg-rose-500/15 border-rose-400/30" : "bg-sun-300/15 border-sun-300/30"}`}>
      <div className={tone === "down" ? "text-rose-100" : "text-sun-300"}>{icon}</div>
      <div className="mt-3 font-display font-bold text-xl">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-sans font-bold text-3xl tabular-nums">{after}</span>
        <span className="text-mint-200/60 line-through tabular-nums text-sm">{before}</span>
      </div>
      <div className="text-[11px] text-mint-200/60 uppercase tracking-widest mt-1">{unit}</div>
    </div>
  );
}

// ---------- 4. Coffee fact ----------
function CoffeeFact() {
  return (
    <div className="text-center">
      <Coffee className="h-16 w-16 mx-auto text-sun-300" />
      <h2 className="mt-5 font-display font-black text-4xl sm:text-6xl leading-[1] tracking-[-0.03em]">
        Du købte <span className="text-sun-300 tabular-nums">428</span> kopper kaffe ude.
      </h2>
      <p className="mt-5 text-mint-200/80 text-lg max-w-xl mx-auto">
        Stillet på række ville koppene nå fra Rådhuspladsen til <span className="text-mint-50 font-bold">Vesterport Station</span>.
        Det er <span className="text-sun-300 font-bold tabular-nums">6.420 kr</span> — eller{" "}
        <span className="text-mint-50 font-bold">2,5 Roskilde-billetter</span>.
      </p>
      <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-mint-900/60 border border-mint-700 px-4 py-2">
        <Flame className="h-4 w-4 text-sun-300" />
        <span className="text-sm font-semibold text-mint-100">Du er top 12% blandt danske Myntr-brugere ☕</span>
      </div>
    </div>
  );
}

// ---------- 5. Monthly chart ----------
function MonthlyChart() {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest font-bold text-mint-300">Måned for måned</div>
      <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1] tracking-[-0.03em] mt-2">
        Du landede <span className="text-sun-300">blødere</span> efter sommerferien.
      </h2>
      <p className="mt-3 text-mint-200/80 max-w-2xl">
        Juli var den dyreste måned. Til gengæld blev efteråret det billigste — og du nåede din højeste opsparingsrate i december.
      </p>
      <div className="mt-8 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#0e5740" vertical={false} />
            <XAxis dataKey="m" tickLine={false} axisLine={false} stroke="#99ffcf" fontSize={11} />
            <YAxis tickLine={false} axisLine={false} stroke="#99ffcf" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip
              contentStyle={{ background: "#022c22", border: "1px solid #047857", borderRadius: 12, color: "#e5fff3", fontFamily: "Hyperlegible Sans" }}
              formatter={(v: any, n: any) => [`${v.toLocaleString("da-DK")} kr`, n === "spent" ? "Brugt" : "Sparet"]}
            />
            <Bar dataKey="spent" name="spent" fill="#fcd34d" radius={[8, 8, 0, 0]} />
            <Bar dataKey="saved" name="saved" fill="#33ffa0" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ---------- 6. Top merchants ----------
function TopMerchants() {
  const max = Math.max(...topMerchants.map((m) => m.v));
  return (
    <div>
      <div className="text-xs uppercase tracking-widest font-bold text-mint-300">Dine top 5</div>
      <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1] tracking-[-0.03em] mt-2">
        Stederne der fik <span className="text-sun-300">flest af dine penge</span>.
      </h2>
      <ul className="mt-8 space-y-4">
        {topMerchants.map((m, i) => (
          <li key={m.n} className="grid grid-cols-[28px_1fr_auto] items-center gap-4">
            <span className="font-display font-black text-2xl text-sun-300 tabular-nums">{i + 1}</span>
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display font-bold text-xl">{m.n}</span>
                <span className="text-xs text-mint-200/70 tabular-nums">{m.x} besøg</span>
              </div>
              <div className="mt-1.5 h-2 bg-mint-900 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(m.v / max) * 100}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.1, delay: i * 0.1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-mint-500 to-sun-300"
                />
              </div>
            </div>
            <span className="font-sans font-bold tabular-nums">{m.v.toLocaleString("da-DK")} kr</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- 7. Missed hints ----------
function MissedHints() {
  const items = [
    {
      icon: <Target className="h-5 w-5" />,
      title: "Du sprang over dit Berlin-mål i marts",
      detail: "Du var 720 kr fra at booke. Et par take-aways mere — og turen var i hus.",
      cost: "−720 kr",
    },
    {
      icon: <Croissant className="h-5 w-5" />,
      title: "Søndags-bageriet stjal weekendbudgettet",
      detail: "11 søndage i træk = 410 kr/md. Det er en månedlig Spotify Premium × 3.",
      cost: "+4.510 kr",
    },
    {
      icon: <PiggyBank className="h-5 w-5" />,
      title: "Du missede 'pay yourself first' i 4 måneder",
      detail: "Auto-opsparing var slået fra fra juni til september. Du gik glip af ca. 6.800 kr i opsparing.",
      cost: "−6.800 kr",
    },
    {
      icon: <Flame className="h-5 w-5" />,
      title: "Streaming på autopilot",
      detail: "Disney+ er ikke åbnet i 4 måneder. Spar dem og brug pengene på noget du faktisk bruger.",
      cost: "−316 kr",
    },
  ];
  return (
    <div>
      <div className="text-xs uppercase tracking-widest font-bold text-rose-100">Det du gik glip af</div>
      <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1] tracking-[-0.03em] mt-2">
        Små lækager. <span className="text-sun-300">Store muligheder.</span>
      </h2>
      <p className="mt-3 text-mint-200/80 max-w-2xl">
        Ikke for at skamme. For at vise hvor små justeringer ville have gjort størst forskel i år.
      </p>
      <ul className="mt-8 grid sm:grid-cols-2 gap-3">
        {items.map((it, i) => (
          <motion.li
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl bg-mint-900/50 border border-mint-700/50 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="h-9 w-9 rounded-xl bg-rose-500/15 text-rose-100 grid place-items-center">{it.icon}</span>
              <span className="text-xs font-bold tabular-nums bg-rose-500/15 text-rose-100 rounded-full px-2.5 py-1">
                {it.cost}
              </span>
            </div>
            <div className="mt-3 font-display font-bold text-lg leading-snug">{it.title}</div>
            <p className="mt-1.5 text-sm text-mint-200/80 leading-snug">{it.detail}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

// ---------- 8. Outro ----------
function Outro() {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-mint-900/60 border border-mint-700 px-3 py-1 text-xs font-bold uppercase tracking-widest text-mint-200">
        <Sparkles className="h-3 w-3 text-sun-300" /> Det er kun maj
      </div>
      <h2 className="mt-6 font-display font-black text-4xl sm:text-6xl leading-[1] tracking-[-0.03em]">
        Resten af året er <span className="italic text-sun-300">stadig dit</span>.
      </h2>
      <p className="mt-5 text-mint-200/80 max-w-xl mx-auto text-lg">
        Læg en plan i Myntr — fra Berlin-tur til buffer. Vi minder dig om det, så du ikke glemmer det igen.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 rounded-full bg-sun-300 text-mint-950 px-6 py-3 text-sm font-bold hover:bg-sun-200 transition-colors"
        >
          Tilbage til dashboard <ArrowRight className="h-4 w-4" />
        </Link>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-mint-700 text-mint-100 px-6 py-3 text-sm font-bold hover:bg-mint-900 transition-colors"
        >
          Del mit Wrapped
        </button>
      </div>
      <p className="mt-12 text-xs text-mint-200/40">Tal er eksempel-data — ikke ægte forbrug.</p>
    </div>
  );
}

// silence unused import lint if helper not used
void AreaChart; void Area;
