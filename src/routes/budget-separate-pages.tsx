import { createFileRoute } from "@tanstack/react-router";
import { BudgetPage } from "./budget";

export const Route = createFileRoute("/budget-separate-pages")({
  head: () => ({
    meta: [
      { title: "Budget separate pages demo — Myntr" },
      { name: "description", content: "Demo: budget med separate sider for hvert niveau." },
    ],
  }),
  component: () => <BudgetPage hideOverview />,
});
