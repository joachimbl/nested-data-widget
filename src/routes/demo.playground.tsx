import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget } from "@/components/multi-widget";

export const Route = createFileRoute("/demo/playground")({
  head: () => ({
    meta: [
      { title: "Playground — MultiWidget" },
      {
        name: "description",
        content:
          "Paste indented bullets and instantly see them as a drill-down carousel. Build arbitrarily deep hierarchies in seconds.",
      },
      { property: "og:title", content: "MultiWidget Playground" },
      {
        property: "og:description",
        content: "Bullet text → live drill-down widget. Try any depth.",
      },
    ],
  }),
  component: PlaygroundPage,
});

/** A node in the parsed tree. */
type Node = {
  id: string;
  label: string;
  children: Node[];
};

/**
 * Parse indented bullet text into a tree.
 * - Lines starting with `-`, `*` or `•` are bullets.
 * - Indentation (any mix of spaces/tabs) determines depth.
 * - Tabs count as 4 spaces.
 */
function parseBullets(text: string): Node[] {
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  const roots: Node[] = [];
  const stack: { node: Node; indent: number }[] = [];
  let counter = 0;

  for (const raw of lines) {
    const match = raw.match(/^([ \t]*)[-*•]\s+(.*)$/);
    if (!match) continue;
    const indent = match[1].replace(/\t/g, "    ").length;
    const label = match[2].trim();
    if (!label) continue;

    const node: Node = { id: `n${counter++}`, label, children: [] };

    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();

    if (stack.length === 0) roots.push(node);
    else stack[stack.length - 1].node.children.push(node);

    stack.push({ node, indent });
  }
  return roots;
}

/** Walk a path of indices down the tree, returning the nodes at each level. */
function walk(roots: Node[], path: number[]): Node[] {
  const out: Node[] = [];
  let level = roots;
  for (const idx of path) {
    const n = level[idx];
    if (!n) break;
    out.push(n);
    level = n.children;
  }
  return out;
}

const DEFAULT_TEXT = `- 2026
  - January
    - Food
      - Groceries
      - Restaurants
    - Transport
      - Train
      - Taxi
  - February
    - Food
    - Rent
- 2025
  - December
    - Gifts
    - Travel`;

function PlaygroundPage() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [path, setPath] = useState<number[]>([]);

  const tree = useMemo(() => parseBullets(text), [text]);

  // Reset path if it goes out of bounds when the text changes.
  const safePath = useMemo(() => {
    const out: number[] = [];
    let level = tree;
    for (const idx of path) {
      if (!level[idx]) break;
      out.push(idx);
      level = level[idx].children;
    }
    return out;
  }, [tree, path]);

  const trail = walk(tree, safePath);

  const slides = [
    {
      key: "root",
      variant: "dark" as const,
      tabTitle: "Root",
      content: <ListSlide items={tree} onPick={(i) => setPath([i])} active={safePath[0]} />,
    },
    ...trail.map((node, depth) => {
      const isLeaf = node.children.length === 0;
      return {
        key: `${depth}-${node.id}`,
        tabTitle: `L${depth + 1}`,
        wide: isLeaf,
        content: isLeaf ? (
          <LeafSlide trail={trail} />
        ) : (
          <ListSlide
            items={node.children}
            active={safePath[depth + 1]}
            onPick={(i) => setPath([...safePath.slice(0, depth + 1), i])}
          />
        ),
      };
    }),
  ];

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Playground
          </div>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Bullet text → drill-down
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Edit the bullets on the left. Each level of indentation becomes a deeper slide in the
            widget on the right. Click any item to drill down.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Outline
            </label>
            <textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setPath([]);
              }}
              spellCheck={false}
              className="w-full h-[440px] rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[13px] leading-relaxed outline-none focus:border-slate-400"
            />
            <p className="text-xs text-slate-500">
              Use <code>-</code>, <code>*</code> or <code>•</code> and indent with spaces or tabs.
            </p>
          </div>

          <div>
            <MultiWidget
              eyebrow="Playground"
              title={trail.length ? trail[trail.length - 1].label : "Pick anything"}
              hasSelection={safePath.length > 0}
              onPrev={() => setPath(safePath.slice(0, -1))}
              showOverview
              slides={slides}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="font-semibold">How it works</h2>
          <p className="mt-2 text-sm text-slate-600">
            The playground parses your bullets into a tree, then renders one slide per level of the
            current path. The widget itself doesn't know about trees — the parent component owns
            the <code>path</code> state and rebuilds <code>slides</code> on every change. Same
            pattern as the <a className="underline" href="/demo/levels">Levels demo</a>, but
            without a fixed depth.
          </p>
        </div>
      </div>
    </DocsLayout>
  );
}

function ListSlide({
  items,
  onPick,
  active,
}: {
  items: Node[];
  onPick: (index: number) => void;
  active?: number;
}) {
  if (items.length === 0) {
    return <div className="p-6 text-sm text-slate-500">No items.</div>;
  }
  return (
    <div className="p-2">
      <ul className="divide-y divide-slate-100">
        {items.map((n, i) => (
          <li key={n.id}>
            <button
              type="button"
              onClick={() => onPick(i)}
              className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition flex items-center justify-between ${
                active === i ? "bg-slate-50" : ""
              }`}
            >
              <span className="font-medium text-slate-900">{n.label}</span>
              <span className="text-xs text-slate-400">
                {n.children.length > 0 ? `${n.children.length} →` : "leaf"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LeafSlide({ trail }: { trail: Node[] }) {
  return (
    <div className="p-6">
      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Path</div>
      <div className="mt-2 text-sm text-slate-600">
        {trail.map((n) => n.label).join(" › ")}
      </div>
      <div className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
        {trail[trail.length - 1].label}
      </div>
      <p className="mt-3 text-sm text-slate-600">
        This is a leaf — no children. In a real app you'd render details, a form, a chart,
        whatever.
      </p>
    </div>
  );
}
