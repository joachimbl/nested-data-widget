import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";
import { useBudgetSlides } from "@/components/demo-data";

export const Route = createFileRoute("/demo/responsive")({ component: ResponsiveDemo });

function ResponsiveDemo() {
  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Responsive behaviour
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">One widget, three widths</h1>
          <p className="mt-2 text-slate-600">
            The widget uses <code>@container</code> queries, not viewport breakpoints, so it
            responds to the size of <em>its parent</em>. The three frames below render the same
            drill-down widget at mobile (360px), tablet (640px) and desktop (1000px) widths so you
            can compare them side by side.
          </p>
          <ul className="mt-4 text-sm text-slate-700 space-y-1 list-disc pl-5">
            <li>
              <strong>&lt; 640px:</strong> every slide is full width. The dark overview slide is
              hidden (<code>hideOnNarrow</code>).
            </li>
            <li>
              <strong>≥ 640px:</strong> slides are 1/2 width — two visible at a time.
            </li>
            <li>
              <strong>≥ 960px:</strong> each slide uses its <code>size</code> prop (default 1/3,
              detail slide 2/3). Overview slide appears.
            </li>
          </ul>
        </header>

        <Frame label="Mobile · 360px" width={360}>
          <Demo />
        </Frame>
        <Frame label="Small tablet · 640px" width={640}>
          <Demo />
        </Frame>
        <Frame label="Desktop · 1000px" width={1000}>
          <Demo />
        </Frame>
      </div>
    </DocsLayout>
  );
}

function Demo() {
  const { slides, hasSelection, onPrev } = useBudgetSlides();
  return (
    <MultiWidget
      eyebrow="November"
      title="Budget"
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
    />
  );
}

function Frame({
  label,
  width,
  children,
}: {
  label: string;
  width: number;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-xs font-mono text-slate-500 mb-2">{label}</div>
      <div className="rounded-2xl border border-dashed border-slate-300 p-3 bg-slate-50 overflow-x-auto">
        <div style={{ width }} className="max-w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
