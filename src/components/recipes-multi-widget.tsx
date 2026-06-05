import { useState } from "react";
import {
  ArrowRight,
  Utensils,
  Pizza,
  Cookie,
  Croissant,
  Apple,
  Flame,
  Check,
} from "@/components/icon";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";

type Category = {
  key: string;
  name: string;
  Icon: typeof Pizza;
  count: number;
};

type Recipe = {
  key: string;
  category: string;
  name: string;
  time: string;
  kcal: number;
  tags: string[]; // e.g. "vegetar", "hurtig", "glutenfri"
  ingredients: { name: string; qty: string }[];
};

const CATEGORIES: Category[] = [
  { key: "forret", name: "Forretter", Icon: Apple, count: 8 },
  { key: "hovedret", name: "Hovedretter", Icon: Pizza, count: 14 },
  { key: "dessert", name: "Desserter", Icon: Cookie, count: 9 },
  { key: "bagvaerk", name: "Bagværk", Icon: Croissant, count: 6 },
];

const RECIPES: Recipe[] = [
  {
    key: "tomatsuppe",
    category: "forret",
    name: "Ristet tomatsuppe",
    time: "25 min",
    kcal: 320,
    tags: ["vegetar", "hurtig"],
    ingredients: [
      { name: "Modne tomater", qty: "1 kg" },
      { name: "Hvidløg", qty: "3 fed" },
      { name: "Basilikum", qty: "1 bdt" },
      { name: "Olivenolie", qty: "4 spsk" },
    ],
  },
  {
    key: "burrata",
    category: "forret",
    name: "Burrata med fersken",
    time: "10 min",
    kcal: 410,
    tags: ["vegetar"],
    ingredients: [
      { name: "Burrata", qty: "2 stk" },
      { name: "Ferskner", qty: "3 stk" },
      { name: "Rucola", qty: "50 g" },
      { name: "Balsamico", qty: "2 spsk" },
    ],
  },
  {
    key: "ragu",
    category: "hovedret",
    name: "Pappardelle ragù",
    time: "2 t 10 min",
    kcal: 720,
    tags: ["langtidssimret"],
    ingredients: [
      { name: "Pappardelle", qty: "400 g" },
      { name: "Oksekød", qty: "600 g" },
      { name: "Rødvin", qty: "2 dl" },
      { name: "Pancetta", qty: "100 g" },
      { name: "Parmesan", qty: "80 g" },
    ],
  },
  {
    key: "miso",
    category: "hovedret",
    name: "Miso-glaseret torsk",
    time: "30 min",
    kcal: 520,
    tags: ["fisk", "hurtig", "glutenfri"],
    ingredients: [
      { name: "Torskefilet", qty: "500 g" },
      { name: "Hvid miso", qty: "3 spsk" },
      { name: "Mirin", qty: "2 spsk" },
      { name: "Jasminris", qty: "300 g" },
    ],
  },
  {
    key: "risotto",
    category: "hovedret",
    name: "Svampe-risotto",
    time: "45 min",
    kcal: 640,
    tags: ["vegetar"],
    ingredients: [
      { name: "Risottoris", qty: "300 g" },
      { name: "Karl Johan", qty: "300 g" },
      { name: "Hønsefond", qty: "1 l" },
      { name: "Parmesan", qty: "60 g" },
    ],
  },
  {
    key: "tiramisu",
    category: "dessert",
    name: "Klassisk tiramisu",
    time: "20 min + køl",
    kcal: 480,
    tags: ["uden bagning"],
    ingredients: [
      { name: "Mascarpone", qty: "500 g" },
      { name: "Æg", qty: "4 stk" },
      { name: "Espresso", qty: "3 dl" },
      { name: "Savoiardi", qty: "300 g" },
    ],
  },
  {
    key: "panna",
    category: "dessert",
    name: "Panna cotta m. hindbær",
    time: "15 min + køl",
    kcal: 360,
    tags: ["glutenfri"],
    ingredients: [
      { name: "Fløde", qty: "5 dl" },
      { name: "Vanilje", qty: "1 stang" },
      { name: "Husblas", qty: "3 blade" },
      { name: "Hindbær", qty: "250 g" },
    ],
  },
  {
    key: "kanelsnegle",
    category: "bagvaerk",
    name: "Kardemomme­snegle",
    time: "3 t",
    kcal: 290,
    tags: ["bagning"],
    ingredients: [
      { name: "Hvedemel", qty: "500 g" },
      { name: "Smør", qty: "200 g" },
      { name: "Kardemomme", qty: "2 spsk" },
      { name: "Rørsukker", qty: "150 g" },
    ],
  },
];

const ALL_TAGS = ["vegetar", "hurtig", "glutenfri", "fisk"];

type Sel =
  | { kind: "none" }
  | { kind: "category"; cat: string }
  | { kind: "recipe"; cat: string; recipeKey: string };

export function RecipesMultiWidget() {
  const [sel, setSel] = useState<Sel>({ kind: "none" });
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const hasSelection = sel.kind !== "none";

  function onPrev() {
    if (sel.kind === "recipe") setSel({ kind: "category", cat: sel.cat });
    else if (sel.kind === "category") setSel({ kind: "none" });
  }

  const selectedCat =
    sel.kind === "category" || sel.kind === "recipe" ? sel.cat : null;
  const selectedRecipe =
    sel.kind === "recipe" ? RECIPES.find((r) => r.key === sel.recipeKey) ?? null : null;

  const filtered = selectedCat
    ? RECIPES.filter(
        (r) =>
          r.category === selectedCat &&
          (activeTags.length === 0 || activeTags.every((t) => r.tags.includes(t))),
      )
    : [];

  const slides: MultiWidgetSlide[] = [];

  slides.push({
    key: "recipes-hero",
    hideOnNarrow: true,
    wide: true,
    variant: "dark",
    content: (
      <div className="relative h-full overflow-hidden text-cream-50 bg-gradient-to-br from-mint-950 via-mint-900 to-mint-800">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mint-400/20 blur-3xl"
        />
        <div className="relative flex flex-col h-full px-6 sm:px-8 py-7 gap-6">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-mint-300/90">
            <Utensils className="h-3.5 w-3.5" />
            Madplan · uge 24
          </div>
          <div>
            <div className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2rem,4.2cqw,3.25rem)]">
              Hvad skal
              <br /> der ske i køkkenet?
            </div>
            <div className="mt-3 text-sm font-bold text-cream-50/75 max-w-md">
              Vælg en kategori, plukke retter — vi samler ingredienserne til en
              indkøbsliste.
            </div>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-mint-800/70 bg-mint-900/40 p-3.5">
              <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">
                Opskrifter
              </div>
              <div className="font-display font-bold tabular font-numeric text-2xl leading-tight text-cream-50">
                {RECIPES.length}
              </div>
            </div>
            <div className="rounded-2xl border border-mint-800/70 bg-mint-900/40 p-3.5">
              <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">
                Kategorier
              </div>
              <div className="font-display font-bold tabular font-numeric text-2xl leading-tight text-cream-50">
                {CATEGORIES.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  });

  // Categories
  slides.push({
    key: "cats",
    tabTitle: "Kategorier",
    content: (
      <>
        {CATEGORIES.map((c) => {
          const isActive = selectedCat === c.key;
          const stateClass = !hasSelection
            ? "bg-transparent hover:bg-cream-50"
            : isActive
              ? "bg-mint-100/70 hover:bg-mint-100"
              : "bg-transparent opacity-40 hover:opacity-100 hover:bg-cream-50";
          const radius = isActive ? "rounded-sm" : "rounded-2xl";
          return (
            <button
              key={c.key}
              onClick={() => {
                setActiveTags([]);
                setSel((cur) =>
                  cur.kind !== "none" && cur.cat === c.key
                    ? { kind: "none" }
                    : { kind: "category", cat: c.key },
                );
              }}
              className={`relative w-[calc(100%-1rem)] mx-2 my-1 text-left px-4 sm:px-5 py-3 ${radius} hover:rounded-sm transition-all duration-200 group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-inset ${stateClass}`}
            >
              <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-mint-950">
                <c.Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-mint-950 truncate text-[15px]">{c.name}</div>
                <div className="text-[11px] font-bold font-numeric tabular text-mint-950/55">
                  {c.count} opskrifter
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 transition-colors shrink-0 ${
                  isActive ? "text-mint-950" : "text-mint-950/30 group-hover:text-mint-950"
                }`}
              />
            </button>
          );
        })}
      </>
    ),
  });

  if (selectedCat) {
    slides.push({
      key: `recipes-${selectedCat}`,
      wide: true,
      tabTitle: CATEGORIES.find((c) => c.key === selectedCat)?.name ?? "Opskrifter",
      onBack: () => setSel({ kind: "none" }),
      content: (
        <>
          <div className="px-5 pt-4 pb-3 border-b border-cream-100 flex flex-wrap gap-1.5">
            {ALL_TAGS.map((t) => {
              const on = activeTags.includes(t);
              return (
                <button
                  key={t}
                  onClick={() =>
                    setActiveTags((a) =>
                      a.includes(t) ? a.filter((x) => x !== t) : [...a, t],
                    )
                  }
                  className={`text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border transition-colors ${
                    on
                      ? "bg-mint-950 text-cream-50 border-mint-950"
                      : "bg-transparent text-mint-950/65 border-cream-300 hover:border-mint-950/40"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <ul className="divide-y divide-cream-100">
            {filtered.length === 0 && (
              <li className="px-5 py-8 text-center text-sm font-bold text-mint-950/50">
                Ingen opskrifter matcher filtrene.
              </li>
            )}
            {filtered.map((r) => {
              const active = selectedRecipe?.key === r.key;
              return (
                <li key={r.key}>
                  <button
                    onClick={() =>
                      setSel((cur) =>
                        cur.kind === "recipe" && cur.recipeKey === r.key
                          ? { kind: "category", cat: r.category }
                          : { kind: "recipe", cat: r.category, recipeKey: r.key },
                      )
                    }
                    className={`w-full text-left px-5 py-3.5 flex items-center gap-3 transition-colors ${
                      active ? "bg-mint-100/70" : "hover:bg-cream-50"
                    }`}
                  >
                    <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-mint-700">
                      <Flame className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-mint-950 truncate">{r.name}</div>
                      <div className="text-[11px] font-bold text-mint-950/50 font-numeric tabular">
                        {r.time} · {r.kcal} kcal · {r.tags.join(" · ")}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-mint-950/30 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ),
    });
  }

  if (selectedRecipe) {
    const total = selectedRecipe.ingredients.length;
    const done = selectedRecipe.ingredients.filter(
      (i) => checked[`${selectedRecipe.key}:${i.name}`],
    ).length;
    slides.push({
      key: `cart-${selectedRecipe.key}`,
      tabTitle: "Indkøbsliste",
      onBack: () => setSel({ kind: "category", cat: selectedRecipe.category }),
      content: (
        <div>
          <div className="px-5 pt-5 pb-4 border-b border-cream-100">
            <div className="font-display text-xl font-bold tracking-tight text-mint-950">
              {selectedRecipe.name}
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/50">
              {done}/{total} i kurven
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-cream-200 overflow-hidden">
              <div
                className="h-full bg-mint-600 rounded-full transition-all"
                style={{ width: `${total ? (done / total) * 100 : 0}%` }}
              />
            </div>
          </div>
          <ul className="divide-y divide-cream-100">
            {selectedRecipe.ingredients.map((i) => {
              const id = `${selectedRecipe.key}:${i.name}`;
              const on = !!checked[id];
              return (
                <li key={i.name}>
                  <button
                    onClick={() => setChecked((c) => ({ ...c, [id]: !c[id] }))}
                    className="w-full text-left px-5 py-3 flex items-center gap-3 hover:bg-cream-50 transition-colors"
                  >
                    <span
                      className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        on ? "bg-mint-600 border-mint-600 text-cream-50" : "border-cream-300"
                      }`}
                    >
                      {on && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span
                      className={`flex-1 text-sm font-bold truncate ${
                        on ? "line-through text-mint-950/40" : "text-mint-950"
                      }`}
                    >
                      {i.name}
                    </span>
                    <span className="font-numeric tabular text-xs font-bold text-mint-950/55 shrink-0">
                      {i.qty}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ),
    });
  }

  const mobileHeader = (
    <div className="relative overflow-hidden text-cream-50 bg-gradient-to-br from-mint-950 via-mint-900 to-mint-800">
      <div className="relative px-5 py-5 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-mint-300/90">
          <Utensils className="h-3.5 w-3.5" />
          Madplan · uge 24
        </div>
        <div className="font-display font-bold tracking-tight leading-[0.95] text-2xl">
          Hvad skal der ske i køkkenet?
        </div>
        <div className="text-[12px] font-bold text-cream-50/70">
          {RECIPES.length} opskrifter i {CATEGORIES.length} kategorier.
        </div>
      </div>
    </div>
  );

  return (
    <MultiWidget
      eyebrow="Køkken · Carousel"
      title="Planlæg ugen"
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
      mobileHeader={mobileHeader}
    />
  );
}
