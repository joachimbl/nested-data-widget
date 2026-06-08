import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { MoreHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { APP_NAV_ITEMS } from "./app-sidebar";

const PRIMARY_PATHS = ["/dashboard", "/savings-tips", "/budget-explorer", "/budget"] as const;
const PRIMARY = PRIMARY_PATHS.map((p) => APP_NAV_ITEMS.find((i) => i.to === p)!);
const REST = APP_NAV_ITEMS.filter(
  (i) => !PRIMARY_PATHS.includes(i.to as (typeof PRIMARY_PATHS)[number]),
);

/** Mobile-only bottom nav with 4 primary tabs + 'Mere' that opens a sheet. */
export function AppBottomNav() {
  const path = useRouter().state.location.pathname;
  const [open, setOpen] = useState(false);
  const moreActive = REST.some((i) => i.to === path);

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-[80] bg-sidebar text-sidebar-foreground border-t border-black/10 pb-[env(safe-area-inset-bottom)]"
      aria-label="Navigation"
    >
      <ul className="grid grid-cols-5">
        {PRIMARY.map(({ to, label, Icon }) => {
          const active = path === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold transition-colors ${
                  active
                    ? "text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/60"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className={`w-full flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold transition-colors ${
                  moreActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/60"
                }`}
              >
                <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
                <span>Mere</span>
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="bg-sidebar text-sidebar-foreground border-t border-black/10 rounded-t-2xl">
              <SheetHeader>
                <SheetTitle className="text-sidebar-foreground text-left">Mere</SheetTitle>
              </SheetHeader>
              <ul className="mt-4 grid grid-cols-2 gap-2 pb-[env(safe-area-inset-bottom)]">
                {REST.map(({ to, label, Icon }) => {
                  const active = path === to;
                  return (
                    <li key={to}>
                      <Link
                        to={to}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "hover:bg-sidebar-accent/60 text-sidebar-foreground/80"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </nav>
  );
}
