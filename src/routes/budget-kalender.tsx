import { createFileRoute } from "@tanstack/react-router";
import { BudgetPage } from "./budget";

export const Route = createFileRoute("/budget-kalender")({
  head: () => ({
    meta: [
      { title: "Kalender — Myntr" },
      { name: "description", content: "Se dine budgetterede betalinger måned for måned." },
    ],
  }),
  component: () => <BudgetPage initialView={{ level: "calendar" }} />,
});
