import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { ArrowLeft, PiggyBank, Sparkles } from "@/components/icon";
import { LayoutGrid, LayoutList } from "lucide-react";
import { kr, SWAPS, SwapCard, type Swap } from "@/routes/dashboard";

export const Route = createFileRoute("/savings-tips")({
  head: () => ({
    meta: [
      { title: "Spare tips — Myntr" },
      { name: "description", content: "Alle spare tips: små bytter med stort potentiale." },
    ],
  }),
  component: SavingsTipsPage,
});

type Layout = "grid" | "rows";
type VibeFilter = "alle" | Swap["vibe"];

function SavingsTipsPage() {
  const [accepted, setAccepted] = useState<string[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [layout, setLayout] = useState<Layout>("grid");
  const [vibe, setVibe] = useState<VibeFilter>("alle");

  const visible = useMemo(
    () =>
      SWAPS.filter(
        (s) => !dismissed.includes(s.id) && (vibe === "alle" || s.vibe === vibe),
      ),
    [dismissed, vibe],
  );
  const monthlyPotential = visible.reduce(
    (sum, s) => sum + (s.fromPrice - s.toPrice) * s.freq,
    0,
  );
  const acceptedMonthly = accepted.reduce((sum, id) => {
    const s = SWAPS.find((x) => x.id === id);
    return sum + (s ? (s.fromPrice - s.toPrice) * s.freq : 0);
  }, 0);

  function toggleAccept(id: string) {
    setAccepted((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  }
  function dismiss(id: string) {
    setDismissed((d) => [...d, id]);
  }

  return (
    <div className="min-h-screen bg-cream-50 text-mint-950 flex">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        <main className="mx-auto max-w-6xl px-6 py-10 pb-24 md:pb-10 space-y-8">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-mint-950/60 hover:text-mint-950 mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Tilbage til dashboard
            </Link>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 rounded-2xl bg-sun-300 text-mint-950 grid place-items-center shrink-0">
                  <PiggyBank className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">
                    Sparepotentiale
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">
                    Spare tips
                  </h1>
                  <p className="text-sm text-mint-950/60 font-bold mt-2 max-w-xl">
                    Små bytter på ting du alligevel ikke lægger mærke til. Sig ja til dem du vil prøve — vi følger op.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-cream-300 px-4 py-2.5 min-w-[180px]">
                <div className="text-[10px] uppercase tracking-widest text-mint-950/60 font-bold">
                  Op til pr. md
                </div>
                <div className="font-display font-bold text-2xl font-numeric tabular text-mint-600">
                  {kr(monthlyPotential)}
                </div>
                {acceptedMonthly > 0 && (
                  <div className="text-[10px] text-mint-950/70 mt-1 flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-sun-500" /> Ja til {kr(acceptedMonthly)}/md
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1 rounded-full bg-cream-100 border border-cream-200 p-1">
              {(["alle", "stor", "mellem", "lille"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setVibe(v)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-colors ${
                    vibe === v
                      ? "bg-mint-950 text-cream-50"
                      : "text-mint-950/70 hover:text-mint-950"
                  }`}
                >
                  {v === "alle" ? "Alle" : v === "stor" ? "Stort hit" : v === "mellem" ? "Solidt" : "Lille gevinst"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 rounded-full bg-cream-100 border border-cream-200 p-1">
              <button
                onClick={() => setLayout("grid")}
                className={`h-8 w-8 grid place-items-center rounded-full transition-colors ${
                  layout === "grid" ? "bg-mint-950 text-cream-50" : "text-mint-950/60 hover:text-mint-950"
                }`}
                aria-label="Grid"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setLayout("rows")}
                className={`h-8 w-8 grid place-items-center rounded-full transition-colors ${
                  layout === "rows" ? "bg-mint-950 text-cream-50" : "text-mint-950/60 hover:text-mint-950"
                }`}
                aria-label="Rækker"
              >
                <LayoutList className="h-4 w-4" />
              </button>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-cream-300 p-12 text-center">
              <div className="font-display font-bold text-xl">Ingen forslag her</div>
              <p className="text-sm text-mint-950/60 mt-1">
                Prøv et andet filter — eller kig forbi næste uge ✨
              </p>
            </div>
          ) : layout === "grid" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((s) => (
                <SwapCard
                  key={s.id}
                  s={s}
                  accepted={accepted.includes(s.id)}
                  onAccept={() => toggleAccept(s.id)}
                  onDismiss={() => dismiss(s.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {visible.map((s) => (
                <div key={s.id} className="max-w-3xl">
                  <SwapCard
                    s={s}
                    accepted={accepted.includes(s.id)}
                    onAccept={() => toggleAccept(s.id)}
                    onDismiss={() => dismiss(s.id)}
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      <AppBottomNav />
    </div>
  );
}
