import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";

export const Route = createFileRoute("/demo/basic")({ component: BasicDemo });

function BasicDemo() {
  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Basic</h1>
        <p className="text-slate-600">
          A widget with four simple slides. No overview, no drill-down — just data.
        </p>
        <MultiWidget
          eyebrow="Demo"
          title="Basic slides"
          hasSelection={false}
          onPrev={() => {}}
          showOverview={false}
          slides={[
            { key: "1", tabTitle: "Mon", content: <Card label="Monday" value="$120" /> },
            { key: "2", tabTitle: "Tue", content: <Card label="Tuesday" value="$84" /> },
            { key: "3", tabTitle: "Wed", content: <Card label="Wednesday" value="$210" /> },
            { key: "4", tabTitle: "Thu", content: <Card label="Thursday" value="$45" /> },
            { key: "5", tabTitle: "Fri", content: <Card label="Friday" value="$163" /> },
          ]}
        />
      </div>
    </DocsLayout>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-6">
      <div className="text-xs uppercase tracking-wider text-slate-500">{label}</div>
      <div className="mt-2 text-4xl font-bold tracking-tight">{value}</div>
      <p className="mt-4 text-sm text-slate-600">
        Slide content is fully owned by the caller. Pass any React node.
      </p>
    </div>
  );
}
