import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CoffeeToGo, ShieldKey, SecurityCheck, Locked, X, Sparkles } from "@/components/icon";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

import heroCouple from "@/assets/hero-couple.jpg";
import phoneRaaderum from "@/assets/phone-raaderum.png";
import droemmeCouple from "@/assets/droemme-couple.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Spar op uden at mærke det. Myntr gør arbejdet for dig." },
      {
        name: "description",
        content:
          "Myntr er den danske finans-app der automatisk bygger dit budget fra dine transaktioner, viser dit daglige råderum og sætter penge til side — helt uden du mærker det.",
      },
      { property: "og:title", content: "Spar op uden at mærke det. Myntr gør arbejdet for dig." },
      {
        property: "og:description",
        content: "Automatisk budget, dagligt råderum og opsparing uden besvær.",
      },
    ],
  }),
  component: LandingPage,
});

/* -------------------- helpers -------------------- */

function AnimatedWords({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.18em] -mb-[0.18em]"
        >
          <span
            className="inline-block animate-[wordup_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
            style={{ animationDelay: `${delay + i * 0.06}s` }}
          >
            {w}
          </span>
        </span>
      ))}
      <style>{`@keyframes wordup{from{transform:translateY(110%)}to{transform:translateY(0)}}`}</style>
    </span>
  );
}



function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            started = true;
            const t0 = performance.now();
            const tick = (now: number) => {
              const p = Math.min(1, (now - t0) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(to * eased));
              if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className="tabular">
      {val.toLocaleString("da-DK")}
      {suffix}
    </span>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

/* -------------------- sections -------------------- */

const HERO_SLIDES = [
  {
    eyebrow: "Automatisk opsparing · 2026",
    title: ["Spar op uden", "at mærke det."],
    sub: "Myntr bygger dit budget af dine transaktioner, viser dit råderum og sætter penge til side — helt automatisk.",
    cta: "Skriv mig op",
  },
  {
    eyebrow: "Spiir lukker — vi er klar",
    title: ["Skift til Myntr på", "to minutter"],
    sub: "Importér dine kategorier, hold dine vaner og fortsæt hvor du slap. Vi gør resten.",
    cta: "Start",
  },
  {
    eyebrow: "Til par og familier",
    title: ["Delt økonomi,", "uden besvær"],
    sub: "Se hinandens forbrug i realtid. Del faste udgifter. Spar op sammen.",
    cta: "Inviter din partner",
  },
];

function Hero() {
  const [idx, setIdx] = useState(0);
  const slide = HERO_SLIDES[idx];

  // gentle parallax on hero image
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section className="pt-24 pb-12 px-3 md:px-6 max-w-[1400px] mx-auto">
      <div
        ref={ref}
        className="relative h-[72vh] min-h-[520px] max-h-[720px] rounded-[40px] md:rounded-[56px] overflow-hidden bg-mint-950 shadow-[0_30px_80px_-30px_rgba(2,44,34,0.5)]"
      >
        <motion.img
          src={heroCouple}
          alt="Glade danskere bruger Myntr i deres hjem"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ y, scale }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-mint-950/90 via-mint-950/40 to-mint-950/30" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-mint-950/70 via-transparent to-transparent" />

        <div className="relative z-20 h-full flex flex-col justify-end p-8 md:p-12 lg:p-16">
          <motion.div
            key={slide.eyebrow}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex w-fit items-center gap-2 bg-white/10 backdrop-blur-md text-cream-50 px-4 py-2 rounded-full text-xs font-bold tracking-[0.18em] uppercase mb-8 border border-white/15"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-pulse" />
            {slide.eyebrow}
          </motion.div>

          <h1
            key={slide.title.join("-")}
            className="text-cream-50 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-[-0.035em] leading-[0.85] mb-8 max-w-5xl"
          >
            <div>
              <AnimatedWords text={slide.title[0]} />
            </div>
            <div>
              <AnimatedWords text={slide.title[1]} delay={0.15} />
            </div>
          </h1>

          <motion.p
            key={slide.sub}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-cream-50/85 text-lg md:text-2xl mb-10 max-w-xl leading-relaxed"
          >
            {slide.sub}
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#venteliste"
              className="bg-mint-500 hover:bg-mint-400 text-mint-950 px-6 md:px-7 py-3 md:py-3.5 rounded-full font-bold text-sm md:text-base transition-all hover:scale-[1.03] active:scale-95 shadow-lg shadow-mint-500/20 bg-yellow-400"
            >
              {slide.cta}
            </a>
            <a
              href="#raaderum"
              className="border border-cream-50/30 backdrop-blur-md text-cream-50 px-6 md:px-7 py-3 md:py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-white/10 transition-colors"
            >
              Se hvordan
            </a>
          </motion.div>
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-8 md:bottom-12 right-8 md:right-12 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="w-11 h-11 border border-white/40 rounded-full flex items-center justify-center text-cream-50 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-50 focus-visible:ring-offset-2 focus-visible:ring-offset-mint-950"
            aria-label="Forrige slide"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex gap-1" role="tablist" aria-label="Vælg slide">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-current={i === idx ? "true" : undefined}
                onClick={() => setIdx(i)}
                className="group inline-flex h-11 w-7 items-center justify-center focus-visible:outline-none"
                aria-label={`Slide ${i + 1} af ${HERO_SLIDES.length}: ${s.eyebrow}`}
              >
                <span
                  className={`block h-2 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-cream-50 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-mint-950 ${
                    i === idx ? "w-6 bg-cream-50" : "w-2 bg-cream-50/50 group-hover:bg-cream-50/80"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % HERO_SLIDES.length)}
            className="w-11 h-11 border border-white/40 rounded-full flex items-center justify-center text-cream-50 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-50 focus-visible:ring-offset-2 focus-visible:ring-offset-mint-950"
            aria-label="Næste slide"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const banks = ["Nordea", "Danske Bank", "Jyske Bank", "Sydbank", "Lunar", "Spar Nord", "Arbejdernes", "MobilePay"];
  return (
    <div className="py-14 px-4 border-b border-mint-950/5">
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-mint-950/65 text-center mb-8">
        Forbundet til alle danske banker
      </p>
      <div className="ticker-mask overflow-hidden" aria-hidden="true">
        <div className="flex gap-16 animate-[ticker_30s_linear_infinite] w-fit">
          {[...banks, ...banks].map((b, i) => (
            <span
              key={i}
              className="font-display font-black text-xl md:text-2xl tracking-tight text-mint-950/55 whitespace-nowrap"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

function Raaderum() {
  return (
    <section id="raaderum" className="bg-mint-950 text-cream-50 py-20 md:py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div {...fadeUp}>
          <div className="inline-flex items-center gap-2 text-mint-300 text-xs font-bold uppercase tracking-[0.25em] mb-8">
            <span className="w-6 h-px bg-mint-300" />
            Dagligt råderum
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-[-0.04em] leading-[0.88] mb-10">
            Du ved altid <span className="italic text-mint-400">præcis</span> hvad du har.
          </h2>
          <p className="text-base md:text-lg text-cream-50/70 leading-relaxed max-w-lg mb-10">
            Din bankapp viser kun hvad du har brugt. Myntr regner dit daglige råderum ud — automatisk.
          </p>
          <ul className="space-y-4">
            {[
              "Automatisk budget fra dine transaktioner",
              "Kommende regninger trækkes fra på forhånd",
              "Et tal: hvad du kan bruge i dag",
              "Ingen overraskelser den 25.",
            ].map((t) => (
              <li key={t} className="flex items-center gap-4 text-lg font-bold">
                <div className="w-6 h-6 rounded-full bg-mint-500 flex items-center justify-center text-mint-950 text-sm">
                  ✓
                </div>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          <div className="absolute inset-0 bg-mint-500/15 blur-[120px] rounded-full" />
          <img
            src={phoneRaaderum}
            alt="Myntr app der viser dagligt råderum"
            width={500}
            height={1000}
            loading="lazy"
            className="relative z-10 w-full max-w-[380px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Droemme() {
  const dreams = [
    {
      name: "Bryllupsrejse til Japan",
      emoji: "🌸",
      goal: 42000,
      saved: 28400,
      bar: "bg-sun-300",
      ring: "ring-sun-300/40",
      people: [
        { initials: "AS", name: "Anna", color: "bg-sun-300 text-mint-950", contrib: 14200 },
        { initials: "MK", name: "Mikkel", color: "bg-mint-400 text-mint-950", contrib: 14200 },
      ],
      note: "Anna & Mikkel · 7 mdr tilbage",
    },
    {
      name: "Sommerhus med vennerne",
      emoji: "🏖️",
      goal: 60000,
      saved: 22500,
      bar: "bg-mint-400",
      ring: "ring-mint-400/40",
      people: [
        { initials: "JN", name: "Jonas", color: "bg-rose-400 text-cream-50", contrib: 6200 },
        { initials: "LR", name: "Liv", color: "bg-iris-300 text-mint-950", contrib: 5800 },
        { initials: "TB", name: "Theis", color: "bg-sun-300 text-mint-950", contrib: 5500 },
        { initials: "FH", name: "Frida", color: "bg-mint-400 text-mint-950", contrib: 5000 },
      ],
      note: "4 venner sparer sammen",
    },
    {
      name: "Cykel til Vigga",
      emoji: "🚲",
      goal: 4500,
      saved: 3200,
      bar: "bg-rose-400",
      ring: "ring-rose-400/40",
      people: [
        { initials: "MA", name: "Mor", color: "bg-mint-400 text-mint-950", contrib: 1600 },
        { initials: "FA", name: "Far", color: "bg-sun-300 text-mint-950", contrib: 1200 },
        { initials: "MO", name: "Mormor", color: "bg-iris-300 text-mint-950", contrib: 400 },
      ],
      note: "Til Viggas 6-års fødselsdag",
    },
  ];
  return (
    <section id="droemme" className="relative isolate bg-iris-500 text-cream-50 py-20 md:py-28 px-6 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <img
          src={droemmeCouple}
          alt=""
          width={1600}
          height={1024}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-iris-500/70 via-iris-500/55 to-iris-500/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-iris-500 via-iris-500/50 to-transparent" />
      </div>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <motion.div {...fadeUp} className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-2 text-sun-300 text-xs font-bold uppercase tracking-[0.25em] mb-8">
            <span className="w-6 h-px bg-sun-300" />
            Fælles drømme
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-[-0.04em] leading-[0.88] mb-8">
            Drømme bliver større når <span className="italic text-sun-300">vi er flere.</span>
          </h2>
          <p className="text-base md:text-lg text-cream-50/80 leading-relaxed max-w-lg mb-8">
            Inviter kæresten, vennerne eller familien ind i en fælles opsparing. Alle bidrager i deres eget tempo — alle ser fremskridtet.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {["AS", "MK", "JN", "LR"].map((i, n) => (
                <div
                  key={i}
                  className={`h-9 w-9 rounded-full ring-2 ring-iris-500 grid place-items-center text-[11px] font-black ${
                    ["bg-sun-300 text-mint-950", "bg-mint-400 text-mint-950", "bg-rose-400 text-cream-50", "bg-iris-300 text-mint-950"][n]
                  }`}
                >
                  {i}
                </div>
              ))}
            </div>
            <span className="text-sm text-cream-50/70">
              <span className="font-bold text-cream-50">2.300+</span> fælles opsparinger i gang
            </span>
          </div>
        </motion.div>

        <div className="lg:col-span-7 space-y-3">
          {dreams.map((d, idx) => {
            const pct = Math.round((d.saved / d.goal) * 100);
            return (
              <motion.article
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.06 }}
                className={`relative bg-white/[0.07] backdrop-blur-sm rounded-2xl p-4 border border-white/10 ring-1 ${d.ring}`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center text-lg flex-shrink-0">
                    {d.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-black text-base md:text-lg leading-tight truncate">{d.name}</h3>
                    <div className="text-[10px] text-cream-50/60 mt-0.5 font-semibold uppercase tracking-wider truncate">
                      {d.note}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-sans font-black text-lg tabular-nums leading-none">
                      {pct}%
                    </div>
                    <div className="text-[9px] text-cream-50/60 mt-0.5 font-semibold uppercase tracking-wider">
                      nået
                    </div>
                  </div>
                </div>

                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-3 mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 + idx * 0.06 }}
                    className={`h-full ${d.bar}`}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 text-xs">
                  <div className="tabular-nums">
                    <span className="font-bold">{d.saved.toLocaleString("da-DK")} kr</span>
                    <span className="text-cream-50/60"> / {d.goal.toLocaleString("da-DK")} kr</span>
                  </div>
                  <ul className="flex items-center -space-x-1.5">
                    {d.people.map((p) => (
                      <li
                        key={p.name}
                        title={`${p.name} +${p.contrib.toLocaleString("da-DK")} kr`}
                        className={`h-6 w-6 rounded-full ring-2 ring-iris-500 grid place-items-center text-[9px] font-black ${p.color}`}
                      >
                        {p.initials}
                      </li>
                    ))}
                    <li className="h-6 w-6 rounded-full ring-2 ring-iris-500 border border-dashed border-cream-50/40 text-cream-50/60 grid place-items-center text-xs">
                      +
                    </li>
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}



function Numbers() {
  return (
    <section className="bg-cream-50 py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2 {...fadeUp} className="text-3xl md:text-5xl lg:text-6xl font-display font-black tracking-[-0.03em] leading-[0.9] mb-20 max-w-4xl">
          Tal du kan <span className="italic text-mint-500">stole på.</span>
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: 12400, suffix: "+", label: "Danskere på ventelisten" },
            { n: 2350, suffix: " kr", label: "Sparet i gennemsnit pr. måned" },
            { n: 100, suffix: "%", label: "Forbundet via Open Banking" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-t-2 border-mint-950 pt-6"
            >
              <div className="font-sans font-bold text-5xl md:text-6xl tracking-[-0.03em] tabular-nums mb-3">
                <CountUp to={s.n} suffix={s.suffix} />
              </div>
              <p className="text-mint-950/70 font-bold">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sikkerhed() {
  const badges = [
    {
      icon: ShieldKey,
      label: "MitID-godkendt",
      code: "MITID · DK",
      desc: "Du logger ind med MitID. Vi ser aldrig dit kodeord — kun en signeret godkendelse fra din bank.",
    },
    {
      icon: SecurityCheck,
      label: "PSD2-registreret",
      code: "PSD2 · EU 2015/2366",
      desc: "Reguleret af Finanstilsynet under EU's betalingsdirektiv. Kun læseadgang — vi kan ikke flytte penge.",
    },
    {
      icon: Locked,
      label: "Aldrig solgt data",
      code: "AES-256 · GDPR",
      desc: "Dine transaktioner krypteres end-to-end og forlader aldrig Myntr. Ingen annoncører, ingen tredjeparter.",
    },
  ];
  return (
    <section
      id="sikkerhed"
      className="relative overflow-hidden bg-mint-950 text-cream-50 py-20 md:py-28 px-6"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 0%, rgba(94,234,212,0.08), transparent 50%), radial-gradient(circle at 80% 100%, rgba(94,234,212,0.06), transparent 55%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "auto, auto, 44px 44px, 44px 44px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp} className="text-center">
          <div className="inline-flex items-center gap-2 text-mint-400 text-xs font-bold uppercase tracking-[0.25em] mb-8">
            <span className="w-6 h-px bg-mint-400" />
            Sikkerhed
            <span className="w-6 h-px bg-mint-400" />
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-black tracking-[-0.03em] leading-[0.9] mb-8">
            Du er i <span className="italic text-mint-400">trygge hænder</span> hos Myntr.
          </h2>
          <p className="text-base md:text-lg text-cream-50/70 max-w-2xl mx-auto mb-14 leading-relaxed">
            Vi kobler os til din bankkonto via Open Banking og MitID — samme sikkerhedsstandard som din bank bruger.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-4">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative rounded-2xl border border-mint-400/20 bg-mint-950/60 backdrop-blur-sm p-6 flex flex-col gap-4 text-left"
              >
                <div className="flex items-start justify-between">
                  <div className="h-12 w-12 rounded-xl bg-mint-400/10 border border-mint-400/30 flex items-center justify-center text-mint-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-mint-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-mint-400 opacity-60 animate-ping" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-mint-400" />
                    </span>
                    Aktiv
                  </div>
                </div>
                <div>
                  <div className="font-display font-black text-lg leading-tight">{b.label}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-mint-400/70 mt-1">
                    {b.code}
                  </div>
                </div>
                <p className="text-sm text-cream-50/65 leading-relaxed">{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-cream-50/40">
          <span>Finanstilsynet · DK</span>
          <span className="w-1 h-1 rounded-full bg-cream-50/30" />
          <span>ISO 27001-praksis</span>
          <span className="w-1 h-1 rounded-full bg-cream-50/30" />
          <span>TLS 1.3</span>
          <span className="w-1 h-1 rounded-full bg-cream-50/30" />
          <span>Hostet i EU</span>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "Hvad er Myntr?",
      a: "Myntr er en dansk økonomi-app der automatisk bygger dit budget fra dine transaktioner, viser dit daglige råderum og hjælper dig med at spare op til dine drømme. Gratis at starte.",
    },
    {
      q: "Er det sikkert at give Myntr adgang til min bank?",
      a: "Ja. Vi bruger Open Banking (PSD2) og MitID. Vi gemmer aldrig dine login-oplysninger og sælger aldrig dine data videre.",
    },
    { q: "Hvilke banker understøtter I?", a: "Vi understøtter alle danske banker via PSD2 — inkl. Danske Bank, Nordea, Jyske Bank, Sydbank, Lunar, Spar Nord m.fl." },
    { q: "Kan min partner også se vores økonomi?", a: "Ja. Du kan invitere din partner til fælles budgetter og opsparingsmål, mens private konti forbliver private." },
    { q: "Jeg bruger Spiir. Kan jeg skifte?", a: "Ja. Vi har bygget Myntr til at føles velkendt for Spiir-brugere. Du kan skifte på under to minutter." },
    { q: "Hvornår lancerer I?", a: "Vi åbner gradvist for ventelisten i løbet af 2026. Skriv dig op for at få besked først." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream-50 py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2 {...fadeUp} className="text-3xl md:text-5xl font-display font-black mb-16 text-center tracking-[-0.03em]">
          Spørgsmål, <span className="italic text-mint-500">klare svar.</span>
        </motion.h2>
        <div className="space-y-3">
          {items.map((it, i) => (
            <div
              key={it.q}
              className={`bg-white rounded-3xl border transition-all ${open === i ? "border-mint-500 shadow-[0_10px_30px_-15px_rgba(16,185,129,0.4)]" : "border-mint-950/5"}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-6 md:p-8 flex justify-between items-center text-left"
              >
                <h3 className="text-lg md:text-xl font-bold pr-4">{it.q}</h3>
                <span className={`text-3xl font-light text-mint-500 transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 md:px-8 pb-6 md:pb-8 text-mint-950/70 leading-relaxed">{it.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="venteliste" className="bg-mint-950 py-20 md:py-28 px-6 relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-iris-500/20 blur-[140px] rounded-full" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-sun-300/10 blur-[140px] rounded-full" />

      <div className="max-w-5xl mx-auto text-center relative">
        <motion.h2
          {...fadeUp}
          className="text-cream-50 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-[-0.035em] leading-[0.85] mb-12"
        >
          Klar til at få <br />
          <span className="text-mint-400 italic">ro i maven?</span>
        </motion.h2>
        <motion.p
          {...fadeUp}
          className="text-cream-50/70 text-base md:text-lg mb-10 max-w-xl mx-auto"
        >
          Skriv dig op til ventelisten — vi sender en invitation, så snart der er plads.
        </motion.p>

        {submitted ? (
          <div className="bg-mint-500/10 border border-mint-500/30 text-mint-300 rounded-full px-8 py-5 max-w-md mx-auto font-bold">
            Tak! Vi sender dig en invitation snart 💚
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSubmitted(true);
            }}
            className="flex flex-col md:flex-row gap-3 max-w-xl mx-auto"
          >
            <label htmlFor="venteliste-email" className="sr-only">Din e-mail</label>
            <input
              id="venteliste-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Din e-mail"
              className="flex-1 bg-white/10 border border-white/25 text-cream-50 placeholder:text-cream-50/65 rounded-full px-8 py-5 text-lg outline-none focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:border-mint-400 transition-colors"
            />
            <button
              type="submit"
              className="bg-mint-500 hover:bg-mint-400 text-mint-950 px-7 py-3.5 rounded-full font-bold text-base transition-all hover:scale-[1.03] active:scale-95 shadow-lg shadow-mint-500/20"
            >
              Bliv inviteret
            </button>
          </form>
        )}

        <p className="text-cream-50/65 mt-14 text-xs font-bold tracking-[0.25em] uppercase">
          Gratis · Ingen kortoplysninger · Afmeld når du vil
        </p>
      </div>
    </section>
  );
}

/* -------------------- page -------------------- */

/* -------------------- Kvittering scroll-splitter -------------------- */

type ReceiptItem = {
  n: string;
  kr: number;
  cat: "Mejeri" | "Frugt & grønt" | "Slik" | "Brød" | "Drikkevarer" | "Husholdning";
  emoji: string;
};

const receiptItems: ReceiptItem[] = [
  { n: "Arla Letmælk 1L",     kr: 13, cat: "Mejeri",        emoji: "🥛" },
  { n: "Skyr Vanilje 1L",     kr: 25, cat: "Mejeri",        emoji: "🥛" },
  { n: "Bananer 1 kg",        kr: 18, cat: "Frugt & grønt", emoji: "🍌" },
  { n: "Æbler Royal Gala",    kr: 22, cat: "Frugt & grønt", emoji: "🍎" },
  { n: "Agurk",               kr:  9, cat: "Frugt & grønt", emoji: "🥒" },
  { n: "Haribo Mix 375g",     kr: 35, cat: "Slik",          emoji: "🍬" },
  { n: "Toms Skildpadder",    kr: 28, cat: "Slik",          emoji: "🍫" },
  { n: "Rugbrød",             kr: 24, cat: "Brød",          emoji: "🍞" },
  { n: "Boller 6-pak",        kr: 18, cat: "Brød",          emoji: "🥐" },
  { n: "Cocio 0,5L",          kr: 14, cat: "Drikkevarer",   emoji: "🥤" },
  { n: "Sodavand 1,5L",       kr: 22, cat: "Drikkevarer",   emoji: "🧃" },
  { n: "Opvasketabs",         kr: 45, cat: "Husholdning",   emoji: "🧼" },
];

const categories: { name: ReceiptItem["cat"]; emoji: string; color: string; bar: string; ring: string }[] = [
  { name: "Mejeri",        emoji: "🥛", color: "bg-cream-50",  bar: "bg-mint-500",  ring: "ring-mint-500/30" },
  { name: "Frugt & grønt", emoji: "🍎", color: "bg-cream-50",  bar: "bg-mint-700",  ring: "ring-mint-700/30" },
  { name: "Slik",          emoji: "🍬", color: "bg-cream-50",  bar: "bg-rose-500",  ring: "ring-rose-500/30" },
  { name: "Brød",          emoji: "🍞", color: "bg-cream-50",  bar: "bg-sun-500",   ring: "ring-sun-500/30" },
  { name: "Drikkevarer",   emoji: "🥤", color: "bg-cream-50",  bar: "bg-iris-500",  ring: "ring-iris-500/30" },
  { name: "Husholdning",   emoji: "🧼", color: "bg-cream-50",  bar: "bg-mint-950",  ring: "ring-mint-950/30" },
];

const TOTAL = receiptItems.reduce((s, i) => s + i.kr, 0);
const CAT_MAX = Math.max(
  ...categories.map(c => receiptItems.filter(i => i.cat === c.name).reduce((s, i) => s + i.kr, 0))
);

// per-item scroll-progress window
const START = 0.18;
const END = 0.78;
const STEP = (END - START) / receiptItems.length;

function Kvittering() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative bg-cream-100" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-16 flex flex-col">
          {/* heading */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-sun-300" /> Sådan virker det
            </div>
            <h2 className="mt-3 md:mt-4 font-display font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
              Én kvittering fra Netto.<br/>
              <span className="text-mint-700 italic">Tolv beslutninger</span> du faktisk forstår.
            </h2>
            <p className="mt-2 md:mt-3 text-mint-950/70 text-sm sm:text-base md:text-lg max-w-2xl hidden sm:block">
              Myntr læser bonnen, splitter den op vare for vare og lægger den i de rigtige
              kategorier — automatisk. Scroll og se det ske.
            </p>
          </div>

          {/* visual */}
          <div className="flex-1 grid grid-cols-[42%_1fr] md:grid-cols-2 gap-3 sm:gap-6 lg:gap-10 items-center mt-4 md:mt-8 min-h-0">
            <ReceiptPaper progress={scrollYProgress} />
            <CategoryBuckets progress={scrollYProgress} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ReceiptPaper({ progress }: { progress: any }) {
  return (
    <div className="flex justify-center md:justify-end items-center h-full">
      <motion.div
        style={{
          rotate: useTransform(progress, [0, 1], [-3, 2]),
        }}
        className="relative w-full max-w-[340px] bg-white shadow-[0_30px_60px_-20px_rgba(6,78,59,0.35)] font-mono text-mint-950 overflow-hidden"
      >
        {/* torn top edge */}
        <div
          className="h-3 bg-white"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 6px 100%, transparent 4px, black 4.5px)",
            WebkitMaskSize: "12px 12px",
            WebkitMaskRepeat: "repeat-x",
          }}
        />
        <div className="px-3 sm:px-6 pt-2 pb-2 sm:pb-4 text-center border-b border-dashed border-mint-950/30">
          <div className="font-display font-black text-lg sm:text-2xl tracking-tight">NETTO</div>
          <div className="hidden sm:block text-[10px] uppercase tracking-widest opacity-60 mt-0.5">
            Nørrebrogade 152 · København N
          </div>
          <div className="text-[9px] sm:text-[10px] opacity-60 mt-0.5 tabular-nums">
            14.03.2026 · Bon #4821
          </div>
        </div>

        <ul className="px-3 sm:px-6 py-2 sm:py-4 space-y-1 sm:space-y-2 text-[11px] sm:text-sm overflow-hidden">
          {receiptItems.map((it, i) => {
            const start = START + i * STEP;
            const mid = start + STEP * 0.45;
            const end = start + STEP * 0.7;
            const opacity = useTransform(progress, [start, mid, end], [1, 0.9, 0]);
            const x = useTransform(progress, [start, end], [0, 260]);
            const scale = useTransform(progress, [start, end], [1, 0.6]);
            return (
              <motion.li
                key={it.n}
                style={{ opacity, x, scale }}
                className="flex justify-between items-center gap-1 sm:gap-2 will-change-transform"
              >
                <span className="flex items-center gap-1 sm:gap-1.5 truncate">
                  <span className="text-sm sm:text-base">{it.emoji}</span>
                  <span className="truncate">{it.n}</span>
                </span>
                <span className="font-sans font-bold tabular-nums whitespace-nowrap">
                  {it.kr.toFixed(2).replace(".", ",")}
                </span>
              </motion.li>
            );
          })}
        </ul>

        <div className="px-3 sm:px-6 py-2 sm:py-3 border-t border-dashed border-mint-950/30 flex justify-between text-[11px] sm:text-sm font-bold">
          <span>I ALT DKK</span>
          <span className="font-sans tabular-nums">{TOTAL.toFixed(2).replace(".", ",")}</span>
        </div>
        <div className="hidden sm:block px-6 pb-4 text-[10px] text-center opacity-60 uppercase tracking-widest">
          Tak for besøget · Dankort ····5821
        </div>

        {/* torn bottom edge */}
        <div
          className="h-3 bg-white"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 6px 0%, transparent 4px, black 4.5px)",
            WebkitMaskSize: "12px 12px",
            WebkitMaskRepeat: "repeat-x",
          }}
        />
      </motion.div>
    </div>
  );
}

function CategoryBuckets({ progress }: { progress: any }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 self-stretch content-center">
      {categories.map(c => {
        const items = receiptItems
          .map((it, idx) => ({ it, idx }))
          .filter(x => x.it.cat === c.name);

        // arrival progress points & cumulative totals
        const points: number[] = [0];
        const totals: number[] = [0];
        let acc = 0;
        items.forEach(({ it, idx }) => {
          const arrival = START + idx * STEP + STEP * 0.85;
          acc += it.kr;
          points.push(arrival);
          totals.push(acc);
        });
        const max = totals[totals.length - 1];

        const amount = useTransform(progress, points, totals);
        const width = useTransform(progress, points, totals.map(t => `${(t / CAT_MAX) * 100}%`));
        const popScale = useTransform(progress, points, points.map((_, i) => (i === 0 ? 1 : 1.04)));

        return (
          <motion.div
            key={c.name}
            style={{ scale: popScale }}
            className={`rounded-xl sm:rounded-2xl ${c.color} p-2 sm:p-4 ring-1 ${c.ring} border border-mint-950/5`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[9px] sm:text-xs font-bold uppercase tracking-widest text-mint-950/70 truncate">
                <span className="mr-1">{c.emoji}</span>{c.name}
              </div>
              <div className="hidden sm:block text-[10px] font-bold text-mint-950/50 tabular-nums whitespace-nowrap">
                {items.length} varer
              </div>
            </div>

            <div className="mt-1 sm:mt-2 flex items-baseline gap-1">
              <motion.span className="font-sans font-bold text-base sm:text-2xl tabular-nums">
                {useRoundedKr(amount)}
              </motion.span>
              <span className="text-[10px] sm:text-xs text-mint-950/60">kr</span>
            </div>

            <div className="mt-1 sm:mt-2 h-1.5 sm:h-2 bg-mint-950/10 rounded-full overflow-hidden">
              <motion.div style={{ width }} className={`h-full ${c.bar}`} />
            </div>

            <div className="hidden sm:block mt-2 text-[10px] text-mint-950/60 tabular-nums">
              op til {max} kr · andel {Math.round((max / TOTAL) * 100)}%
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// Render a motion value as a rounded integer
function useRoundedKr(mv: any) {
  const [n, setN] = useState(() => Math.round(mv.get?.() ?? 0));
  useEffect(() => {
    setN(Math.round(mv.get()));
    return mv.on("change", (v: number) => setN(Math.round(v)));
  }, [mv]);
  return n;
}

/* -------------------- Kaffe → Drømme scroll graph -------------------- */

function FraKaffeTilDroemme() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // 12 months of kr/md
  const coffee = [612, 590, 560, 510, 460, 410, 360, 320, 280, 240, 220, 200];
  const dreams = [ 80, 110, 150, 210, 290, 380, 470, 560, 650, 720, 780, 820];
  const months = ["Jan","Feb","Mar","Apr","Maj","Jun","Jul","Aug","Sep","Okt","Nov","Dec"];

  const W = 720, H = 360, PAD_X = 56, PAD_Y = 48;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_Y * 2;
  const MAX = 850;
  const xAt = (i: number) => PAD_X + (i / (coffee.length - 1)) * innerW;
  const yAt = (v: number) => PAD_Y + (1 - v / MAX) * innerH;

  const coffeePts = coffee.map((v, i) => ({ x: xAt(i), y: yAt(v) }));
  const dreamPts  = dreams.map((v, i) => ({ x: xAt(i), y: yAt(v) }));

  const coffeePath = "M " + coffeePts.map(p => `${p.x},${p.y}`).join(" L ");
  const dreamPath  = "M " + dreamPts.map(p => `${p.x},${p.y}`).join(" L ");

  // dense sampled points for the floating icons
  const sample = (pts: { x: number; y: number }[]) => {
    const N = 80;
    const out: { x: number; y: number; t: number }[] = [];
    for (let k = 0; k <= N; k++) {
      const t = k / N;
      const f = t * (pts.length - 1);
      const i = Math.min(Math.floor(f), pts.length - 2);
      const u = f - i;
      out.push({
        x: pts[i].x * (1 - u) + pts[i + 1].x * u,
        y: pts[i].y * (1 - u) + pts[i + 1].y * u,
        t,
      });
    }
    return out;
  };
  const cs = sample(coffeePts);
  const ds = sample(dreamPts);

  // map scroll [0.05 -> 0.85] to the path traversal
  const START = 0.08, END = 0.85;
  const range = cs.map(s => START + s.t * (END - START));

  const reveal = useTransform(scrollYProgress, [START, END], [1, 0]);

  const cX = useTransform(scrollYProgress, range, cs.map(s => `${(s.x / W) * 100}%`));
  const cY = useTransform(scrollYProgress, range, cs.map(s => `${(s.y / H) * 100}%`));
  const dX = useTransform(scrollYProgress, range, ds.map(s => `${(s.x / W) * 100}%`));
  const dY = useTransform(scrollYProgress, range, ds.map(s => `${(s.y / H) * 100}%`));

  // current numeric values that count up/down
  const coffeeNow = useTransform(scrollYProgress, range, cs.map(s => {
    const f = s.t * (coffee.length - 1);
    const i = Math.min(Math.floor(f), coffee.length - 2);
    const u = f - i;
    return coffee[i] * (1 - u) + coffee[i + 1] * u;
  }));
  const dreamNow = useTransform(scrollYProgress, range, ds.map(s => {
    const f = s.t * (dreams.length - 1);
    const i = Math.min(Math.floor(f), dreams.length - 2);
    const u = f - i;
    return dreams[i] * (1 - u) + dreams[i + 1] * u;
  }));

  const coffeeKr = useRoundedKr(coffeeNow);
  const dreamKr = useRoundedKr(dreamNow);

  return (
    <section ref={ref} className="relative bg-mint-950 text-mint-50" style={{ height: "280vh" }}>
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-6 py-10 md:py-14 flex flex-col">
          {/* headline */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-mint-900/60 border border-mint-700 px-3 py-1 text-xs font-bold uppercase tracking-widest text-mint-200">
              <span className="text-sun-300">●</span> Flyt pengene
            </div>
            <h2 className="mt-4 font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
              Brug pengene <span className="text-sun-300 italic">der hvor de betyder noget.</span>
            </h2>
            <p className="mt-3 text-mint-200/80 text-base md:text-lg max-w-2xl">
              Skip én to-go kaffe om dagen — og pludselig har du betalt for en weekend i Lissabon.
              Myntr viser dig udvekslingen, live.
            </p>
          </div>

          {/* chart */}
          <div className="flex-1 mt-6 md:mt-8 min-h-0 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-9 relative w-full" style={{ aspectRatio: `${W}/${H}` }}>
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                {/* grid */}
                {[0, 0.25, 0.5, 0.75, 1].map(g => (
                  <line
                    key={g}
                    x1={PAD_X} x2={W - PAD_X}
                    y1={PAD_Y + g * innerH} y2={PAD_Y + g * innerH}
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth={1}
                  />
                ))}
                {/* month labels */}
                {months.map((m, i) => (
                  <text
                    key={m}
                    x={xAt(i)} y={H - PAD_Y + 22}
                    textAnchor="middle"
                    fontSize="11"
                    fill="rgba(255,255,255,0.4)"
                    fontFamily="Hyperlegible Sans, sans-serif"
                  >
                    {m}
                  </text>
                ))}
                {/* coffee line — declining */}
                <motion.path
                  d={coffeePath}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  style={{ strokeDashoffset: reveal }}
                />
                {/* dreams line — rising */}
                <motion.path
                  d={dreamPath}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  style={{ strokeDashoffset: reveal }}
                />
              </svg>

              {/* floating coffee icon */}
              <motion.div
                style={{ left: cX, top: cY }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              >
                <div className="relative h-12 w-12 rounded-full bg-sun-300 text-mint-950 shadow-lg shadow-sun-300/30 grid place-items-center text-2xl ring-4 ring-mint-950">
                  ☕
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-mint-950 border border-sun-300/40 px-2 py-0.5 text-[10px] font-bold tabular-nums whitespace-nowrap text-sun-300">
                    {coffeeKr} kr/md
                  </div>
                </div>
              </motion.div>

              {/* floating plane icon */}
              <motion.div
                style={{ left: dX, top: dY }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              >
                <div className="relative h-12 w-12 rounded-full bg-mint-400 text-mint-950 shadow-lg shadow-mint-400/30 grid place-items-center text-2xl ring-4 ring-mint-950">
                  ✈️
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-mint-950 border border-mint-400/40 px-2 py-0.5 text-[10px] font-bold tabular-nums whitespace-nowrap text-mint-300">
                    {dreamKr} kr/md
                  </div>
                </div>
              </motion.div>
            </div>

            {/* legend / story */}
            <div className="lg:col-span-3 space-y-3">
              <div className="rounded-2xl bg-sun-300/10 border border-sun-300/30 p-4">
                <div className="flex items-center gap-2 text-sun-300 font-bold text-sm">
                  <span className="text-lg">☕</span> Kaffe ude
                </div>
                <div className="font-sans font-bold text-2xl md:text-3xl tabular-nums mt-1 text-sun-300">
                  {coffeeKr} kr<span className="text-sm text-mint-200/60">/md</span>
                </div>
                <div className="text-[11px] text-mint-200/60 mt-1">Daler stille og roligt</div>
              </div>
              <div className="rounded-2xl bg-mint-400/10 border border-mint-400/30 p-4">
                <div className="flex items-center gap-2 text-mint-300 font-bold text-sm">
                  <span className="text-lg">✈️</span> Drømme-opsparing
                </div>
                <div className="font-sans font-bold text-2xl md:text-3xl tabular-nums mt-1 text-mint-300">
                  {dreamKr} kr<span className="text-sm text-mint-200/60">/md</span>
                </div>
                <div className="text-[11px] text-mint-200/60 mt-1">Vokser — uden du mærker det</div>
              </div>
              <div className="rounded-2xl bg-mint-900/40 border border-mint-700/40 p-4">
                <div className="text-[10px] uppercase tracking-widest font-bold text-mint-200/70">På 12 mdr.</div>
                <div className="font-sans font-bold text-2xl tabular-nums mt-1">
                  +{(820 * 12).toLocaleString("da-DK")} kr
                </div>
                <div className="text-[11px] text-mint-300 mt-1">≈ 2 ugers ferie i Kroatien 🏖️</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Smart bytter scroll section -------------------- */

type Swap = {
  emoji: string;
  cat: string;
  from: string;
  to: string;
  fromKr: number;
  toKr: number;
  freq: number; // gange pr. måned
};

const swaps: Swap[] = [
  { emoji: "☕", cat: "Kaffe",        from: "Joe & The Juice latte",   to: "Termokop hjemmefra",      fromKr:  52, toKr:  6, freq: 12 },
  { emoji: "🍕", cat: "Take-away",    from: "Wolt · Mother Pizza",     to: "Dr. Oetker frostpizza",   fromKr: 189, toKr: 55, freq:  2 },
  { emoji: "🍫", cat: "Pålæg",        from: "Nutella 400g",            to: "Rema 1000 Lyx-smør",      fromKr:  39, toKr: 18, freq:  3 },
  { emoji: "🥤", cat: "Drikkevarer",  from: "San Pellegrino 6-pak",    to: "SodaStream-brus",         fromKr:  79, toKr: 12, freq:  4 },
  { emoji: "🥛", cat: "Mejeri",       from: "Arla Skyr Vanilje",       to: "Rema 1000 Skyr",          fromKr:  24, toKr: 14, freq:  6 },
  { emoji: "📺", cat: "Streaming",    from: "Disney+ abonnement",      to: "Opsig — set 1× sidste md", fromKr:  79, toKr:  0, freq:  1 },
];

const SAVE_TOTAL = swaps.reduce((s, x) => s + (x.fromKr - x.toKr) * x.freq, 0);

const SWAP_START = 0.12;
const SWAP_END = 0.86;
const SWAP_STEP = (SWAP_END - SWAP_START) / swaps.length;

function SmartBytter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // running savings — anchored to the END of each card's swap window
  const savePoints: number[] = [0];
  const saveVals: number[] = [0];
  let acc = 0;
  swaps.forEach((s, i) => {
    const arrival = SWAP_START + i * SWAP_STEP + SWAP_STEP * 0.85;
    acc += (s.fromKr - s.toKr) * s.freq;
    savePoints.push(arrival);
    saveVals.push(acc);
  });
  savePoints.push(1);
  saveVals.push(acc);

  const saveMV = useTransform(scrollYProgress, savePoints, saveVals);
  const saveNow = useRoundedKr(saveMV);
  const barWidth = useTransform(saveMV, [0, SAVE_TOTAL], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative bg-cream-50" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-14 flex flex-col">
          {/* heading */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-mint-950 text-cream-50 px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-sun-300" /> Smart bytte
            </div>
            <h2 className="mt-3 md:mt-4 font-display font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
              Seks små bytter.<br className="sm:hidden" />
              <span className="text-mint-500 italic"> Én stor forskel.</span>
            </h2>

            <p className="mt-2 md:mt-3 text-mint-950/70 text-sm sm:text-base md:text-lg max-w-2xl hidden sm:block">
              Myntr finder ting du køber tit — og foreslår et billigere alternativ uden at gå på
              kompromis med kvaliteten. Scroll og se opsparingen vokse.
            </p>
          </div>

          {/* visual */}
          <div className="flex-1 mt-4 md:mt-8 grid lg:grid-cols-12 gap-4 lg:gap-8 items-center min-h-0">
            {/* counter card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-mint-950 text-cream-50 p-5 sm:p-6">
                <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-mint-300">
                  Du sparer
                </div>
                <div className="mt-1 sm:mt-2 font-sans font-black text-4xl sm:text-5xl md:text-6xl tabular-nums text-mint-400 leading-none">
                  {saveNow.toLocaleString("da-DK")}
                  <span className="text-base sm:text-xl text-mint-300 ml-1">kr/md</span>
                </div>
                <div className="mt-2 sm:mt-3 text-mint-200/80 text-xs sm:text-sm">
                  = <span className="font-bold text-sun-300 tabular-nums">
                    {(saveNow * 12).toLocaleString("da-DK")} kr
                  </span> om året
                </div>
                <div className="mt-4 sm:mt-6 h-2 bg-mint-900 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-sun-300" style={{ width: barWidth }} />
                </div>
                <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-mint-300/70 tabular-nums">
                  <span>0 kr</span>
                  <span>{SAVE_TOTAL.toLocaleString("da-DK")} kr potentiale</span>
                </div>
              </div>
            </div>

            {/* swap cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {swaps.map((s, i) => (
                <SwapCard
                  key={s.from}
                  s={s}
                  progress={scrollYProgress}
                  start={SWAP_START + i * SWAP_STEP}
                  end={SWAP_START + i * SWAP_STEP + SWAP_STEP * 0.85}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SwapCard({
  s,
  progress,
  start,
  end,
}: {
  s: Swap;
  progress: any;
  start: number;
  end: number;
}) {
  const mid = start + (end - start) * 0.5;
  const fromOpacity = useTransform(progress, [start, mid, end], [1, 0.5, 0.4]);
  const fromStrike = useTransform(progress, [start + (end - start) * 0.35, mid + (end - start) * 0.1], [0, 1]);
  const toOpacity = useTransform(progress, [mid, end], [0, 1]);
  const toY = useTransform(progress, [mid, end], [14, 0]);
  const badgeOpacity = useTransform(progress, [mid + (end - start) * 0.1, end], [0, 1]);
  const badgeScale = useTransform(progress, [mid + (end - start) * 0.1, end, end + 0.02], [0.6, 1.15, 1]);
  const monthly = (s.fromKr - s.toKr) * s.freq;

  return (
    <div className="relative rounded-2xl bg-white border border-mint-950/5 p-3 sm:p-4 shadow-[0_4px_20px_-12px_rgba(6,78,59,0.2)] overflow-hidden">
      <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-mint-950/50">
        <span className="flex items-center gap-1.5">
          <span className="text-sm sm:text-base">{s.emoji}</span> {s.cat}
        </span>
        <span className="tabular-nums">{s.freq}× pr. md</span>
      </div>

      <div className="mt-2 sm:mt-3 space-y-1.5 sm:space-y-2">
        {/* from row */}
        <motion.div style={{ opacity: fromOpacity }} className="flex items-center justify-between gap-2">
          <div className="relative text-xs sm:text-sm font-bold text-mint-950 truncate">
            {s.from}
            <motion.span
              style={{ scaleX: fromStrike }}
              className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-rose-500 origin-left"
            />
          </div>
          <div className="relative tabular-nums font-bold text-xs sm:text-sm text-rose-500 whitespace-nowrap">
            {s.fromKr} kr
            <motion.span
              style={{ scaleX: fromStrike }}
              className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-rose-500 origin-left"
            />
          </div>
        </motion.div>

        {/* to row */}
        <motion.div
          style={{ opacity: toOpacity, y: toY }}
          className="flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-mint-700 truncate">
            <span className="text-mint-500">↳</span>
            <span className="truncate">{s.to}</span>
          </div>
          <div className="tabular-nums font-bold text-xs sm:text-sm text-mint-700 whitespace-nowrap">
            {s.toKr} kr
          </div>
        </motion.div>
      </div>

      {/* savings badge */}
      <motion.div
        style={{ opacity: badgeOpacity, scale: badgeScale }}
        className="mt-2 sm:mt-3 inline-flex items-center gap-1 rounded-full bg-mint-500 text-mint-950 px-2.5 py-1 text-[10px] sm:text-[11px] font-black tabular-nums whitespace-nowrap"
      >
        + {monthly.toLocaleString("da-DK")} kr/md
      </motion.div>
    </div>
  );
}

/* -------------------- page -------------------- */

/* -------------------- Abonnements-detektiven (samme stil som dashboard) -------------------- */

const kr = (n: number) => `${n.toLocaleString("da-DK")} kr`;

function SubscriptionLogo({ name, domain, color }: { name: string; domain: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="h-9 w-9 rounded-2xl grid place-items-center font-display font-black text-white shrink-0"
        style={{ background: color }}
      >
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <div className="h-9 w-9 rounded-2xl bg-white border border-border grid place-items-center overflow-hidden shrink-0">
      <img
        src={`https://logo.clearbit.com/${domain}`}
        alt={`${name} logo`}
        className="h-6 w-6 object-contain"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function AbonnementsDetektiv() {
  const items = [
    { name: "Disney+", domain: "disneyplus.com", category: "Streaming", color: "#0c2a6b", price: 89, lastUsed: "Ikke åbnet i 4 mdr.",
      alert: { type: "duplicate" as const, text: "Allerede inkluderet i dit YouSee TV-abonnement.", save: 89 } },
    { name: "Fitness World", domain: "fitnessworld.com", category: "Fitness", color: "#e30613", price: 299, lastUsed: "Sidste besøg: 38 dage",
      alert: { type: "unused" as const, text: "Du har ikke været der i over en måned. Frys medlemskab og spar 299 kr/md.", save: 299 } },
    { name: "Netflix", domain: "netflix.com", category: "Streaming", color: "#e50914", price: 119, lastUsed: "Brugt i går",
      alert: { type: "raise" as const, text: "Netflix har hævet prisen fra 99 til 119 kr/md. Skift til reklame-tier og spar 60 kr/md.", save: 60 } },
    { name: "Spotify Family", domain: "spotify.com", category: "Musik", color: "#1db954", price: 169, lastUsed: "Brugt i dag" },
    { name: "Viaplay", domain: "viaplay.dk", category: "Streaming", color: "#001a70", price: 129, lastUsed: "Ikke åbnet i 2 mdr.",
      alert: { type: "unused" as const, text: "Du har ikke streamet på Viaplay siden juli. Pause eller opsig?", save: 129 } },
    { name: "iCloud 200 GB", domain: "icloud.com", category: "Cloud", color: "#0a84ff", price: 29, lastUsed: "Aktiv backup" },
  ];

  const [cancelled, setCancelled] = useState<string[]>([]);
  const active = items.filter(s => !cancelled.includes(s.name));
  const totalMonth = active.reduce((s, x) => s + x.price, 0);
  const potentialSave = active.reduce((s, x) => s + (x.alert?.save ?? 0), 0);
  const alerts = active.filter(s => s.alert);

  return (
    <section className="bg-cream-50 py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        {/* left: pitch */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-mint-100 text-mint-700 px-3 py-1 text-xs font-bold uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-mint-500" /> Abonnements-detektiven
          </div>
          <h2 className="mt-4 font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
            Faste udgifter du <span className="italic text-rose-500">glemte</span> du betalte.
          </h2>
          <p className="mt-5 text-mint-950/70 text-base md:text-lg max-w-xl">
            Myntr finder dobbelt-abonnementer, prisstigninger og tjenester du ikke har åbnet i månedsvis —
            og opsiger dem med ét tryk. Ingen telefonkøer, ingen "er du sikker?"-popups.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-mint-950/80">
            <li className="flex items-start gap-2"><span className="text-mint-500 font-bold mt-0.5">✓</span> Scanner alle dine konti for tilbagevendende træk</li>
            <li className="flex items-start gap-2"><span className="text-mint-500 font-bold mt-0.5">✓</span> Spotter overlap med dit tele- eller bank-abonnement</li>
            <li className="flex items-start gap-2"><span className="text-mint-500 font-bold mt-0.5">✓</span> Opsiger for dig — du godkender bare</li>
          </ul>
        </div>

        {/* right: mock UI — samme stil som dashboard Subscriptions */}
        <div className="lg:col-span-7">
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
                  <div className="font-sans font-black text-xl tabular-nums text-iris-900">{kr(potentialSave)} /md</div>
                </div>
              )}
            </div>

            {/* Smart alerts */}
            {alerts.length > 0 && (
              <div className="mt-5 space-y-3">
                {alerts.map(s => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="rounded-2xl border border-border bg-cream-50 p-3 flex items-center gap-3"
                  >
                    <SubscriptionLogo name={s.name} domain={s.domain} color={s.color} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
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
                  </motion.div>
                ))}
              </div>
            )}

            {/* Full list */}
            <ul className="mt-5 divide-y divide-border border-t border-border">
              {active.map(s => (
                <li key={s.name} className="flex items-center gap-3 py-3">
                  <SubscriptionLogo name={s.name} domain={s.domain} color={s.color} />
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
          </section>
        </div>
      </div>
    </section>
  );
}

function SpiirLukker() {
  return (
    <section className="px-3 md:px-6 max-w-[1400px] mx-auto">
      <div className="rounded-[2.5rem] bg-rose-100 p-10 md:p-14 relative overflow-hidden border border-rose-100">
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-rose-400/30 blur-2xl" />
        <span className="inline-flex items-center gap-2 rounded-full bg-rose-500 text-white px-3 py-1 text-xs font-bold">
          Spiir lukker 8. juni 2026
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-5xl max-w-3xl">
          500.000 danskere mister deres budgetapp. <span className="italic">Vi er klar.</span>
        </h2>
        <p className="mt-4 max-w-xl text-mint-950/60">
          Myntr er bygget til at tage over. Du behøver ikke importere noget — vi bygger dit overblik fra dag ét. Ikke bare et alternativ. En opgradering.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#venteliste" className="rounded-full bg-mint-950 text-cream-50 px-6 py-3 font-bold hover:bg-mint-900 transition-colors">
            Skift til Myntr nu
          </a>
          <a href="#faq" className="rounded-full bg-white text-mint-950 px-6 py-3 font-bold hover:bg-cream-50 transition-colors">
            Læs guiden
          </a>
        </div>
      </div>
    </section>
  );
}

function LandingPage() {
  return (
    <main className="bg-cream-50 text-mint-950 min-h-dvh relative">
      <SiteHeader />
      <Hero />
      <TrustBar />
      <SpiirLukker />
      <Raaderum />
      <Kvittering />
      <FraKaffeTilDroemme />
      <SmartBytter />
      <AbonnementsDetektiv />
      <Droemme />
      <Numbers />
      <Sikkerhed />
      <FAQ />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}



