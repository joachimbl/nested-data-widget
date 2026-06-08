import { createFileRoute, Link } from "@tanstack/react-router";
import { MultiWidget } from "@/components/multi-widget";

export const Route = createFileRoute("/demo/fullpage")({ component: FullPageDemo });

function FullPageDemo() {
  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200 px-4 h-12 flex items-center justify-between text-sm">
        <Link to="/" className="font-bold">
          ← Back to docs
        </Link>
        <span className="text-slate-500">Full-page mode (<code>fullHeight</code>)</span>
      </header>
      <div className="flex-1 min-h-0 p-4">
        <MultiWidget
          eyebrow="Explorer"
          title="Full-page"
          hasSelection={false}
          onPrev={() => {}}
          fullHeight
          showOverview={false}
          slides={[
            { key: "a", tabTitle: "One", content: <Tall n={1} /> },
            { key: "b", tabTitle: "Two", content: <Tall n={2} /> },
            { key: "c", tabTitle: "Three", content: <Tall n={3} /> },
            { key: "d", tabTitle: "Four", content: <Tall n={4} /> },
          ]}
        />
      </div>
    </div>
  );
}

function Tall({ n }: { n: number }) {
  return (
    <div className="p-6 space-y-3">
      <div className="text-3xl font-bold tracking-tight">Slide {n}</div>
      <p className="text-slate-600 text-sm">
        With <code>fullHeight</code>, the widget fills its parent's available height. The slide
        body scrolls vertically; when the user scrolls past the edges on mobile, it hands off to
        the page.
      </p>
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-slate-200 p-3 text-sm">
          Item {i + 1}
        </div>
      ))}
    </div>
  );
}
