import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <Link to="/" className="font-bold tracking-tight">
            Data Drill-Down<span className="text-slate-400"> Widget</span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <NavLink to="/">Docs</NavLink>
            <NavLink to="/demo/inline">Inline</NavLink>
            <NavLink to="/demo/fullpage">Full page</NavLink>
            <NavLink to="/demo/hero">Hero</NavLink>
            <NavLink to="/demo/responsive">Responsive</NavLink>
            <NavLink to="/demo/levels">Levels</NavLink>
            <NavLink to="/demo/sidenav">Sidenav</NavLink>
            <NavLink to="/demo/map">Map</NavLink>
            <NavLink to="/demo/playground">Playground</NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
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

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      activeProps={{ className: "bg-slate-100 text-slate-900" }}
      inactiveProps={{ className: "text-slate-600 hover:text-slate-900" }}
      activeOptions={{ exact: true }}
      className="px-3 py-1.5 rounded-md"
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
