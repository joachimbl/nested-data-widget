import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { DreamsMultiWidget } from "@/components/dreams-multi-widget";
import { RecipesMultiWidget } from "@/components/recipes-multi-widget";
import {
  AlbumsMultiWidget,
  WorkoutsMultiWidget,
} from "@/components/extra-multi-widgets";
import { INITIAL_DREAMS } from "../budget";

export const Route = createFileRoute("/components/multi-widget")({
  head: () => ({
    meta: [
      { title: "MultiWidget — Komponenter" },
      { name: "description", content: "Dokumentation og eksempler for MultiWidget." },
    ],
  }),
  component: MultiWidgetDocsPage,
});

type Cfg = {
  hero: "yes" | "no";
  data: string;
  cover: "yes" | "no";
};

function ConfigTable({ cfg }: { cfg: Cfg }) {
  const rows: [string, string][] = [
    ["hero", cfg.hero],
    ["data", cfg.data],
    ["cover slide", cfg.cover],
  ];
  return (
    <div className="rounded-2xl border border-cream-300 bg-white overflow-hidden text-sm">
      <div className="px-4 py-2 bg-cream-100 border-b border-cream-300 font-bold text-xs uppercase tracking-[0.12em] text-mint-950/60">
        Konfiguration
      </div>
      <table className="w-full">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-cream-200 last:border-0">
              <td className="px-4 py-2 font-mono text-mint-950/70 w-40">{k}</td>
              <td className="px-4 py-2 font-mono">
                <code className="bg-cream-100 rounded px-1.5 py-0.5">{v}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Example({
  title,
  description,
  cfg,
  fullBleed = false,
  children,
}: {
  title: string;
  description: string;
  cfg: Cfg;
  fullBleed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
        <p className="mt-1 text-mint-950/70 max-w-prose">{description}</p>
      </div>
      <ConfigTable cfg={cfg} />
      <div
        className={
          fullBleed
            ? "rounded-2xl overflow-hidden border border-cream-300"
            : "rounded-2xl border border-cream-300 bg-cream-100 p-4 md:p-6"
        }
      >
        {children}
      </div>
    </section>
  );
}

function MultiWidgetDocsPage() {
  return (
    <div className="min-h-screen flex bg-cream-50 text-mint-950">
      <AppSidebar />
      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <div className="mx-auto max-w-5xl px-6 py-10 space-y-12">
          <header className="space-y-2">
            <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
              Komponent
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight">MultiWidget</h1>
            <p className="text-mint-950/70 max-w-prose">
              Genbrugbar carousel-skal med valgfri mørk cover-slide, drill-down
              flow og hero-variant. Data-agnostisk — du sender slides ind og
              styrer selection-state.
            </p>
          </header>

          <div className="rounded-2xl border border-cream-300 bg-white p-5">
            <h3 className="font-bold mb-3">Props</h3>
            <ul className="text-sm font-mono space-y-1.5 text-mint-950/80">
              <li><code className="bg-cream-100 rounded px-1.5 py-0.5">hero</code> — render som full-bleed band (default: false)</li>
              <li><code className="bg-cream-100 rounded px-1.5 py-0.5">showOverview</code> — vis mørk cover-slide først (default: true)</li>
              <li><code className="bg-cream-100 rounded px-1.5 py-0.5">slides</code> — array af MultiWidgetSlide</li>
              <li><code className="bg-cream-100 rounded px-1.5 py-0.5">hasSelection</code> — true når brugeren er drilled ind</li>
              <li><code className="bg-cream-100 rounded px-1.5 py-0.5">onPrev</code> — gå et niveau tilbage</li>
            </ul>
          </div>

          <Example
            title="Drømme · hero"
            description="MultiWidget brugt som hero-sektion. Cover-slide bliver transparent og deler baggrund med hero-båndet."
            cfg={{ hero: "yes", data: "Dreams", cover: "yes" }}
            fullBleed
          >
            <DreamsMultiWidget dreams={INITIAL_DREAMS} hero />
          </Example>

          <Example
            title="Opskrifter · drill-down med filtre"
            description="Kategori → opskrifter med filterchips → autogenereret indkøbsliste."
            cfg={{ hero: "no", data: "Recipes", cover: "yes" }}
          >
            <RecipesMultiWidget />
          </Example>

          <Example
            title="Albums · katalog → detalje"
            description="Album-liste → trackliste → enkelt track med mini-afspiller."
            cfg={{ hero: "no", data: "Albums", cover: "yes" }}
          >
            <AlbumsMultiWidget />
          </Example>

          <Example
            title="Træning · checklist-flow"
            description="Program → øvelser med progressbar → detaljevisning med markér-færdig."
            cfg={{ hero: "no", data: "Workouts", cover: "yes" }}
          >
            <WorkoutsMultiWidget />
          </Example>
        </div>
      </main>
      <AppBottomNav />
    </div>
  );
}
