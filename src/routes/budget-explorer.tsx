import { createFileRoute, Link } from "@tanstack/react-router";
import { CategoryPostsTabs, categories } from "./budget";

export const Route = createFileRoute("/budget-explorer")({
  head: () => ({
    meta: [
      { title: "Budget udforsker — myntr" },
      { name: "description", content: "Udforsk kategorier, poster og kvitteringer i fuld bredde." },
    ],
  }),
  component: BudgetExplorerPage,
});

function BudgetExplorerPage() {
  return (
    <div className="h-screen flex flex-col bg-cream-50 text-mint-950">
      <header className="border-b border-cream-300 bg-white/70 backdrop-blur shrink-0">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">myntr.</Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/dashboard" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Dashboard</Link>
            <Link to="/budget" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Budget</Link>
            <Link to="/budget-explorer" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">Udforsker</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 min-h-0">
        <CategoryPostsTabs categories={categories} onNavigate={() => {}} layout="full" />
      </main>
    </div>
  );
}
