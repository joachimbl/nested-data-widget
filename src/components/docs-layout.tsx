import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS: { to: string; label: string }[] = [
  { to: "/", label: "Docs" },
  { to: "/demo/inline", label: "Inline" },
  { to: "/demo/fullpage", label: "Full page" },
  { to: "/demo/hero", label: "Hero" },
  { to: "/demo/responsive", label: "Responsive" },
  { to: "/demo/levels", label: "Levels" },
  { to: "/demo/sidenav", label: "Sidenav" },
  { to: "/demo/map", label: "Map" },
  { to: "/demo/playground", label: "Playground" },
];

export function DocsLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link to="/" className="font-bold tracking-tight truncate" onClick={() => setOpen(false)}>
            Data Drill-Down<span className="text-slate-400"> Widget</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 grid grid-cols-2 sm:grid-cols-3 gap-1 text-sm">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 py-8 px-4 text-center text-sm text-slate-500">
        MIT licensed · Open source · Made by{" "}
        <a
          href="https://www.linkedin.com/in/joachimblicher"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-slate-900"
        >
          Joachim Blicher
        </a>{" "}
        for{" "}
        <a
          href="https://myntr.dk"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-slate-900"
        >
          myntr.dk
        </a>
      </footer>
    </div>
  );
}

function NavLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      activeProps={{ className: "bg-slate-100 text-slate-900" }}
      inactiveProps={{ className: "text-slate-600 hover:text-slate-900 hover:bg-slate-50" }}
      activeOptions={{ exact: true }}
      className="px-3 py-2 rounded-md"
    >
      {children}
    </Link>
  );
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-slate-950 text-slate-50 text-[13px] leading-relaxed p-4 my-4">
      <code>{children}</code>
    </pre>
  );
}
