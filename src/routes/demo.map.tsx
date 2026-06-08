import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";
import { MapView } from "@/components/map-view";
import { CATEGORIES, PLACES, CATEGORY_BY_ID } from "@/components/map-data";

export const Route = createFileRoute("/demo/map")({
  head: () => ({
    meta: [
      { title: "Map filter — MultiWidget demo" },
      {
        name: "description",
        content:
          "Use MultiWidget as a drill-down filter over map pins. Pick a category, narrow to places, focus a single pin with metadata.",
      },
      { property: "og:title", content: "MultiWidget × Leaflet — map filter" },
      {
        property: "og:description",
        content: "Categories → places → focused pin. The widget filters the map as you drill.",
      },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/map" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/map" }],
  }),
  component: MapDemo,
});

function MapDemo() {
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [placeId, setPlaceId] = useState<string | null>(null);

  const visiblePlaces = useMemo(
    () => (categoryId ? PLACES.filter((p) => p.categoryId === categoryId) : PLACES),
    [categoryId],
  );

  const place = placeId ? PLACES.find((p) => p.id === placeId) ?? null : null;
  const category = categoryId ? CATEGORY_BY_ID[categoryId] : null;

  const onPrev = () => {
    if (placeId) setPlaceId(null);
    else if (categoryId) setCategoryId(null);
  };

  const handlePinSelect = (id: string) => {
    const p = PLACES.find((x) => x.id === id);
    if (!p) return;
    setCategoryId(p.categoryId);
    setPlaceId(p.id);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white">
          <div className="text-xs uppercase tracking-widest text-white/60">Map filter</div>
          <div className="mt-2 text-3xl font-bold">{PLACES.length} places</div>
          <p className="mt-3 text-sm text-white/70">
            Pick a category to filter the pins, then a place to focus the map and see details.
          </p>
        </div>
      ),
    },
    {
      key: "categories",
      tabTitle: "Categories",
      content: (
        <ul className="p-2">
          {CATEGORIES.map((c) => {
            const count = PLACES.filter((p) => p.categoryId === c.id).length;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryId(c.id);
                    setPlaceId(null);
                  }}
                  className={`w-full flex items-center justify-between rounded-lg px-3 py-3 hover:bg-slate-100 ${
                    categoryId === c.id ? "bg-slate-100" : ""
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white text-sm"
                      style={{ backgroundColor: c.color }}
                    >
                      {c.emoji}
                    </span>
                    <span className="font-medium">{c.name}</span>
                  </span>
                  <span className="text-xs text-slate-500">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ),
    },
    ...(category
      ? [
          {
            key: `places-${category.id}`,
            tabTitle: category.name,
            onBack: () => setCategoryId(null),
            content: (
              <ul className="p-2">
                {visiblePlaces.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setPlaceId(p.id)}
                      className={`w-full text-left rounded-lg px-3 py-3 hover:bg-slate-100 ${
                        placeId === p.id ? "bg-slate-100" : ""
                      }`}
                    >
                      <div className="font-medium">{p.name}</div>
                      <div className="text-xs text-slate-500 truncate">{p.address}</div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                        <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
                        <span>{p.rating.toFixed(1)}</span>
                        <span className="text-slate-400">· {p.reviewCount} reviews</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(place
      ? [
          {
            key: `place-${place.id}`,
            tabTitle: place.name,
            size: "2/3" as const,
            onBack: () => setPlaceId(null),
            onEdit: () => {},
            editLabel: "More",
            content: (
              <div className="p-6 space-y-5">
                <div>
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full text-white"
                    style={{
                      backgroundColor: CATEGORY_BY_ID[place.categoryId]?.color,
                    }}
                  >
                    <span>{CATEGORY_BY_ID[place.categoryId]?.emoji}</span>
                    {CATEGORY_BY_ID[place.categoryId]?.name}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{place.name}</h3>
                  <div className="text-sm text-slate-500">{place.address}</div>
                </div>

                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-amber-400 stroke-amber-400" />
                  <span className="font-semibold">{place.rating.toFixed(1)}</span>
                  <span className="text-slate-500">· {place.reviewCount} reviews</span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{place.note}</p>

                <div className="rounded-xl border border-slate-200 p-4 text-sm">
                  <div className="text-xs uppercase tracking-wider text-slate-500">Hours</div>
                  <div className="mt-1 font-medium text-slate-800">{place.hours}</div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 text-sm">
                  <div className="text-xs uppercase tracking-wider text-slate-500">Coordinates</div>
                  <div className="mt-1 font-mono text-slate-700">
                    {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
                  </div>
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-6">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Map filter
          </div>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Drill-down as a map filter
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            The same <code>MultiWidget</code>, wired to an interactive map. Pick a category to
            filter pins; pick a place to focus and inspect its metadata. Click any pin to jump
            straight to its detail.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="h-[420px] lg:h-[560px] rounded-2xl border border-slate-200 overflow-hidden">
            <MapView
              places={visiblePlaces}
              selectedId={placeId}
              onSelect={handlePinSelect}
            />
          </div>
          <div className="lg:h-[560px]">
            <MultiWidget
              eyebrow="Map"
              title="Around me"
              slides={slides}
              hasSelection={categoryId !== null}
              onPrev={onPrev}
              fullHeight
              coverOnMobile={false}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          <strong className="text-slate-900">How it works:</strong> the widget owns{" "}
          <code>categoryId</code> and <code>placeId</code> state. The map reads those to filter
          its pins (<code>fitBounds</code> on category change, <code>flyTo</code> on place
          change). Map → widget sync happens by passing an <code>onSelect</code> callback that
          sets both pieces of state at once. Map tiles from OpenStreetMap, no API key required.
        </div>
      </div>
    </DocsLayout>
  );
}
