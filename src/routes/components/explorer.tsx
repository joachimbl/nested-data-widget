import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { CategoryPostsCarousel } from "@/components/category-posts-carousel";
import { categories, ExploreRow, ReceiptList, INITIAL_DREAMS } from "../budget";

export const Route = createFileRoute("/components/explorer")({
  head: () => ({
    meta: [
      { title: "Fullpage explorer — Komponenter" },
      { name: "description", content: "Dokumentation for fullpage CategoryPostsCarousel." },
    ],
  }),
  component: ExplorerDocsPage,
});

function ExplorerDocsPage() {
  return (
    <div className="min-h-screen flex bg-cream-50 text-mint-950">
      <AppSidebar />
      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <div className="mx-auto max-w-5xl px-6 py-10 space-y-10">
          <header className="space-y-2">
            <div className="text-xs uppercase tracking-[0.18em] font-bold text-mint-950/50">
              Komponent
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight">
              Fullpage explorer
            </h1>
            <p className="text-mint-950/70 max-w-prose">
              <code className="bg-cream-100 rounded px-1.5 py-0.5">CategoryPostsCarousel</code>{" "}
              fylder hele viewporten og lader brugeren navigere fra kategori
              til poster til kvitteringer i en sammenhængende drill-down.
            </p>
          </header>

          <div className="rounded-2xl border border-cream-300 bg-white p-5">
            <h3 className="font-bold mb-3">Konfiguration</h3>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["categories", "Category[]"],
                  ["dreams", "Dream[]"],
                  ["fullHeight", "true"],
                  ["showOverview", "false"],
                  ["ExploreRow", "Komponent for række"],
                  ["ReceiptList", "Komponent for kvitteringer"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-cream-200 last:border-0">
                    <td className="px-1 py-2 font-mono text-mint-950/70 w-48">{k}</td>
                    <td className="px-1 py-2 font-mono">
                      <code className="bg-cream-100 rounded px-1.5 py-0.5">{v}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className="space-y-3">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Eksempel
                </h2>
                <p className="text-mint-950/70">
                  Embedded preview. Åbn{" "}
                  <Link
                    to="/budget-explorer"
                    className="underline decoration-mint-700 underline-offset-2 font-bold"
                  >
                    fuld demo
                  </Link>{" "}
                  for hele viewport-oplevelsen.
                </p>
              </div>
              <Link
                to="/budget-explorer"
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-mint-950 text-cream-50 px-4 py-2 text-sm font-bold hover:bg-mint-800"
              >
                Åbn demo <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-cream-300 bg-white overflow-hidden h-[640px]">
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
          </section>
        </div>
      </main>
      <AppBottomNav />
    </div>
  );
}
