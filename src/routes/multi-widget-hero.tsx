import { createFileRoute, Link } from "@tanstack/react-router";
import { DreamsMultiWidget } from "@/components/dreams-multi-widget";
import { RecipesMultiWidget } from "@/components/recipes-multi-widget";
import {
  AlbumsMultiWidget,
  WorkoutsMultiWidget,
} from "@/components/extra-multi-widgets";
import { INITIAL_DREAMS } from "./budget";

export const Route = createFileRoute("/multi-widget-hero")({
  head: () => ({
    meta: [
      { title: "MultiWidget hero — Myntr" },
      { name: "description", content: "MultiWidget brugt som hero-sektion og i flere kontekster." },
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

        {/* Section: recipes */}
        <section className="bg-cream-200 -mx-[50vw] left-1/2 right-1/2 relative w-screen ml-[-50vw] mr-[-50vw] py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · drill-down med filtre
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Fra kategori til indkøbsliste
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Samme carousel-mønster — kategori → opskrifter med filterchips → autogenereret
                indkøbsliste med afkrydsning.
              </p>
            </div>
            <RecipesMultiWidget />
          </div>
        </section>

        {/* Section: music */}
        <section className="bg-cream-50 -mx-[50vw] left-1/2 right-1/2 relative w-screen ml-[-50vw] mr-[-50vw] py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · katalog → detalje
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Albums &amp; tracks
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Album-liste → trackliste → enkelt track med en mini-afspiller og like-handling.
              </p>
            </div>
            <AlbumsMultiWidget />
          </div>
        </section>

        {/* Section: workouts */}
        <section className="bg-cream-200 -mx-[50vw] left-1/2 right-1/2 relative w-screen ml-[-50vw] mr-[-50vw] py-20 mb-[-3rem]">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · checklist-flow
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Træningsprogram med progress
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Program → øvelser med progressbar → detaljevisning hvor du markerer øvelsen
                som færdig.
              </p>
            </div>
            <WorkoutsMultiWidget />
          </div>
        </section>
      </main>
    </div>
  );
}

