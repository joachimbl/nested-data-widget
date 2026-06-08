import { createFileRoute } from "@tanstack/react-router";
import { categories, ExploreRow, ReceiptList, INITIAL_DREAMS } from "./budget";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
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
    <div className="h-screen w-screen flex bg-cream-50 text-mint-950 overflow-hidden">
      <AppSidebar />
      <main className="flex-1 min-w-0 min-h-0 pb-16 md:pb-0">
        <CategoryPostsCarousel
          categories={categories}
          dreams={INITIAL_DREAMS}
          onNavigate={() => {}}
          ExploreRow={ExploreRow}
          ReceiptList={ReceiptList}
          fullHeight
          showOverview={false}
        />
      </main>
      <AppBottomNav />
    </div>
  );
}
