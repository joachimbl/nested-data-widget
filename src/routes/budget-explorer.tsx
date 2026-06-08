import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, ExploreRow, ReceiptList, INITIAL_DREAMS } from "./budget";
import { BudgetNav, BudgetBottomNav } from "@/components/budget-nav";
import { CategoryPostsCarousel } from "@/components/category-posts-carousel";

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
    <div className="h-screen w-screen flex flex-col bg-cream-50 text-mint-950 overflow-hidden">
      <header className="border-b border-cream-300 bg-white/70 backdrop-blur shrink-0">
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl tracking-tight font-bold">myntr.</Link>
          <nav className="flex items-center gap-1 text-sm font-bold">
            <Link to="/dashboard" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Dashboard</Link>
            <Link to="/budget" className="px-3 py-1.5 rounded-full hover:bg-cream-100 text-mint-950/70">Budget</Link>
            <Link to="/budget-explorer" className="px-3 py-1.5 rounded-full bg-mint-950 text-cream-50">Udforsker</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 min-h-0">
        <div className="h-full">
          <CategoryPostsCarousel
            categories={categories}
            dreams={INITIAL_DREAMS}
            onNavigate={() => {}}
            ExploreRow={ExploreRow}
            ReceiptList={ReceiptList}
            fullHeight
            showOverview={false}
          />
        </div>
      </main>
    </div>
  );
}
