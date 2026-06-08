import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";

export const Route = createFileRoute("/demo/inline")({ component: InlineDemo });

function InlineDemo() {
  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Inline widget</h1>
        <p className="text-slate-600">
          Default mode: a 440px-tall rounded card. Sits inline in normal page flow alongside
          other content.
        </p>

        <article className="prose max-w-none">
          <p className="text-slate-700">
            Some body text above the widget. The widget is just a regular block element here. It
            doesn't take over the page — it's part of the document flow, with its own
            scroll-handling for the slide content.
          </p>
        </article>

        <MultiWidget
          eyebrow="Inline"
          title="Card-mode widget"
          hasSelection={false}
          onPrev={() => {}}
          showOverview={false}
          slides={[
            { key: "a", tabTitle: "Intro", content: <Body>This is the default inline mode.</Body> },
            { key: "b", tabTitle: "Specs", content: <Body>Height is fixed to 440px.</Body> },
            { key: "c", tabTitle: "More", content: <Body>Border, rounded-3xl corners.</Body> },
          ]}
        />

        <article className="prose max-w-none">
          <p className="text-slate-700">
            More body text below. Notice the widget never escapes its container.
          </p>
        </article>
      </div>
    </DocsLayout>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-6">
      <p className="text-slate-700">{children}</p>
    </div>
  );
}
