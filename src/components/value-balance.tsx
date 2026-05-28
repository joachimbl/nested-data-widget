import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const kr = (n: number) => `${n.toLocaleString("da-DK")} kr`;

// Map onboarding ids → display label + monthly amount (kr/md)
const DREAM_VALUES: Record<string, { label: string; emoji: string; monthly: number }> = {
  berlin:        { label: "Berlin",       emoji: "🇩🇪", monthly: 375 },
  thailand:      { label: "Thailand",     emoji: "🏝️", monthly: 1850 },
  buffer:        { label: "Buffer",       emoji: "🛟",  monthly: 1500 },
  house:         { label: "Udbetaling",   emoji: "🏡",  monthly: 4200 },
  wedding:       { label: "Bryllup",      emoji: "💍",  monthly: 2200 },
  car:           { label: "Brugt bil",    emoji: "🚗",  monthly: 2500 },
  festival:      { label: "Festival",     emoji: "🎶",  monthly: 500 },
  course:        { label: "Kursus",       emoji: "🎓",  monthly: 1250 },
  ski:           { label: "Skiferie",     emoji: "⛷️", monthly: 1000 },
  invest:        { label: "Invester",     emoji: "📈",  monthly: 800 },
  "wedding-gift":{ label: "Gave",         emoji: "🎁",  monthly: 300 },
  free:          { label: "Ro i maven",   emoji: "🧘",  monthly: 600 },
};

const LEAK_VALUES: Record<string, { label: string; emoji: string; monthly: number }> = {
  coffee:   { label: "Kaffe ude",      emoji: "☕", monthly: 612 },
  pizza:    { label: "Pizza & take-away", emoji: "🍕", monthly: 1320 },
  bakery:   { label: "Bager",          emoji: "🥐", monthly: 410 },
  skyr:     { label: "Skyr",           emoji: "🥛", monthly: 280 },
  subs:     { label: "Streaming",      emoji: "📺", monthly: 449 },
  snacks:   { label: "Slik & snacks",  emoji: "🍫", monthly: 320 },
  bars:     { label: "Cocktailer",     emoji: "🍸", monthly: 740 },
  clothes:  { label: "Tøj & sko",      emoji: "👟", monthly: 680 },
};

type Item = { label: string; emoji: string; monthly: number };

type Onboarding = { dreams?: string[]; habits?: string[]; amount?: number };

function readOnboarding(): Onboarding | null {
  try {
    const raw = localStorage.getItem("myntr.onboarding");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export type ValueBalanceProps = {
  /** Visual variant. dashboard = on cream surface, landing = on dark mint surface */
  variant?: "dashboard" | "landing";
  /** Override the auto-detected dream / leak items (used on landing page demo) */
  dreams?: Item[];
  leaks?: Item[];
  className?: string;
};

export function ValueBalance({ variant = "dashboard", dreams, leaks, className = "" }: ValueBalanceProps) {
  const [onboarding, setOnboarding] = useState<Onboarding | null>(null);
  useEffect(() => setOnboarding(readOnboarding()), []);

  const { dreamItems, leakItems } = useMemo(() => {
    if (dreams && leaks) return { dreamItems: dreams, leakItems: leaks };

    const dIds = onboarding?.dreams?.length ? onboarding.dreams : ["thailand", "buffer", "berlin"];
    const hIds = onboarding?.habits?.length ? onboarding.habits : ["coffee", "pizza", "subs"];

    return {
      dreamItems: dIds.map((id) => DREAM_VALUES[id]).filter(Boolean).slice(0, 4),
      leakItems:  hIds.map((id) => LEAK_VALUES[id]).filter(Boolean).slice(0, 4),
    };
  }, [onboarding, dreams, leaks]);

  const dreamTotal = dreamItems.reduce((s, i) => s + i.monthly, 0);
  const leakTotal  = leakItems.reduce((s, i) => s + i.monthly, 0);

  // Negative tilt → dream side goes down (heavier). Positive → leak side down.
  const diff = leakTotal - dreamTotal;
  const maxTilt = 11;
  const targetTilt = Math.max(-maxTilt, Math.min(maxTilt, (diff / Math.max(1, leakTotal + dreamTotal)) * maxTilt * 2));

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.45 });
  const controls = useAnimation();
  const playedRef = useRef(false);

  useEffect(() => {
    if (!inView) { playedRef.current = false; return; }
    if (playedRef.current) return;
    playedRef.current = true;
    controls.start({
      rotate: [0, -maxTilt, maxTilt * 0.7, -maxTilt * 0.4, targetTilt],
      transition: { duration: 1.6, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" },
    });
  }, [inView, controls, targetTilt]);

  const isDark = variant === "landing";
  const surface = isDark ? "bg-mint-950 text-cream-50" : "bg-cream-50 text-mint-950 border border-iris-200/60";
  const eyebrow = isDark ? "text-mint-300" : "text-iris-700";
  const headTone = isDark ? "text-cream-50" : "text-iris-950";
  const subTone  = isDark ? "text-cream-50/70" : "text-mint-950/70";

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden rounded-3xl ${surface} ${className}`}
    >
      <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 items-center">
        {/* Copy */}
        <div>
          <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] mb-5 ${eyebrow}`}>
            <span className={`w-6 h-px ${isDark ? "bg-mint-300" : "bg-iris-700"}`} />
            Værdivægten
          </div>
          <h3 className={`font-display font-black tracking-[-0.03em] leading-[0.95] ${headTone}
            ${isDark ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl md:text-5xl"}`}>
            Vejer dine penge<br/>det <span className="italic text-mint-500">rigtige</span>?
          </h3>
          <p className={`mt-5 max-w-md text-base leading-relaxed ${subTone}`}>
            Vi lægger det du <strong>drømmer om</strong> i den ene skål og det du <strong>helst er foruden</strong> i den anden. Vægten viser hvor du er — lige nu.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
            <div className={`rounded-2xl px-4 py-3 ${isDark ? "bg-mint-900/60" : "bg-mint-50 border border-mint-200"}`}>
              <div className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? "text-mint-300" : "text-mint-700"}`}>Drømme</div>
              <div className={`font-display font-black text-2xl tabular-nums mt-0.5 ${headTone}`}>{kr(dreamTotal)}</div>
              <div className={`text-[11px] ${subTone}`}>pr. måned</div>
            </div>
            <div className={`rounded-2xl px-4 py-3 ${isDark ? "bg-rose-900/30" : "bg-rose-50 border border-rose-200"}`}>
              <div className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? "text-rose-300" : "text-rose-600"}`}>Lækager</div>
              <div className={`font-display font-black text-2xl tabular-nums mt-0.5 ${headTone}`}>{kr(leakTotal)}</div>
              <div className={`text-[11px] ${subTone}`}>pr. måned</div>
            </div>
          </div>

          <p className={`mt-5 text-sm ${subTone}`}>
            {diff > 0
              ? <>Lige nu vejer hverdagens småting <strong>{kr(diff)}</strong> mere end dine drømme.</>
              : diff < 0
                ? <>Du sender <strong>{kr(-diff)}</strong> mere mod drømme end mod lækager. Flot.</>
                : <>Skålene står lige — perfekt balance.</>}
          </p>
        </div>

        {/* Scale illustration */}
        <div className="relative flex items-center justify-center min-h-[360px] sm:min-h-[420px]">
          <ScaleSVG
            controls={controls}
            dreamItems={dreamItems}
            leakItems={leakItems}
            dark={isDark}
          />
        </div>
      </div>
    </section>
  );
}

function ScaleSVG({
  controls,
  dreamItems,
  leakItems,
  dark,
}: {
  controls: ReturnType<typeof useAnimation>;
  dreamItems: Item[];
  leakItems: Item[];
  dark: boolean;
}) {
  const beam = dark ? "#fefce8" : "#1a2e2a";
  const post = dark ? "#fefce8" : "#1a2e2a";
  const dreamFill = dark ? "#34d399" : "#6ee7b7";
  const dreamStroke = dark ? "#fefce8" : "#1a2e2a";
  const leakFill = dark ? "#fb7185" : "#fda4af";
  const leakStroke = dark ? "#fefce8" : "#1a2e2a";
  const textTone = dark ? "#fefce8" : "#1a2e2a";

  // Geometry
  const W = 420, H = 420;
  const cx = W / 2;
  const beamY = 130;     // pivot height
  const beamLen = 320;   // beam length (full)
  const ropeLen = 70;

  return (
    <motion.svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="100%"
      className="max-w-[460px] drop-shadow-[0_18px_30px_rgba(0,0,0,0.18)]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {/* Post + base */}
      <line x1={cx} y1={beamY} x2={cx} y2={H - 70} stroke={post} strokeWidth={6} strokeLinecap="round" />
      <path
        d={`M ${cx - 70} ${H - 60} Q ${cx} ${H - 80} ${cx + 70} ${H - 60} L ${cx + 90} ${H - 40} L ${cx - 90} ${H - 40} Z`}
        fill={post}
      />
      {/* Pivot ornament */}
      <circle cx={cx} cy={beamY} r={9} fill={post} />
      <circle cx={cx} cy={beamY} r={3.5} fill={dark ? "#1a2e2a" : "#fefce8"} />

      {/* Rotating beam group */}
      <motion.g
        animate={controls}
        initial={{ rotate: 0 }}
        style={{ originX: cx / W, originY: beamY / H }}
        transformTemplate={(_, transform) => transform}
      >
        {/* The beam */}
        <line
          x1={cx - beamLen / 2}
          y1={beamY}
          x2={cx + beamLen / 2}
          y2={beamY}
          stroke={beam}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Decorative caps */}
        <circle cx={cx - beamLen / 2} cy={beamY} r={6} fill={beam} />
        <circle cx={cx + beamLen / 2} cy={beamY} r={6} fill={beam} />

        {/* Left pan (DREAMS) */}
        <Pan
          x={cx - beamLen / 2}
          y={beamY}
          ropeLen={ropeLen}
          fill={dreamFill}
          stroke={dreamStroke}
          items={dreamItems}
          labelColor={textTone}
          side="dreams"
        />

        {/* Right pan (LEAKS) */}
        <Pan
          x={cx + beamLen / 2}
          y={beamY}
          ropeLen={ropeLen}
          fill={leakFill}
          stroke={leakStroke}
          items={leakItems}
          labelColor={textTone}
          side="leaks"
        />
      </motion.g>
    </motion.svg>
  );
}

function Pan({
  x, y, ropeLen, fill, stroke, items, labelColor, side,
}: {
  x: number; y: number; ropeLen: number; fill: string; stroke: string;
  items: Item[]; labelColor: string; side: "dreams" | "leaks";
}) {
  const panW = 150;
  const panH = 22;
  const panY = y + ropeLen;
  const label = side === "dreams" ? "Drømme" : "Lækager";

  return (
    <g>
      {/* Ropes */}
      <line x1={x} y1={y} x2={x - panW / 2 + 10} y2={panY} stroke={stroke} strokeWidth={2} />
      <line x1={x} y1={y} x2={x + panW / 2 - 10} y2={panY} stroke={stroke} strokeWidth={2} />

      {/* Pan bowl (shallow ellipse) */}
      <ellipse cx={x} cy={panY + panH / 2} rx={panW / 2} ry={panH} fill={fill} stroke={stroke} strokeWidth={2.5} />
      <ellipse cx={x} cy={panY} rx={panW / 2} ry={panH / 2} fill={fill} stroke={stroke} strokeWidth={2.5} />

      {/* Side label badge */}
      <g>
        <rect
          x={x - 36}
          y={panY - panH - 22}
          width={72}
          height={20}
          rx={10}
          fill={stroke}
        />
        <text
          x={x}
          y={panY - panH - 8}
          textAnchor="middle"
          fontSize={10}
          fontWeight={800}
          letterSpacing={1.5}
          fill={fill}
          style={{ textTransform: "uppercase", fontFamily: "Gabarito, ui-sans-serif" }}
        >
          {label}
        </text>
      </g>

      {/* Items stacked as little chips on the pan */}
      {items.slice(0, 4).map((it, i) => {
        const total = Math.min(items.length, 4);
        const spacing = 26;
        const startX = x - ((total - 1) * spacing) / 2;
        const cxChip = startX + i * spacing;
        const cyChip = panY - 6 - (i % 2) * 4;
        return (
          <g key={i}>
            <circle cx={cxChip} cy={cyChip} r={12} fill={"#fefce8"} stroke={stroke} strokeWidth={1.5} />
            <text
              x={cxChip}
              y={cyChip + 4}
              textAnchor="middle"
              fontSize={12}
            >
              {it.emoji}
            </text>
          </g>
        );
      })}
    </g>
  );
}
