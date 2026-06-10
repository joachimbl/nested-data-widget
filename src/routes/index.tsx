import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { CodeBlock, DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Data Drill-Down Widget — Responsive React Component" },
      {
        name: "description",
        content:
          "Open-source responsive React component for drilling into levels of complex data. Built for finance dashboards. MIT licensed.",
      },
      { property: "og:title", content: "Data Drill-Down Widget — Responsive React Component" },
      {
        property: "og:description",
        content:
          "Open-source responsive React component for drilling into levels of complex data. MIT.",
      },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Data Drill-Down Widget",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          description:
            "Open-source responsive React component that lets users drill into levels of complex data.",
          license: "https://opensource.org/licenses/MIT",
          author: {
            "@type": "Person",
            name: "Joachim Blicher",
            url: "https://www.linkedin.com/in/joachimblicher",
          },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Works with any React stack?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. MultiWidget is a plain React 18/19 component. Drop it into Next.js, Vite, TanStack Start, Remix/React Router v7, Astro or Inertia. Hard requirements are React 18+ and Tailwind CSS — nothing else.",
              },
            },
            {
              "@type": "Question",
              name: "What kind of data can I pass in?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Anything renderable. Each slide takes a content: React.ReactNode, so you can pass text, lists, forms, charts, images or nested components. The widget owns no data — you map your own array into slides.",
              },
            },
          ],
        }),
      },
    ],
  }),
});


function HomePage() {
  return (
    <DocsLayout>
      <Hero />
      <PowerDemo />
      <Story />
      <Section id="quickstart" title="Quick start">
        <p>
          The package is a single React file: <code>src/components/multi-widget.tsx</code>. It
          depends only on <code>react</code>, <code>embla-carousel-react</code> and{" "}
          <code>lucide-react</code>. Install the deps and copy the file in.
        </p>
        <CodeBlock>{`# 1. Install peer deps
bun add react embla-carousel-react lucide-react
# or: npm install / pnpm add / yarn add

# 2. Copy the component
curl -o src/components/multi-widget.tsx \\
  https://raw.githubusercontent.com/<you>/multi-widget/main/src/components/multi-widget.tsx`}</CodeBlock>
        <p>
          Tailwind CSS (v3 or v4) is required — all styling is utility classes. Then import and
          render:
        </p>
        <CodeBlock>{`import { MultiWidget } from "@/components/multi-widget";

<MultiWidget
  eyebrow="Inbox"
  title="Today"
  hasSelection={false}
  onPrev={() => {}}
  slides={[
    { key: "a", content: <div className="p-4">Slide A</div> },
    { key: "b", content: <div className="p-4">Slide B</div> },
    { key: "c", content: <div className="p-4">Slide C</div> },
  ]}
/>`}</CodeBlock>
        <LiveBasic />
      </Section>

      <Section id="stacks" title="Works with any React stack">
        <p>
          MultiWidget is a plain React 18/19 component — no framework lock-in. Drop it into any
          setup that renders React + Tailwind.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-3">Stack</th>
                <th className="p-3">Status</th>
                <th className="p-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <StackRow stack="Next.js (App or Pages)" status="✅" note={`Add "use client" in App router.`} />
              <StackRow stack="Vite + React" status="✅" note="Drop-in." />
              <StackRow stack="TanStack Start" status="✅" note="This repo is built with it." />
              <StackRow stack="Remix / React Router v7" status="✅" note="Client component (Embla is browser-only)." />
              <StackRow stack="Astro" status="✅" note="React island: client:load or client:visible." />
              <StackRow stack="Laravel + Inertia (React)" status="✅" note="Drop into any Inertia page." />
              <StackRow stack="Laravel Blade / Livewire" status="⚠️" note="Needs a React island wrapper." />
              <StackRow stack="Vue / Svelte / Angular" status="❌" note="Would need a port — Embla wiring is small." />
            </tbody>
          </table>
        </div>
        <p>
          Hard requirements: <strong>React 18+</strong> and <strong>Tailwind CSS</strong>. Nothing
          else.
        </p>
      </Section>

      <Section id="data" title="What kind of data can I pass in?">
        <p>
          Anything renderable. Each slide accepts a <code>content: React.ReactNode</code>, so you
          can put text, lists, forms, charts, images, nested components — whatever. The widget
          itself owns no data; you build slides from your own state.
        </p>
        <CodeBlock>{`type MultiWidgetSlide = {
  key: string;            // stable react key
  content: React.ReactNode; // anything you want to render
  tabTitle?: string;      // small label at the top of the slide
  onBack?: () => void;    // shows a back arrow (top-left)
  onEdit?: () => void;    // shows a "..." button (top-right)
  editLabel?: string;     // aria-label for the edit button
  variant?: "default" | "dark";
  size?: "1/4" | "1/3" | "1/2" | "2/3" | "3/4" | "full"; // desktop width
  wide?: boolean;         // shortcut for size: "2/3"
  hideOnNarrow?: boolean; // hide this slide on small containers
};`}</CodeBlock>
        <p>
          To "throw data at it", map your array into slides and let React reconcile by{" "}
          <code>key</code>:
        </p>
        <CodeBlock>{`const slides = items.map((item) => ({
  key: item.id,
  tabTitle: item.title,
  content: <ItemBody item={item} />,
}));`}</CodeBlock>
      </Section>

      <Section id="options" title="Per-slide options (edit, back, label)">
        <p>
          Each slide can opt in to chrome elements. They render as sticky overlays on top of the
          slide content.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <code>onBack</code> — a circular back arrow in the top-left corner.
          </li>
          <li>
            <code>onEdit</code> + <code>editLabel</code> — a "•••" button in the top-right corner.
          </li>
          <li>
            <code>tabTitle</code> — a small uppercase label centred at the top, separated from the
            body by a hairline.
          </li>
          <li>
            <code>variant: "dark"</code> — a dark slide background (used for overview / hero
            slides).
          </li>
        </ul>
        <CodeBlock>{`{
  key: "edit-me",
  tabTitle: "Settings",
  onBack: () => navigate(-1),
  onEdit: () => openEditor(),
  editLabel: "Edit settings",
  content: <Settings />,
}`}</CodeBlock>
        <p>
          See it live: <DemoLink to="/demo/inline">inline drill-down demo</DemoLink>.
        </p>
      </Section>

      <Section id="widths" title="Slide widths">
        <p>
          On desktop, slides take ~1/3 of the container. Pass <code>wide</code> to make a slide
          take ~2/3 instead — useful for a "detail" slide. Pass <code>hideOnNarrow</code> to hide a
          slide on small containers; combine with the <code>mobileHeader</code> prop to render an
          alternative on mobile.
        </p>
        <CodeBlock>{`slides={[
  { key: "overview", variant: "dark", hideOnNarrow: true, content: <Overview /> },
  { key: "list", content: <List /> },
  { key: "detail", wide: true, content: <Detail /> },
]}`}</CodeBlock>
      </Section>

      <Section id="layout" title="Layout: inline vs full-page">
        <p>
          By default the widget renders as an inline card with a fixed height of <code>440px</code>
          and rounded corners. To make it fill its parent (a full-page explorer, for example), pass{" "}
          <code>fullHeight</code>. The parent must be a flex/height context.
        </p>
        <CodeBlock>{`// Inline (default)
<MultiWidget {...props} />

// Full page — fills parent height, no fixed 440px
<div className="h-screen flex flex-col">
  <MultiWidget {...props} fullHeight />
</div>`}</CodeBlock>
        <p>
          Live: <DemoLink to="/demo/inline">inline</DemoLink> ·{" "}
          <DemoLink to="/demo/fullpage">full page</DemoLink>.
        </p>
      </Section>

      <Section id="hero" title="Hero band">
        <p>
          Pass <code>hero</code> to render the widget as a full-bleed coloured band. The first
          slide becomes transparent so the band colour shows through it. Customise the colour with{" "}
          <code>heroBg</code> (a Tailwind class).
        </p>
        <CodeBlock>{`<MultiWidget {...props} hero heroBg="bg-indigo-700" />`}</CodeBlock>
        <p>
          Live: <DemoLink to="/demo/hero">hero demo</DemoLink>.
        </p>
      </Section>

      <Section id="drilldown" title="Selection / drill-down">
        <p>
          The widget itself is stateless about what is selected. You own the selection state and
          rebuild the <code>slides</code> array when it changes. Tell the widget about it with two
          props:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <code>hasSelection: boolean</code> — true when the user has drilled past the first
            slide. This blurs the overview slide and changes the prev button to walk back in your
            hierarchy.
          </li>
          <li>
            <code>onPrev: () =&gt; void</code> — called when the user clicks the prev button or
            scrolls back to the first slide.
          </li>
        </ul>
        <CodeBlock>{`const [selected, setSelected] = useState<Item | null>(null);

const slides = [
  { key: "overview", variant: "dark", content: <Overview /> },
  { key: "list", content: <List onPick={setSelected} /> },
  ...(selected ? [{ key: selected.id, wide: true, content: <Detail item={selected} /> }] : []),
];

<MultiWidget
  slides={slides}
  hasSelection={selected !== null}
  onPrev={() => setSelected(null)}
  {...rest}
/>`}</CodeBlock>
        <p>
          Need more depth? <DemoLink to="/demo/levels">See the 2-to-5 level demo</DemoLink>, or
          try the <DemoLink to="/demo/playground">live playground</DemoLink> — paste bullet text
          and see it as a drill-down at any depth.
        </p>
      </Section>

      <Section id="props" title="Props reference">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-3">Prop</th>
                <th className="p-3">Type</th>
                <th className="p-3">Default</th>
                <th className="p-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <Row name="eyebrow" type="string" def="—" desc="Small uppercase label above the title." />
              <Row name="title" type="string" def="—" desc="Large widget title." />
              <Row name="slides" type="MultiWidgetSlide[]" def="—" desc="The slides shown left-to-right." />
              <Row name="hasSelection" type="boolean" def="—" desc="True when drilled in. Drives blur + prev-button behaviour." />
              <Row name="onPrev" type="() => void" def="—" desc="Walk one step back in the caller-owned selection." />
              <Row name="fullHeight" type="boolean" def="false" desc="Fill parent height instead of using 440px card." />
              <Row name="showCover" type="boolean" def="true" desc="Show or hide the cover (first) slide. On mobile a cover with hideOnNarrow renders as a block above the widget automatically." />
              <Row name="hero" type="boolean" def="false" desc="Render as a full-bleed coloured band." />
              <Row name="heroBg" type="string" def="bg-slate-900" desc="Tailwind class for the hero band background." />
              <Row name="mobileHeader" type="ReactNode" def="—" desc="Content shown above the carousel on mobile only." />
            </tbody>
          </table>
        </div>
      </Section>
    </DocsLayout>
  );
}

function Hero() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Open-source · MIT · Responsive React
        </div>
        <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">
          Data Drill-Down Widget
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600 whitespace-pre-line">
          A better way for users to dive into multiple levels of complex data.{"\n"}— dashboards, taxonomies, geo-data, finance reports. One file. Three deps. Fully responsive {"->"} Optimised for the best experience across devices.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-slate-500">
          Made by{" "}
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
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#power"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            See it in action
          </a>
          <a
            href="#quickstart"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
          >
            Quick start
          </a>
          <Link
            to="/demo/playground"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
          >
            Playground
          </Link>
        </div>
      </div>
    </div>
  );
}

function Story() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 border-b border-slate-100">
      <h2 className="text-2xl font-bold tracking-tight">Why this exists</h2>
      <div className="mt-4 space-y-3 text-slate-700 leading-relaxed text-[15px] max-w-3xl">
        <p>
          I built this while working on{" "}
          <a
            href="https://myntr.dk"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-900"
          >
            myntr.dk
          </a>
          , a finance product where users need to navigate deeply nested data: accounts → categories
          → transactions → splits. Traditional tables and accordions felt heavy and broke down on
          mobile.
        </p>
        <p>
          I wanted an interactive, almost playful, way for users to <em>dive</em> into complex
          financial data — one level at a time, with full context still visible. Nothing off the
          shelf did exactly that, so I open-sourced what I built.
        </p>
        <p className="text-sm text-slate-500">
          — Joachim Blicher
        </p>
      </div>
    </section>
  );
}

type Account = { id: string; name: string; balance: number };
type Txn = { id: string; name: string; amount: number };
const ACCOUNTS: { account: Account; txns: Txn[] }[] = [
  {
    account: { id: "ops", name: "Operating", balance: 184_220 },
    txns: [
      { id: "t1", name: "Stripe payout", amount: 12_430 },
      { id: "t2", name: "AWS", amount: -2_140 },
      { id: "t3", name: "Payroll", amount: -48_900 },
      { id: "t4", name: "Customer — Acme", amount: 9_800 },
    ],
  },
  {
    account: { id: "sav", name: "Savings", balance: 512_000 },
    txns: [
      { id: "t5", name: "Interest", amount: 1_240 },
      { id: "t6", name: "Transfer in", amount: 25_000 },
    ],
  },
  {
    account: { id: "tax", name: "Tax reserve", balance: 96_500 },
    txns: [
      { id: "t7", name: "VAT set aside", amount: 8_200 },
      { id: "t8", name: "Corp tax", amount: -22_000 },
    ],
  },
];

function fmt(n: number) {
  return (n < 0 ? "-" : "") + "$" + Math.abs(n).toLocaleString("en-US");
}

function PowerDemo() {
  const [accountId, setAccountId] = useState<string | null>(null);
  const [txnId, setTxnId] = useState<string | null>(null);

  const total = ACCOUNTS.reduce((s, a) => s + a.account.balance, 0);
  const selected = ACCOUNTS.find((a) => a.account.id === accountId) ?? null;
  const txn = selected?.txns.find((t) => t.id === txnId) ?? null;

  const slides = [
    {
      key: "overview",
      variant: "dark" as const,
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white">
          <div className="text-xs uppercase tracking-widest text-white/60">Total assets</div>
          <div className="mt-2 text-4xl font-bold">{fmt(total)}</div>
          <p className="mt-3 text-sm text-white/70">
            Drill into an account, then a transaction. Each level keeps context — no modal, no
            page change.
          </p>
        </div>
      ),
    },
    {
      key: "accounts",
      tabTitle: "Accounts",
      content: (
        <ul className="divide-y divide-slate-100">
          {ACCOUNTS.map((a) => (
            <li key={a.account.id}>
              <button
                onClick={() => {
                  setAccountId(a.account.id);
                  setTxnId(null);
                }}
                className={`w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between ${
                  accountId === a.account.id ? "bg-slate-50" : ""
                }`}
              >
                <span className="font-medium text-slate-900">{a.account.name}</span>
                <span className="text-sm text-slate-600">{fmt(a.account.balance)}</span>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    ...(selected
      ? [
          {
            key: "txns-" + selected.account.id,
            tabTitle: selected.account.name,
            onBack: () => {
              setAccountId(null);
              setTxnId(null);
            },
            content: (
              <ul className="divide-y divide-slate-100">
                {selected.txns.map((t) => (
                  <li key={t.id}>
                    <button
                      onClick={() => setTxnId(t.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between ${
                        txnId === t.id ? "bg-slate-50" : ""
                      }`}
                    >
                      <span className="text-slate-900">{t.name}</span>
                      <span
                        className={`text-sm tabular-nums ${
                          t.amount < 0 ? "text-rose-600" : "text-emerald-600"
                        }`}
                      >
                        {fmt(t.amount)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    ...(txn && selected
      ? [
          {
            key: "txn-" + txn.id,
            tabTitle: "Transaction",
            wide: true,
            onBack: () => setTxnId(null),
            content: (
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-slate-500">
                  {selected.account.name}
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-900">{txn.name}</div>
                <div
                  className={`mt-1 text-3xl font-bold tabular-nums ${
                    txn.amount < 0 ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {fmt(txn.amount)}
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-slate-500">Account</dt>
                    <dd className="text-slate-900">{selected.account.name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Reference</dt>
                    <dd className="text-slate-900 font-mono">{txn.id.toUpperCase()}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Type</dt>
                    <dd className="text-slate-900">{txn.amount < 0 ? "Outflow" : "Inflow"}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Status</dt>
                    <dd className="text-emerald-600">Posted</dd>
                  </div>
                </dl>
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <section id="power" className="border-b border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Live example
        </div>
        <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">
          Three levels of finance data, one widget
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Click an account, then a transaction. The widget walks you in and back out — and stays
          responsive on mobile.
        </p>
        <div className="mt-6">
          <MultiWidget
            eyebrow="Q3 2026"
            title="Cash position"
            hasSelection={accountId !== null}
            onPrev={() => {
              if (txnId) setTxnId(null);
              else setAccountId(null);
            }}
            slides={slides}
          />
        </div>
      </div>
    </section>
  );
}


function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-12 border-b border-slate-100">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-3 text-slate-700 leading-relaxed text-[15px]">{children}</div>
    </section>
  );
}

function Row({ name, type, def, desc }: { name: string; type: string; def: string; desc: string }) {
  return (
    <tr>
      <td className="p-3 font-mono text-xs text-slate-900">{name}</td>
      <td className="p-3 font-mono text-xs text-slate-600">{type}</td>
      <td className="p-3 font-mono text-xs text-slate-500">{def}</td>
      <td className="p-3 text-slate-700">{desc}</td>
    </tr>
  );
}

function StackRow({ stack, status, note }: { stack: string; status: string; note: string }) {
  return (
    <tr>
      <td className="p-3 font-medium text-slate-900">{stack}</td>
      <td className="p-3 text-center">{status}</td>
      <td className="p-3 text-slate-600">{note}</td>
    </tr>
  );
}

function DemoLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-slate-900 underline underline-offset-2 hover:text-slate-600">
      {children}
    </Link>
  );
}

function LiveBasic() {
  return (
    <div className="my-6">
      <MultiWidget
        eyebrow="Demo"
        title="A simple widget"
        hasSelection={false}
        onPrev={() => {}}
        showCover={false}
        slides={[
          { key: "a", tabTitle: "One", content: <Pad>Slide one</Pad> },
          { key: "b", tabTitle: "Two", content: <Pad>Slide two</Pad> },
          { key: "c", tabTitle: "Three", content: <Pad>Slide three</Pad> },
          { key: "d", tabTitle: "Four", content: <Pad>Slide four</Pad> },
        ]}
      />
    </div>
  );
}

function Pad({ children }: { children: ReactNode }) {
  return (
    <div className="p-6 text-slate-700">
      <div className="text-3xl font-bold tracking-tight text-slate-900">{children}</div>
      <p className="mt-3 text-sm text-slate-600">
        Slide content is just React. Put whatever you want here.
      </p>
    </div>
  );
}
