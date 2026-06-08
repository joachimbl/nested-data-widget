import { createFileRoute, Link } from "@tanstack/react-router";
import { RecipesMultiWidget } from "@/components/recipes-multi-widget";
import {
  AlbumsMultiWidget,
  WorkoutsMultiWidget,
} from "@/components/extra-multi-widgets";

export const Route = createFileRoute("/overblik")({
  head: () => ({
    meta: [
      { title: "Overblik — Myntr" },
      { name: "description", content: "Overblik over MultiWidget brugt i forskellige kontekster." },
    ],
  }),
  component: OverblikPage,
});

function OverblikPage() {
  return (
    <div className="min-h-screen bg-cream-50 text-mint-950">
      <header className="border-b border-cream-300 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">
            myntr.
          </Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/multi-widget-hero" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">
              Hero widget
            </Link>
            <Link to="/overblik" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">
              Overblik
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-cream-200 py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · drill-down med filtre
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Fra kategori til indkøbsliste
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Kategori → opskrifter med filterchips → autogenereret indkøbsliste med afkrydsning.
              </p>
            </div>
            <RecipesMultiWidget />
          </div>
        </section>

        <section className="bg-cream-50 py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · katalog → detalje
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Albums &amp; tracks
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Album-liste → trackliste → enkelt track med mini-afspiller og like-handling.
              </p>
            </div>
            <AlbumsMultiWidget />
          </div>
        </section>

        <section className="bg-cream-200 py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Eksempel · checklist-flow
              </div>
              <h2 className="font-display text-3xl font-bold mt-2 tracking-tight">
                Træningsprogram med progress
              </h2>
              <p className="mt-3 text-mint-950/70 max-w-prose">
                Program → øvelser med progressbar → detaljevisning hvor du markerer øvelsen som færdig.
              </p>
            </div>
            <WorkoutsMultiWidget />
          </div>
        </section>
      </main>
    </div>
  );
}
