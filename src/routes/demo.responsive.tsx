import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";
import { useBudgetSlides } from "@/components/demo-data";

export const Route = createFileRoute("/demo/responsive")({
  head: () => ({
    meta: [
      { title: "Responsive resizer — MultiWidget demo" },
      { name: "description", content: "Drag to resize MultiWidget from 320px to 1200px and watch the cover block, slide widths and layout adapt." },
      { property: "og:title", content: "Responsive resizer — MultiWidget demo" },
      { property: "og:description", content: "See exactly how the widget reflows from mobile to desktop." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/responsive" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/responsive" }],
  }),
  component: ResponsiveDemo,
});

const MIN = 320;
const MAX = 1200;

function ResponsiveDemo() {
  const { slides: rawSlides, hasSelection, onPrev } = useBudgetSlides();
  // In this demo we want the dark cover/overview to also appear at mobile
  // widths so users can see how it stacks when the widget is narrow.
  const slides = rawSlides.map((s) =>
    s.key === "overview" ? { ...s, hideOnNarrow: false } : s,
  );

  const trackRef = useRef<HTMLDivElement>(null);
  const [maxWidth, setMaxWidth] = useState(MAX);
  const [width, setWidth] = useState(800);
  const draggingRef = useRef(false);

  // Cap to the available track width so the frame never overflows.
  useEffect(() => {
    const update = () => {
      if (!trackRef.current) return;
      const w = Math.min(MAX, Math.max(MIN, trackRef.current.clientWidth));
      setMaxWidth(w);
      setWidth((prev) => Math.min(prev, w));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const setFromClientX = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const next = Math.round(
        Math.min(maxWidth, Math.max(MIN, clientX - rect.left)),
      );
      setWidth(next);
    },
    [maxWidth],
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      e.preventDefault();
      setFromClientX(e.clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [setFromClientX]);

  const breakpoint =
    width >= 960 ? "Desktop (≥ 960px)" : width >= 640 ? "Tablet (≥ 640px)" : "Mobile (< 640px)";

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Responsive behaviour
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Resize the widget</h1>
          <p className="mt-2 text-slate-600">
            The widget uses <code>@container</code> queries, not viewport breakpoints, so it
            responds to the size of <em>its parent</em>. Drag the handle on the right edge — or
            use the slider — to resize the same instance and watch the slides reflow.
          </p>
          <ul className="mt-4 text-sm text-slate-700 space-y-1 list-disc pl-5">
            <li>
              <strong>&lt; 640px:</strong> every slide is full width and stacks one at a time
              (including the dark cover).
            </li>
            <li>
              <strong>≥ 640px:</strong> slides are 1/2 width — two visible at a time.
            </li>
            <li>
              <strong>≥ 960px:</strong> each slide uses its <code>size</code> prop (default 1/3,
              detail slide 2/3); overview slide appears.
            </li>
          </ul>
        </header>

        {/* Control bar */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-3">
          <div className="font-mono text-sm tabular-nums w-20">{width}px</div>
          <input
            type="range"
            min={MIN}
            max={maxWidth}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="flex-1 min-w-[160px]"
          />
          <div className="text-xs text-slate-500">{breakpoint}</div>
          <div className="flex gap-1">
            {[360, 640, 1000].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWidth(Math.min(w, maxWidth))}
                className="px-2 py-1 rounded-md border border-slate-300 text-xs hover:bg-slate-50"
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Resizable frame */}
        <div
          ref={trackRef}
          className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3 overflow-hidden"
        >
          <div className="relative" style={{ width }}>
            <MultiWidget
              eyebrow="November"
              title="Budget"
              slides={slides}
              hasSelection={hasSelection}
              onPrev={onPrev}
            />

            {/* Drag handle */}
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize widget"
              onPointerDown={(e) => {
                e.preventDefault();
                draggingRef.current = true;
                document.body.style.userSelect = "none";
                document.body.style.cursor = "ew-resize";
              }}
              className="absolute top-0 -right-1.5 h-full w-3 cursor-ew-resize flex items-center justify-center group"
            >
              <div className="h-16 w-1.5 rounded-full bg-slate-300 group-hover:bg-slate-900 transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}
