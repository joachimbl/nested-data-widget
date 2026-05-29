import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import newIcon from "@/assets/new-icon.svg";
import myntrMark from "@/assets/myntr-mark.svg";
import myntrLogo from "@/assets/myntr-logo.svg";
import myntrFull from "@/assets/myntr-full.svg";
import myntrStacked from "@/assets/myntr-stacked.svg";
import myntrWordmark from "@/assets/myntr-wordmark.svg";
import myntrWordmarkWhite from "@/assets/myntr-wordmark-white.svg";

export const Route = createFileRoute("/styleguide")({
  head: () => ({
    meta: [
      { title: "Styleguide — Myntr" },
      { name: "description", content: "Myntrs designsystem: farver, typografi og logoer." },
      { property: "og:title", content: "Styleguide — Myntr" },
      { property: "og:description", content: "Myntrs designsystem: farver, typografi og logoer." },
    ],
  }),
  component: StyleguidePage,
});

type Swatch = { name: string; var: string; hex: string };

const mintScale: Swatch[] = [
  { name: "mint-50", var: "bg-mint-50", hex: "#e5fff3" },
  { name: "mint-100", var: "bg-mint-100", hex: "#ccffe7" },
  { name: "mint-200", var: "bg-mint-200", hex: "#99ffcf" },
  { name: "mint-300", var: "bg-mint-300", hex: "#72e3ad" },
  { name: "mint-400", var: "bg-mint-400", hex: "#33ffa0" },
  { name: "mint-500", var: "bg-mint-500", hex: "#10b981" },
  { name: "mint-600", var: "bg-mint-600", hex: "#059669" },
  { name: "mint-700", var: "bg-mint-700", hex: "#047857" },
  { name: "mint-800", var: "bg-mint-800", hex: "#065f46" },
  { name: "mint-900", var: "bg-mint-900", hex: "#064e3b" },
  { name: "mint-950", var: "bg-mint-950", hex: "#022c22" },
];

const creamScale: Swatch[] = [
  { name: "cream-50", var: "bg-cream-50", hex: "#faf8f4" },
  { name: "cream-100", var: "bg-cream-100", hex: "#f7f4ed" },
  { name: "cream-200", var: "bg-cream-200", hex: "#f5efe4" },
  { name: "cream-300", var: "bg-cream-300", hex: "#e8dfd1" },
  { name: "cream-500", var: "bg-cream-500", hex: "#9a8f7f" },
  { name: "cream-700", var: "bg-cream-700", hex: "#36544b" },
  { name: "cream-900", var: "bg-cream-900", hex: "#111827" },
];

const sunScale: Swatch[] = [
  { name: "sun-50", var: "bg-sun-50", hex: "#fffbeb" },
  { name: "sun-100", var: "bg-sun-100", hex: "#fef3c7" },
  { name: "sun-200", var: "bg-sun-200", hex: "#fde68a" },
  { name: "sun-300", var: "bg-sun-300", hex: "#fcd34d" },
  { name: "sun-400", var: "bg-sun-400", hex: "#fbbf24" },
  { name: "sun-500", var: "bg-sun-500", hex: "#f59e0b" },
  { name: "sun-700", var: "bg-sun-700", hex: "#b45309" },
];

const roseScale: Swatch[] = [
  { name: "rose-50", var: "bg-rose-50", hex: "#fff1f5" },
  { name: "rose-100", var: "bg-rose-100", hex: "#ffd5e0" },
  { name: "rose-400", var: "bg-rose-400", hex: "#fb7185" },
  { name: "rose-500", var: "bg-rose-500", hex: "#fc0307" },
  { name: "rose-600", var: "bg-rose-600", hex: "#dc2626" },
];

const skyScale: Swatch[] = [
  { name: "sky-50", var: "bg-sky-50", hex: "#eff6ff" },
  { name: "sky-100", var: "bg-sky-100", hex: "#dbeafe" },
  { name: "sky-300", var: "bg-sky-300", hex: "#93c5fd" },
  { name: "sky-500", var: "bg-sky-500", hex: "#3b82f6" },
  { name: "sky-700", var: "bg-sky-700", hex: "#1d4ed8" },
  { name: "sky-900", var: "bg-sky-900", hex: "#1e3a8a" },
];

const irisScale: Swatch[] = [
  { name: "iris-50", var: "bg-iris-50", hex: "#f5f3ff" },
  { name: "iris-100", var: "bg-iris-100", hex: "#ede9fe" },
  { name: "iris-300", var: "bg-iris-300", hex: "#c4b5fd" },
  { name: "iris-500", var: "bg-iris-500", hex: "#8b5cf6" },
  { name: "iris-700", var: "bg-iris-700", hex: "#6d28d9" },
  { name: "iris-900", var: "bg-iris-900", hex: "#4c1d95" },
];

function isDark(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

function Scale({ title, scale }: { title: string; scale: Swatch[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-xl font-bold text-mint-950">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {scale.map((s) => (
          <div key={s.name} className="rounded-2xl overflow-hidden border border-mint-950/10 bg-white">
            <div
              className="h-20 w-full"
              style={{ backgroundColor: s.hex, color: isDark(s.hex) ? "#fff" : "#022c22" }}
            >
              <div className="p-2 text-xs font-bold">Aa</div>
            </div>
            <div className="p-2.5 text-[11px] leading-tight">
              <div className="font-bold text-mint-950">{s.name}</div>
              <div className="font-mono text-mint-950/60 uppercase">{s.hex}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Combo({ bg, fg, label, sub }: { bg: string; fg: string; label: string; sub: string }) {
  return (
    <div
      className="rounded-2xl p-5 border border-mint-950/10"
      style={{ backgroundColor: bg, color: fg }}
    >
      <div className="font-display text-2xl font-bold">{label}</div>
      <div className="text-sm opacity-80 mt-1">{sub}</div>
      <div className="mt-3 font-mono text-[11px] uppercase opacity-70">
        bg {bg} · fg {fg}
      </div>
    </div>
  );
}

function StyleguidePage() {
  return (
    <div className="bg-cream-50 min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 pt-32 pb-24 space-y-20">
        {/* Header */}
        <header className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 text-mint-900 px-3 py-1 text-xs font-bold uppercase tracking-widest">
            Designsystem
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-black text-mint-950 tracking-tight">
            Myntr Styleguide
          </h1>
          <p className="max-w-2xl text-lg text-mint-950/70">
            Brandets visuelle sprog — farver, typografi og logoer. Brug kun disse tokens og
            kombinationer for at holde Myntr genkendeligt og konsistent.
          </p>
        </header>

        {/* Logos */}
        <section className="space-y-6">
          <h2 className="font-display text-3xl font-bold text-mint-950">Logoer</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={newIcon} alt="Myntr ikon" className="h-16 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Primært ikon</div>
            </div>
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={myntrMark} alt="Myntr mark" className="h-16 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Mark</div>
            </div>
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={myntrLogo} alt="Myntr logo" className="h-12 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Logo</div>
            </div>
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={myntrWordmark} alt="Myntr wordmark" className="h-10 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Wordmark</div>
            </div>
            <div className="rounded-3xl bg-mint-950 p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={myntrWordmarkWhite} alt="Myntr wordmark hvid" className="h-10 w-auto" />
              <div className="text-xs font-bold text-mint-300 uppercase tracking-widest">Wordmark (mørk bg)</div>
            </div>
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48">
              <img src={myntrStacked} alt="Myntr stacked" className="h-20 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Stacked</div>
            </div>
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 flex flex-col items-center justify-center gap-4 min-h-48 sm:col-span-2">
              <img src={myntrFull} alt="Myntr full lockup" className="h-16 w-auto" />
              <div className="text-xs font-bold text-mint-950/60 uppercase tracking-widest">Fuldt lockup</div>
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Farver</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Mint er brandets primære farve. Cream er baggrund og overflader. Sun er accent.
              Rose, Sky og Iris bruges sparsomt til kategorisering og status.
            </p>
          </div>
          <Scale title="Mint — primær" scale={mintScale} />
          <Scale title="Cream — neutrale" scale={creamScale} />
          <Scale title="Sun — accent" scale={sunScale} />
          <Scale title="Rose — alert / lukker" scale={roseScale} />
          <Scale title="Sky — info" scale={skyScale} />
          <Scale title="Iris — sekundær accent" scale={irisScale} />
        </section>

        {/* Combinations */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Anbefalede kombinationer</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              Brug disse forgrund/baggrund-par for tilstrækkelig kontrast (WCAG AA på brødtekst).
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Combo bg="#022c22" fg="#ccffe7" label="Primær mørk" sub="mint-950 + mint-100" />
            <Combo bg="#10b981" fg="#022c22" label="CTA primær" sub="mint-500 + mint-950" />
            <Combo bg="#33ffa0" fg="#022c22" label="CTA highlight" sub="mint-400 + mint-950" />
            <Combo bg="#faf8f4" fg="#022c22" label="Brødtekst" sub="cream-50 + mint-950" />
            <Combo bg="#f7f4ed" fg="#36544b" label="Sekundær flade" sub="cream-100 + cream-700" />
            <Combo bg="#fcd34d" fg="#022c22" label="Accent" sub="sun-300 + mint-950" />
            <Combo bg="#ffd5e0" fg="#9b1c2c" label="Alert blød" sub="rose-100 + rose-mørk" />
            <Combo bg="#fc0307" fg="#ffffff" label="Alert stærk" sub="rose-500 + hvid" />
            <Combo bg="#ede9fe" fg="#4c1d95" label="Sekundær blød" sub="iris-100 + iris-900" />
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-mint-950">Typografi</h2>
            <p className="text-mint-950/70 mt-2 max-w-2xl">
              To skrifter: <strong>Gabarito</strong> til display/overskrifter og{" "}
              <strong>Atkinson Hyperlegible Sans</strong> til brødtekst, UI og tal.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Display</div>
                <div className="font-mono text-xs text-mint-950/60">Gabarito</div>
              </div>
              <div className="font-display text-mint-950 space-y-3">
                <div className="text-6xl font-black tracking-tight">Aa Bb Cc</div>
                <div className="text-2xl font-bold">Vægt: 400 · 500 · 600 · 700 · 800 · 900</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 border border-mint-950/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Brødtekst</div>
                <div className="font-mono text-xs text-mint-950/60">Hyperlegible Sans</div>
              </div>
              <div className="text-mint-950 space-y-3">
                <div className="text-5xl">Aa Bb Cc</div>
                <div className="text-base">
                  Atkinson Hyperlegible er optimeret til læsbarhed. Brug 400/500/700 i regular og italic.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 border border-mint-950/10 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-mint-700">Skala</div>
            <div className="space-y-5">
              <Row size="text-6xl md:text-7xl" weight="font-black" display token="display / 6xl–7xl" use="Hero" sample="500.000 danskere skifter." />
              <Row size="text-4xl md:text-5xl" weight="font-black" display token="display / 4xl–5xl" use="Sektionstitler" sample="Råderum, drømme, indsigter." />
              <Row size="text-2xl md:text-3xl" weight="font-bold" display token="display / 2xl–3xl" use="Kort-titler" sample="Din næste myntr." />
              <Row size="text-xl" weight="font-bold" display token="display / xl" use="Underrubrikker" sample="Bygget til hverdagen." />
              <Row size="text-lg" weight="font-semibold" token="body / lg" use="Lead paragraph" sample="Myntr giver dig overblik fra dag ét." />
              <Row size="text-base" weight="font-normal" token="body / base" use="Brødtekst" sample="Vi kombinerer dine konti, regninger og mål i ét billede." />
              <Row size="text-sm" weight="font-medium" token="body / sm" use="UI / labels" sample="Saldo · 12.430 kr · Opdateret nu" />
              <Row size="text-xs" weight="font-bold" token="body / xs uppercase" use="Eyebrows" sample="REGISTRERET UNDER PSD2" upper />
            </div>
          </div>
        </section>

        {/* Usage rules */}
        <section className="rounded-3xl bg-mint-950 text-cream-100 p-10 space-y-4">
          <h2 className="font-display text-3xl font-bold text-mint-100">Brug</h2>
          <ul className="space-y-2 text-cream-100/80 text-sm leading-relaxed list-disc pl-5">
            <li>Brug <strong>mint-500</strong> som primær CTA på lyse flader, <strong>mint-400</strong> som highlight på mørke.</li>
            <li>Brug <strong>cream-50/100</strong> som standard baggrund. Hvid kun til kort og overflader.</li>
            <li>Begræns accentfarver (sun, rose, iris) til ét element pr. sektion.</li>
            <li>Gabarito kun til overskrifter og display-tal. Hyperlegible til alt andet.</li>
            <li>Tabular-tal: brug <code className="font-mono text-mint-300">.tabular</code> på beløb.</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Row({
  size,
  weight,
  display,
  token,
  use,
  sample,
  upper,
}: {
  size: string;
  weight: string;
  display?: boolean;
  token: string;
  use: string;
  sample: string;
  upper?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[160px_140px_1fr] gap-3 md:gap-6 items-baseline border-t border-mint-950/10 pt-5 first:border-0 first:pt-0">
      <div className="font-mono text-[11px] uppercase tracking-widest text-mint-700">{token}</div>
      <div className="text-xs text-mint-950/60">{use}</div>
      <div
        className={`${size} ${weight} ${display ? "font-display" : ""} ${upper ? "uppercase tracking-widest" : ""} text-mint-950`}
      >
        {sample}
      </div>
    </div>
  );
}
