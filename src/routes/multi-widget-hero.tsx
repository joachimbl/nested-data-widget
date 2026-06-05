import { createFileRoute, Link } from "@tanstack/react-router";
import { DreamsMultiWidget } from "@/components/dreams-multi-widget";
import { INITIAL_DREAMS } from "./budget";

export const Route = createFileRoute("/multi-widget-hero")({
  head: () => ({
    meta: [
      { title: "MultiWidget hero — Myntr" },
      { name: "description", content: "MultiWidget brugt som hero-sektion." },
    ],
  }),
  component: MultiWidgetHeroPage,
});

function MultiWidgetHeroPage() {
  return (
    <div className="min-h-screen bg-cream-50 text-mint-950">
      <header className="border-b border-cream-300 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">
            myntr.
          </Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/budget" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">
              Budget
            </Link>
            <Link to="/multi-widget-hero" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">
              Hero widget
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 space-y-6">
        <DreamsMultiWidget dreams={INITIAL_DREAMS} hero />

        {/* Next colored section — touches bottom of hero band */}
        <section className="bg-cream-200 -mx-[50vw] left-1/2 right-1/2 relative w-screen ml-[-50vw] mr-[-50vw] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
              Næste sektion
            </div>
            <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
              Her stopper hero-sektionen
            </h2>
            <p className="mt-3 text-mint-950/70 max-w-prose">
              De hvide slides ovenfor rammer kanten ned mod denne sektion — ingen luft imellem.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
