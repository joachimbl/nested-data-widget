import { createFileRoute, Link } from "@tanstack/react-router";
import { MultiWidget } from "@/components/multi-widget";
import { useRecipeSlides } from "@/components/demo-data";

export const Route = createFileRoute("/demo/fullpage")({ component: FullPageDemo });

function FullPageDemo() {
  const { slides, hasSelection, onPrev } = useRecipeSlides();
  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200 px-4 h-12 flex items-center justify-between text-sm shrink-0">
        <Link to="/" className="font-bold">
          ← Back to docs
        </Link>
        <span className="text-slate-500">Full-page · recipes</span>
      </header>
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
  );
}
