import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";
import { useRecipeSlides } from "@/components/demo-data";

export const Route = createFileRoute("/demo/fullpage")({
  head: () => ({
    meta: [
      { title: "Full-page recipes — MultiWidget demo" },
      { name: "description", content: "MultiWidget filling the viewport as a full-page recipe explorer. Drill cookbook → recipe → step." },
      { property: "og:title", content: "Full-page recipes — MultiWidget demo" },
      { property: "og:description", content: "Use MultiWidget as a full-height app surface, not just a card." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/fullpage" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/fullpage" }],
  }),
  component: FullPageDemo,
});

function FullPageDemo() {
  const { slides, hasSelection, onPrev } = useRecipeSlides();
  return (
    <DocsLayout>
      <div className="h-[calc(100vh-3.5rem)] flex flex-col bg-white">
        <div className="px-4 h-10 flex items-center text-xs text-slate-500 shrink-0">
          Full-page · recipes
        </div>
        <div className="flex-1 min-h-0 p-4">
          <MultiWidget
            eyebrow="Cookbook"
            title="Recipes"
            slides={slides}
            hasSelection={hasSelection}
            onPrev={onPrev}
            fullHeight
          />
        </div>
      </div>
    </DocsLayout>
  );
}
