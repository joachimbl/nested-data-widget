import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";
import { useTravelSlides } from "@/components/demo-data";
import heroBg from "@/assets/hero-travel-bg.jpg";


export const Route = createFileRoute("/demo/hero")({
  head: () => ({
    meta: [
      { title: "Hero band — MultiWidget demo" },
      { name: "description", content: "Render MultiWidget as a full-bleed coloured hero band. Drill into a city to see its highlights." },
      { property: "og:title", content: "Hero band — MultiWidget demo" },
      { property: "og:description", content: "A travel wishlist rendered as a full-bleed coloured hero band with drill-down." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/hero" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/hero" }],
  }),
  component: HeroDemo,
});

function HeroDemo() {
  const { slides, hasSelection, onPrev } = useTravelSlides();
  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Hero · travel wishlist
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Where to next?</h1>
        <p className="mt-2 text-slate-600">
          The widget renders as a full-bleed coloured band. Drill into a city to see its
          highlights — images included.
        </p>
      </div>
      <div className="mt-8">
        <MultiWidget
          eyebrow="Trips"
          title="Wishlist"
          slides={slides}
          hasSelection={hasSelection}
          onPrev={onPrev}
          hero
          heroBg="bg-slate-900 bg-cover bg-center bg-no-repeat"
          heroStyle={{
            backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.75) 100%), url(${heroBg})`,
          }}
        />

      </div>
      <div className="mx-auto max-w-6xl px-6 py-16 text-slate-600">
        Page content continues below the hero band, edge-to-edge.
      </div>
    </DocsLayout>
  );
}
