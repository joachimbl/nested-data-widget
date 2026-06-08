import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";
import { useBudgetSlides } from "@/components/demo-data";

export const Route = createFileRoute("/demo/inline")({
  head: () => ({
    meta: [
      { title: "Inline drill-down — MultiWidget demo" },
      { name: "description", content: "MultiWidget embedded inline in an article — drill from budget categories down into individual transactions." },
      { property: "og:title", content: "Inline drill-down — MultiWidget demo" },
      { property: "og:description", content: "Drop the widget into the middle of a page. Categories → transactions, all in one card." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/inline" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/inline" }],
  }),
  component: InlineDemo,
});

function InlineDemo() {
  const { slides, hasSelection, onPrev } = useBudgetSlides();
  return (
    <DocsLayout>
      <div className="mx-auto max-w-4xl px-6 py-10 space-y-6">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Inline · budgeting
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Budget categories</h1>
          <p className="mt-2 text-slate-600">
            A drill-down widget sitting in the middle of a normal article. Click a category, then a
            transaction. The widget keeps its own scroll, the page keeps its own scroll.
          </p>
        </header>

        <article className="prose max-w-none text-slate-700 leading-relaxed">
          <p>
            November was a busy month — Diwali, two weekend trips, the new espresso machine. The
            real story is in the categories, so let's pull them up.
          </p>
        </article>

        <MultiWidget
          eyebrow="November"
          title="Where the money went"
          slides={slides}
          hasSelection={hasSelection}
          onPrev={onPrev}
        />

        <article className="prose max-w-none text-slate-700 leading-relaxed">
          <p>
            Body text continues below. The widget is just a block element — it's nested in the
            same max-width column as the rest of the prose, with its own border and rounded
            corners. This is the default "inline" mode.
          </p>
          <p>
            Try resizing your browser: on mobile the slides fill the full width, on tablet they
            switch to two side-by-side, and on desktop the widget shows the dark overview slide
            with the categories and a wide detail slide.
          </p>
        </article>
      </div>
    </DocsLayout>
  );
}
