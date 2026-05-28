import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import {
  ArrowUpRight, Sparkles, ShieldCheck, Wallet, Receipt, Target,
  CheckCircle2, Plane, Bike, Home, Coffee, ShoppingBag, Banknote,
  Lock, Eye, KeyRound, Building2, Users, Calendar, TrendingUp,
  ChevronDown, Quote, Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Myntr — Et budget der ved hvad du har tilbage" },
      { name: "description", content: "Forbind din bank med MitID. Få automatisk budget, kvitteringer matchet og spar op til dine drømme. Bygget i Danmark." },
      { property: "og:title", content: "Myntr — Flere myntr til dine drømme" },
      { property: "og:description", content: "Automatisk budget, dagligt råderum, og opsparing til drømme. Bygget af danskere, for danskere." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader />
      <Hero />
      <BankTicker />
      <DailyBudget />
      <Features />
      <DreamsSection />
      <InsightsSection />
      <SpiirSwitch />
      <PartnerSection />
      <Security />
      <Testimonial />
      <FAQ />
      <CTA />
      <SiteFooter />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" />
      <motion.div style={{ y, opacity }} className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-mint-300/40 blur-3xl" />
      <motion.div style={{ y }} className="absolute top-40 -left-32 h-[22rem] w-[22rem] rounded-full bg-sun-200/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-24 md:pt-20 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-mint-100 text-mint-800 px-3 py-1 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" /> Bankforbindelse via PSD2 · Bygget i Danmark
            </motion.span>

            <h1 className="mt-5 font-display font-black text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight">
              <AnimatedWords text="Et budget der" />
              <span className="block">
                <AnimatedWords text="ved hvad du har" delay={0.25} />
              </span>
              <span className="block">
                <motion.span
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
                  className="inline-block italic text-mint-700"
                >tilbage</motion.span>
                <motion.span
                  initial={{ scale: 0.6, rotate: -8, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                  className="inline-block bg-sun-300 px-2 ml-2 rounded-2xl"
                >.</motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-6 max-w-xl text-lg text-muted-foreground"
            >
              Forbind din bank med MitID. Få automatisk budget, kvitteringer matchet og opsparing til dine drømme — uden indtastning, uden regneark.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#venteliste" className="inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-6 py-3 font-semibold hover:bg-mint-900 transition">
                Skriv dig op gratis <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 font-semibold hover:bg-cream-200">
                Se demo-dashboard
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
              className="mt-8 flex items-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex -space-x-2">
                {["bg-mint-400","bg-sun-300","bg-iris-300","bg-rose-400","bg-sky-300"].map(c => (
                  <div key={c} className={`h-8 w-8 rounded-full border-2 border-background ${c}`} />
                ))}
              </div>
              <span>500.000 danskere mister Spiir 8. juni. <b className="text-foreground">Vi er klar.</b></span>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <BudgetCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="inline">
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.25em]"
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}

function BudgetCard() {
  const cats = [
    { l: "Mad", spent: 2100, total: 2800, c: "bg-mint-400" },
    { l: "Transport", spent: 620, total: 900, c: "bg-iris-300" },
    { l: "Børn", spent: 980, total: 1200, c: "bg-sun-300" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <motion.div
        animate={{ rotate: [0, 6, 0], y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -left-6 h-24 w-24 rounded-3xl bg-sun-300"
      />
      <motion.div
        animate={{ rotate: [0, -8, 0], y: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-iris-300/70"
      />

      <div className="relative rounded-[2rem] bg-card p-6 shadow-2xl shadow-mint-900/20 border border-border">
        <div className="flex items-center justify-between">
          <div className="font-display font-bold">Budget · maj</div>
          <div className="flex items-center gap-1">
            <span className="rounded-full bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-1">S</span>
            <span className="rounded-full bg-sky-100 text-sky-700 text-[10px] font-bold px-2 py-1">N</span>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {cats.map((c, i) => (
            <div key={c.l}>
              <div className="flex justify-between text-sm font-semibold">
                <span>{c.l}</span>
                <span className="tabular text-muted-foreground">{c.spent.toLocaleString("da-DK")} / {c.total.toLocaleString("da-DK")} kr</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-cream-200 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(c.spent / c.total) * 100}%` }}
                  transition={{ delay: 0.8 + i * 0.2, duration: 1.2, ease: "easeOut" }}
                  className={`h-full ${c.c} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-border flex items-end justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Tilbage denne måned</div>
            <div className="font-display font-black text-3xl tabular mt-1">ca. 1.100 kr</div>
          </div>
          <motion.span
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6, type: "spring" }}
            className="inline-flex items-center gap-1 rounded-full bg-mint-100 text-mint-800 text-xs font-bold px-2.5 py-1.5"
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> 3 kvitteringer matchet
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- BANK TICKER ---------- */
function BankTicker() {
  const banks = ["Danske Bank", "Nordea", "Jyske Bank", "Sydbank", "Lunar", "Spar Nord", "Arbejdernes Landsbank", "Sparekassen Bredebro", "MobilePay", "Coop Bank"];
  return (
    <div className="border-y border-border bg-cream-100 py-5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-3 text-xs uppercase tracking-widest text-muted-foreground text-center">
        Forbind alle dine danske banker
      </div>
      <div className="ticker-mask">
        <div className="flex gap-12 whitespace-nowrap animate-[scroll_30s_linear_infinite] font-display font-semibold text-cream-700">
          {[...banks, ...banks, ...banks].map((t, i) => (
            <span key={i} className="flex items-center gap-3 text-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-500" /> {t}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-33.33%)}}`}</style>
    </div>
  );
}

/* ---------- DAILY BUDGET / RÅDERUM ---------- */
function DailyBudget() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-mint-700">Få ro i maven</span>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl tracking-tight">
            Du ved altid <span className="italic">præcis</span> hvad du har.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-lg">
            Din bankapp viser kun hvad du har brugt. Myntr regner dit daglige råderum ud — automatisk, baseret på dit budget og kommende regninger.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Automatisk budget fra dine transaktioner",
              "Kommende regninger trækkes fra på forhånd",
              "Et tal: hvad du kan bruge i dag",
              "Ingen overraskelser den 25.",
            ].map(t => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-mint-500 mt-0.5 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-mint-300/40 via-transparent to-sun-300/40 blur-3xl" />
          <div className="relative rounded-[2rem] bg-mint-950 text-mint-50 p-8 shadow-2xl">
            <div className="text-xs uppercase tracking-widest text-mint-300/70">Dagligt råderum</div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display font-black text-7xl mt-2 tabular"
            >
              <CountUp from={0} to={342} inView={inView} /> kr
            </motion.div>
            <p className="mt-3 text-mint-200/80 text-sm">Du kan bruge dette i dag og stadig holde budgettet måneden ud.</p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { l: "Budget", v: "8.400" },
                { l: "Brugt", v: "5.180" },
                { l: "Kommer", v: "1.880" },
              ].map(s => (
                <div key={s.l} className="rounded-2xl bg-mint-900/50 p-3">
                  <div className="text-[10px] uppercase tracking-widest text-mint-300/70">{s.l}</div>
                  <div className="font-display font-bold text-lg tabular">{s.v} kr</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CountUp({ from, to, inView }: { from: number; to: number; inView: boolean }) {
  const [v, setV] = useState(from);
  if (inView && v !== to) {
    const start = performance.now();
    const dur = 1200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  return <span>{v.toLocaleString("da-DK")}</span>;
}

/* ---------- FEATURES GRID ---------- */
function Features() {
  const items = [
    { icon: Zap, t: "Automatisk budget", d: "Bygges fra dine transaktioner. Ingen manuel indtastning.", bg: "bg-mint-100", fg: "text-mint-700" },
    { icon: Receipt, t: "Kvitteringer matches", d: "Bilka-bonen splittes til Mad, Elektronik og mere.", bg: "bg-sun-100", fg: "text-sun-700" },
    { icon: Calendar, t: "Faste udgifter klar dag 1", d: "Streaming, fitness, mobil — alt indregnet på forhånd.", bg: "bg-iris-100", fg: "text-iris-700" },
    { icon: Users, t: "Fælles for par & familie", d: "I ser det samme overblik. På tværs af banker.", bg: "bg-rose-100", fg: "text-rose-600" },
    { icon: TrendingUp, t: "Personlige indsigter", d: "Konkrete råd der passer til netop din økonomi.", bg: "bg-sky-100", fg: "text-sky-700" },
    { icon: ShieldCheck, t: "PSD2 & MitID", d: "Kun læseadgang. Vi kan aldrig flytte dine penge.", bg: "bg-mint-100", fg: "text-mint-700" },
  ];
  return (
    <section id="funktioner" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-mint-700">Sådan klarer Myntr arbejdet</span>
        <h2 className="mt-3 font-display font-black text-4xl md:text-5xl tracking-tight">
          Du bruger tid på <span className="italic">beslutninger</span>, ikke indtastning.
        </h2>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-border bg-card p-6 transition"
          >
            <div className={`h-12 w-12 rounded-2xl ${it.bg} ${it.fg} grid place-items-center`}>
              <it.icon className="h-6 w-6" />
            </div>
            <div className="mt-5 font-display font-bold text-xl">{it.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- DREAMS ---------- */
function DreamsSection() {
  const dreams = [
    { icon: Plane, name: "Ferie til Kroatien", goal: 18000, saved: 11200, c: "bg-sky-300", date: "Jul 2026" },
    { icon: Bike, name: "Ny cykel til ungerne", goal: 6500, saved: 5200, c: "bg-sun-300", date: "Sep 2026" },
    { icon: Home, name: "Udbetaling til hus", goal: 250000, saved: 86000, c: "bg-iris-300", date: "Maj 2027" },
  ];
  return (
    <section id="droemme" className="bg-mint-950 text-mint-50 py-24 relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 h-64 w-64 rounded-full bg-iris-500/30 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-mint-300">Udlev dine drømme</span>
          <h2 className="mt-3 font-display font-black text-4xl md:text-6xl tracking-tight">
            Hvad ville du gøre, hvis du havde <span className="italic text-sun-300">råd</span>?
          </h2>
          <p className="mt-5 text-lg text-mint-200/90 max-w-xl">
            Navngiv din drøm. Sæt et beløb og en dato. Myntr viser dig præcis hvad der skal til hver måned.
            Drømmen er ikke abstrakt længere — den er en dato.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {dreams.map((d, i) => {
            const pct = Math.round((d.saved / d.goal) * 100);
            return (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl bg-mint-900/40 border border-mint-800 p-6 backdrop-blur"
              >
                <div className={`h-12 w-12 rounded-2xl ${d.c} text-mint-950 grid place-items-center`}>
                  <d.icon className="h-6 w-6" />
                </div>
                <div className="mt-5 font-display font-bold text-2xl">{d.name}</div>
                <div className="mt-1 text-sm text-mint-300">Mål: {d.date}</div>

                <div className="mt-5 flex justify-between text-sm tabular">
                  <span className="font-bold">{d.saved.toLocaleString("da-DK")} kr</span>
                  <span className="text-mint-300">af {d.goal.toLocaleString("da-DK")}</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-mint-950 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 1.2, ease: "easeOut" }}
                    className={`h-full ${d.c}`}
                  />
                </div>
                <div className="mt-3 text-right text-xs text-mint-300 tabular">{pct}%</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- INSIGHTS ---------- */
function InsightsSection() {
  const cats = [
    { icon: Coffee, l: "Take-away", v: 1420, c: "bg-rose-400" },
    { icon: ShoppingBag, l: "Dagligvarer", v: 4280, c: "bg-mint-400" },
    { icon: Banknote, l: "Abonnementer", v: 689, c: "bg-iris-300" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1"
        >
          <div className="rounded-[2rem] bg-card border border-border p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="font-display font-bold">Hvor går pengene hen?</div>
              <span className="text-xs text-muted-foreground">Maj</span>
            </div>
            <div className="mt-5 space-y-4">
              {cats.map((c, i) => (
                <div key={c.l} className="flex items-center gap-4">
                  <div className={`h-11 w-11 rounded-2xl ${c.c} text-mint-950 grid place-items-center`}>
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{c.l}</span>
                      <span className="tabular">{c.v.toLocaleString("da-DK")} kr</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-cream-200 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(c.v / 4500) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15, duration: 1, ease: "easeOut" }}
                        className={`h-full ${c.c}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-mint-100 text-mint-900 p-4 text-sm">
              <b>Tip fra Myntr:</b> Du bruger 42% mere på take-away end familier som jer. Smart at sætte en grænse?
            </div>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <span className="text-xs font-bold uppercase tracking-widest text-mint-700">Forstå din økonomi</span>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl tracking-tight">
            Konkrete råd til at spare de <span className="italic">rigtige</span> steder.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-lg">
            Myntr kategoriserer automatisk og fortæller dig hvor pengene faktisk går hen.
            Ikke en pegefinger — en hjælpende hånd.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Take-away","Dagligvarer","Abonnementer","Transport","Bleer","Forsikring"].map(t => (
              <span key={t} className="rounded-full bg-cream-200 text-cream-900 text-xs font-semibold px-3 py-1.5">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SPIIR SWITCH ---------- */
function SpiirSwitch() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-[2.5rem] bg-rose-100 p-10 md:p-14 relative overflow-hidden border border-rose-100"
      >
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-rose-400/30 blur-2xl" />
        <span className="inline-flex items-center gap-2 rounded-full bg-rose-500 text-white px-3 py-1 text-xs font-bold">
          Spiir lukker 8. juni 2026
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-5xl max-w-3xl">
          500.000 danskere mister deres budgetapp. <span className="italic">Vi er klar.</span>
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Myntr er bygget til at tage over. Du behøver ikke importere noget — vi bygger dit overblik fra dag ét. Ikke bare et alternativ. En opgradering.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#venteliste" className="rounded-full bg-mint-950 text-mint-100 px-6 py-3 font-semibold">Skift til Myntr nu</a>
          <a href="#faq" className="rounded-full bg-white px-6 py-3 font-semibold">Læs guiden</a>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- PARTNER ---------- */
function PartnerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-[2rem] bg-iris-500 text-white p-10 relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-iris-300/40" />
          <Users className="h-9 w-9" />
          <h3 className="mt-4 font-display font-black text-3xl md:text-4xl">Økonomi er bedre når I er to om det.</h3>
          <p className="mt-3 text-iris-100 max-w-md">
            Fælleskonti, dagligvarer, børneudgifter og drømme. Begge partnere ser det samme — uanset hvilken bank I er i.
          </p>
          <div className="mt-6 flex -space-x-3">
            {["A","M","S"].map((l, i) => (
              <div key={l} className={`h-12 w-12 rounded-full border-4 border-iris-500 grid place-items-center font-bold ${["bg-sun-300 text-iris-900","bg-mint-400 text-iris-900","bg-rose-400 text-white"][i]}`}>{l}</div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-[2rem] bg-sun-300 text-cream-900 p-10 relative overflow-hidden"
        >
          <Target className="h-9 w-9" />
          <h3 className="mt-4 font-display font-black text-3xl md:text-4xl">Faste udgifter regnet med dag 1.</h3>
          <p className="mt-3 max-w-md">
            Streaming, fitness, mobil. Det faste lægger sig automatisk i budgettet ud fra dine sidste måneder.
          </p>
          <div className="mt-6 space-y-2">
            {[
              { n: "Netflix", a: "14. maj", v: "119 kr", paid: true },
              { n: "Spotify", a: "11. maj", v: "119 kr", paid: false },
              { n: "Disney+", a: "18. maj", v: "89 kr", paid: false },
            ].map(s => (
              <div key={s.n} className="flex items-center justify-between rounded-xl bg-cream-50 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-mint-500" />
                  <div>
                    <div className="text-sm font-semibold">{s.n}</div>
                    <div className="text-[11px] text-muted-foreground">{s.a}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold tabular">{s.v}</span>
                  {s.paid ? <CheckCircle2 className="h-4 w-4 text-mint-600" /> : <span className="text-[10px] font-bold text-cream-700">VENTER</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- SECURITY ---------- */
function Security() {
  const items = [
    { icon: Building2, t: "Godkendt under PSD2", d: "Registreret hos Finanstilsynet under EU's PSD2-direktiv." },
    { icon: KeyRound, t: "Log ind med MitID", d: "Ingen adgangskoder deles med Myntr. Nogensinde." },
    { icon: Eye, t: "Kun læseadgang", d: "Vi kan se transaktioner. Vi kan aldrig flytte penge." },
    { icon: Lock, t: "Du bestemmer", d: "Tilbagekald adgangen når som helst. Vi mister den øjeblikkeligt." },
  ];
  return (
    <section id="sikkerhed" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-mint-700">Din sikkerhed er vores prioritet</span>
        <h2 className="mt-3 font-display font-black text-4xl md:text-5xl tracking-tight">
          Du er i <span className="italic">trygge hænder</span> hos Myntr.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Vi kobler os til dine bankkonti via Open Banking og MitID — samme sikkerhedsstandard din bank bruger.
        </p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl bg-mint-50 border border-mint-100 p-6"
          >
            <div className="h-12 w-12 rounded-2xl bg-mint-950 text-mint-300 grid place-items-center">
              <it.icon className="h-6 w-6" />
            </div>
            <div className="mt-5 font-display font-bold text-lg">{it.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- TESTIMONIAL ---------- */
function Testimonial() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[2.5rem] bg-card border border-border p-10 md:p-16 relative"
      >
        <Quote className="h-12 w-12 text-mint-300 absolute top-8 left-8" />
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-display text-2xl md:text-3xl leading-snug">
            "Jeg har selv oplevet, at hvis jeg ikke har noget konkret at spare op til, så bruger jeg pengene på ting, der ikke giver værdi.
            Myntr gør det nemt at spare op til de ting, jeg drømmer om."
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-full bg-iris-300 grid place-items-center font-bold text-iris-900">CT</div>
            <div className="text-left">
              <div className="font-semibold">Christopher Thorsell</div>
              <div className="text-sm text-muted-foreground">Co-founder, Myntr</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const qs = [
    { q: "Hvad er Myntr?", a: "Myntr er en dansk økonomiapp der automatisk bygger dit budget fra dine bankkonti, viser dit daglige råderum og hjælper dig med at spare op til drømme. Gratis at starte." },
    { q: "Er det sikkert at give Myntr adgang til min bank?", a: "Ja. Vi bruger Open Banking via PSD2 og MitID. Kun læseadgang — vi kan aldrig flytte penge eller foretage betalinger." },
    { q: "Hvilke banker understøtter I?", a: "Alle danske banker via Open Banking: Danske Bank, Nordea, Jyske Bank, Sydbank, Lunar og mange flere." },
    { q: "Kan min partner også se vores økonomi?", a: "Ja. Begge partnere ser familiens samlede økonomi i realtid — på tværs af banker." },
    { q: "Jeg brugte Spiir. Kan jeg skifte?", a: "Ja. Myntr er klar når Spiir lukker 8. juni 2026. Du behøver ikke importere gamle data — vi bygger overblikket automatisk fra dag ét." },
    { q: "Hvornår lancerer I?", a: "Meget snart. Skriv dig op på ventelisten og få direkte besked når vi åbner." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 sm:px-6 py-24">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-mint-700">FAQ</span>
        <h2 className="mt-3 font-display font-black text-4xl md:text-5xl">Sværgemål, klart svaret.</h2>
      </div>
      <div className="mt-10 space-y-3">
        {qs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="rounded-2xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-lg"
              >
                {item.q}
                <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 text-muted-foreground">{item.a}</div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="venteliste" className="mx-auto max-w-7xl px-4 sm:px-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[2.5rem] bg-mint-950 text-mint-50 p-10 md:p-16 relative overflow-hidden"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-gradient-to-br from-sun-300 via-mint-400 to-iris-300 opacity-30 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-900 text-mint-200 px-3 py-1 text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" /> Gratis i tidlig adgang
          </span>
          <h2 className="mt-5 font-display font-black text-4xl md:text-6xl leading-[0.95]">
            Dine drømme er ikke for store. <span className="italic text-sun-300">De mangler bare en plan.</span>
          </h2>
          <p className="mt-5 text-mint-200/90 text-lg">
            Hver tredje dansker lægger ikke budget. Det vil vi lave om på. Skriv dig op og få direkte besked når vi åbner.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg"
          >
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="din@email.dk"
              className="flex-1 rounded-full bg-mint-900/60 border border-mint-800 px-5 py-3.5 text-mint-50 placeholder:text-mint-300/60 focus:outline-none focus:ring-2 focus:ring-sun-300"
            />
            <button
              type="submit"
              className="rounded-full bg-sun-300 text-mint-950 px-6 py-3.5 font-semibold hover:bg-sun-400 transition"
            >
              {sent ? "Tak! 🎉" : "Skriv dig op"}
            </button>
          </form>
          <div className="mt-4 text-sm text-mint-300">Vi spammer dig ikke. Lover.</div>
        </div>
      </motion.div>
    </section>
  );
}
