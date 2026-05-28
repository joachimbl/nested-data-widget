import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid place-items-center h-9 w-9 rounded-2xl bg-mint-950 text-mint-300 font-display font-black">
            m
          </span>
          <span className="font-display font-extrabold text-xl tracking-tight">Myntr</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#funktioner" className="hover:text-mint-700">Funktioner</a>
          <a href="#droemme" className="hover:text-mint-700">Drømme</a>
          <a href="#sikkerhed" className="hover:text-mint-700">Sikkerhed</a>
          <a href="#faq" className="hover:text-mint-700">FAQ</a>
          <Link to="/dashboard" className="hover:text-mint-700">Dashboard</Link>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#venteliste"
            className="hidden sm:inline-flex items-center rounded-full border border-foreground/10 px-4 py-2 text-sm font-medium hover:bg-cream-200"
          >
            Log ind
          </a>
          <a
            href="#venteliste"
            className="inline-flex items-center rounded-full bg-mint-950 text-mint-100 px-4 py-2 text-sm font-semibold hover:bg-mint-900 transition"
          >
            Skriv dig op
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-9 w-9 rounded-2xl bg-mint-950 text-mint-300 font-display font-black">m</span>
            <span className="font-display font-extrabold text-xl">Myntr</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Bygget af danskere. For danskere. Flere myntr til dine drømme.
          </p>
        </div>
        {[
          { h: "Produkt", l: ["Funktioner", "Drømme", "Sikkerhed", "Dashboard"] },
          { h: "Selskab", l: ["Om os", "Artikler", "Presse", "Kontakt"] },
          { h: "Juridisk", l: ["Privatliv", "Vilkår", "Sikkerhed", "Cookies"] },
        ].map((c) => (
          <div key={c.h}>
            <div className="font-display font-bold mb-3">{c.h}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {c.l.map((i) => <li key={i}><a href="#" className="hover:text-foreground">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Myntr · Registreret under PSD2 · MitID-godkendt · Bygget i Danmark
      </div>
    </footer>
  );
}
