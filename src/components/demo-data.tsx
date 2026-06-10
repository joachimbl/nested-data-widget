import { useState } from "react";
import type { ReactNode } from "react";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";
import { Button } from "@/components/ui/button";

// ---- shared dummy data ----------------------------------------------------

export type BudgetPost = { id: string; merchant: string; amount: number; date: string };
export type BudgetCategory = {
  id: string;
  name: string;
  emoji: string;
  spent: number;
  budget: number;
  posts: BudgetPost[];
};

export const BUDGET: BudgetCategory[] = [
  {
    id: "groceries",
    name: "Groceries",
    emoji: "🛒",
    spent: 412,
    budget: 600,
    posts: [
      { id: "g1", merchant: "Whole Foods", amount: 86.4, date: "Nov 2" },
      { id: "g2", merchant: "Trader Joe's", amount: 54.1, date: "Nov 5" },
      { id: "g3", merchant: "Local market", amount: 22.0, date: "Nov 8" },
      { id: "g4", merchant: "Whole Foods", amount: 112.55, date: "Nov 12" },
      { id: "g5", merchant: "Costco", amount: 137.0, date: "Nov 18" },
    ],
  },
  {
    id: "transport",
    name: "Transport",
    emoji: "🚇",
    spent: 88,
    budget: 120,
    posts: [
      { id: "t1", merchant: "Metro card", amount: 33, date: "Nov 1" },
      { id: "t2", merchant: "Uber", amount: 14.5, date: "Nov 9" },
      { id: "t3", merchant: "Uber", amount: 21.2, date: "Nov 17" },
      { id: "t4", merchant: "Lime", amount: 19.3, date: "Nov 21" },
    ],
  },
  {
    id: "eating-out",
    name: "Eating out",
    emoji: "🍜",
    spent: 226,
    budget: 200,
    posts: [
      { id: "e1", merchant: "Soto Ramen", amount: 28, date: "Nov 4" },
      { id: "e2", merchant: "Joe's Pizza", amount: 16, date: "Nov 7" },
      { id: "e3", merchant: "Blue Bottle", amount: 7.5, date: "Nov 10" },
      { id: "e4", merchant: "La Trattoria", amount: 64, date: "Nov 14" },
      { id: "e5", merchant: "Sushi Yasu", amount: 110.5, date: "Nov 22" },
    ],
  },
  {
    id: "subs",
    name: "Subscriptions",
    emoji: "📺",
    spent: 64,
    budget: 80,
    posts: [
      { id: "s1", merchant: "Netflix", amount: 15.99, date: "Nov 1" },
      { id: "s2", merchant: "Spotify", amount: 11.99, date: "Nov 3" },
      { id: "s3", merchant: "iCloud", amount: 2.99, date: "Nov 5" },
      { id: "s4", merchant: "NYT", amount: 4.0, date: "Nov 9" },
      { id: "s5", merchant: "Figma", amount: 15.0, date: "Nov 12" },
      { id: "s6", merchant: "GitHub", amount: 14.0, date: "Nov 16" },
    ],
  },
];

export type Recipe = {
  id: string;
  name: string;
  emoji: string;
  minutes: number;
  ingredients: string[];
  steps: string[];
};
export type RecipeCategory = { id: string; name: string; emoji: string; recipes: Recipe[] };

export const RECIPES: RecipeCategory[] = [
  {
    id: "pasta",
    name: "Pasta",
    emoji: "🍝",
    recipes: [
      {
        id: "carbonara",
        name: "Carbonara",
        emoji: "🥓",
        minutes: 20,
        ingredients: ["Spaghetti 200g", "Guanciale 80g", "Egg yolks 3", "Pecorino 40g", "Black pepper"],
        steps: [
          "Boil salted water and cook the pasta.",
          "Render the guanciale until crisp.",
          "Whisk yolks, pecorino and pepper in a bowl.",
          "Toss pasta with guanciale, then fold in the egg mixture off the heat.",
        ],
      },
      {
        id: "pomodoro",
        name: "Pomodoro",
        emoji: "🍅",
        minutes: 25,
        ingredients: ["Penne 250g", "San Marzano tomatoes", "Garlic 2 cloves", "Basil", "Olive oil"],
        steps: ["Sauté garlic.", "Add tomatoes, simmer 15 min.", "Toss with pasta, finish with basil."],
      },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    emoji: "🥗",
    recipes: [
      {
        id: "caesar",
        name: "Caesar salad",
        emoji: "🥬",
        minutes: 15,
        ingredients: ["Romaine", "Croutons", "Parmesan", "Anchovy", "Lemon"],
        steps: ["Whisk dressing.", "Toss with romaine.", "Top with croutons and parmesan."],
      },
      {
        id: "greek",
        name: "Greek salad",
        emoji: "🫒",
        minutes: 10,
        ingredients: ["Tomato", "Cucumber", "Red onion", "Feta", "Olives", "Oregano"],
        steps: ["Chop everything.", "Dress with olive oil and oregano.", "Crumble feta on top."],
      },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    emoji: "🥣",
    recipes: [
      {
        id: "miso",
        name: "Miso soup",
        emoji: "🍜",
        minutes: 12,
        ingredients: ["Dashi", "Miso paste", "Tofu", "Wakame", "Scallion"],
        steps: ["Heat dashi.", "Dissolve miso off the boil.", "Add tofu and wakame, garnish."],
      },
    ],
  },
];

export type Destination = {
  id: string;
  name: string;
  country: string;
  blurb: string;
  image: string;
  highlights: { title: string; image: string; note: string }[];
};

export const DESTINATIONS: Destination[] = [
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    blurb: "Temples, tea houses, and a thousand torii gates.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop",
    highlights: [
      {
        title: "Fushimi Inari",
        image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&auto=format&fit=crop",
        note: "Hike the tunnel of vermillion gates at sunrise.",
      },
      {
        title: "Arashiyama",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop",
        note: "Bamboo grove and the monkey park above town.",
      },
      {
        title: "Gion",
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&auto=format&fit=crop",
        note: "Lantern-lit lanes and tucked-away kaiseki spots.",
      },
    ],
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    blurb: "Pastel facades tumbling down to the Tagus.",
    image: "https://images.unsplash.com/photo-1513735492246-483525079686?w=800&auto=format&fit=crop",
    highlights: [
      {
        title: "Alfama",
        image: "https://images.unsplash.com/photo-1558370781-d6196949e317?w=800&auto=format&fit=crop",
        note: "Tiled alleys and fado bars after dark.",
      },
      {
        title: "Belém",
        image: "https://images.unsplash.com/photo-1580323956656-26bbb1206e34?w=800&auto=format&fit=crop",
        note: "Custard tarts straight from the original bakery.",
      },
    ],
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    blurb: "Spice markets, riads, and a desert on the doorstep.",
    image: "https://images.unsplash.com/photo-1597212720158-e21260dc4d40?w=800&auto=format&fit=crop",
    highlights: [
      {
        title: "Jemaa el-Fnaa",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c5a0c1?w=800&auto=format&fit=crop",
        note: "The medina's beating heart at dusk.",
      },
      {
        title: "Jardin Majorelle",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop",
        note: "Cobalt walls and cactus, Yves Saint Laurent's refuge.",
      },
    ],
  },
];

// ---- builders -------------------------------------------------------------

export function useBudgetSlides() {
  const [catId, setCatId] = useState<string | null>(null);
  const [postId, setPostId] = useState<string | null>(null);
  const cat = BUDGET.find((c) => c.id === catId) ?? null;
  const post = cat?.posts.find((p) => p.id === postId) ?? null;

  const onPrev = () => {
    if (postId) setPostId(null);
    else if (catId) setCatId(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white h-full flex flex-col justify-end">
          <div className="text-xs uppercase tracking-wider text-white/60">November</div>
          <div className="mt-1 text-4xl font-bold">
            ${BUDGET.reduce((s, c) => s + c.spent, 0)}
          </div>
          <div className="text-sm text-white/60">
            of ${BUDGET.reduce((s, c) => s + c.budget, 0)} budgeted
          </div>
        </div>
      ),
    },
    {
      key: "categories",
      tabTitle: "Categories",
      content: (
        <ul className="p-2">
          {BUDGET.map((c) => {
            const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
            const over = c.spent > c.budget;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCatId(c.id);
                    setPostId(null);
                  }}
                  className={`w-full text-left rounded-lg px-3 py-3 hover:bg-slate-100 ${
                    catId === c.id ? "bg-slate-100" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">
                      <span className="mr-2">{c.emoji}</span>
                      {c.name}
                    </span>
                    <span className={`text-sm ${over ? "text-red-600" : "text-slate-600"}`}>
                      ${c.spent}
                      <span className="text-slate-400"> / ${c.budget}</span>
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full ${over ? "bg-red-500" : "bg-emerald-500"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      ),
    },
    ...(cat
      ? [
          {
            key: `posts-${cat.id}`,
            tabTitle: cat.name,
            onBack: () => setCatId(null),
            onEdit: () => {},
            editLabel: "Edit category",
            content: (
              <ul className="p-2">
                {cat.posts.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setPostId(p.id)}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-slate-100 ${
                        postId === p.id ? "bg-slate-100" : ""
                      }`}
                    >
                      <span>
                        <div className="font-medium">{p.merchant}</div>
                        <div className="text-xs text-slate-500">{p.date}</div>
                      </span>
                      <span className="font-medium">${p.amount.toFixed(2)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(post && cat
      ? [
          {
            key: `post-${post.id}`,
            tabTitle: post.merchant,
            size: "2/3" as const,
            onBack: () => setPostId(null),
            onEdit: () => {},
            content: (
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-slate-500">{cat.name}</div>
                <div className="mt-1 text-4xl font-bold">${post.amount.toFixed(2)}</div>
                <div className="text-slate-600">{post.merchant} · {post.date}</div>
                <div className="mt-6 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
                  Detail view — wide slide (2/3 width on desktop, half on tablet, full on mobile).
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return { slides, hasSelection: catId !== null, onPrev };
}

export function useRecipeSlides() {
  const [catId, setCatId] = useState<string | null>(null);
  const [recipeId, setRecipeId] = useState<string | null>(null);
  const cat = RECIPES.find((c) => c.id === catId) ?? null;
  const recipe = cat?.recipes.find((r) => r.id === recipeId) ?? null;

  const onPrev = () => {
    if (recipeId) setRecipeId(null);
    else if (catId) setCatId(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white h-full flex flex-col justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-white/60">Cookbook</div>
            <div className="mt-1 text-3xl font-bold">What's for dinner?</div>
          </div>
          <div className="text-sm text-white/60">
            {RECIPES.reduce((s, c) => s + c.recipes.length, 0)} recipes
          </div>
        </div>
      ),
    },
    {
      key: "categories",
      tabTitle: "Categories",
      content: (
        <ul className="p-2">
          {RECIPES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => {
                  setCatId(c.id);
                  setRecipeId(null);
                }}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-3 hover:bg-slate-100 ${
                  catId === c.id ? "bg-slate-100" : ""
                }`}
              >
                <span className="font-medium">
                  <span className="mr-2">{c.emoji}</span>
                  {c.name}
                </span>
                <span className="text-xs text-slate-500">{c.recipes.length}</span>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    ...(cat
      ? [
          {
            key: `recipes-${cat.id}`,
            tabTitle: cat.name,
            onBack: () => setCatId(null),
            content: (
              <ul className="p-2">
                {cat.recipes.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => setRecipeId(r.id)}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-3 hover:bg-slate-100 ${
                        recipeId === r.id ? "bg-slate-100" : ""
                      }`}
                    >
                      <span className="font-medium">
                        <span className="mr-2">{r.emoji}</span>
                        {r.name}
                      </span>
                      <span className="text-xs text-slate-500">{r.minutes} min</span>
                    </button>
                  </li>
                ))}
              </ul>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(recipe
      ? [
          {
            key: `recipe-${recipe.id}`,
            tabTitle: recipe.name,
            size: "2/3" as const,
            onBack: () => setRecipeId(null),
            onEdit: () => {},
            editLabel: "Edit recipe",
            content: (
              <div className="p-6">
                <div className="text-5xl">{recipe.emoji}</div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{recipe.name}</h3>
                <div className="text-sm text-slate-500">{recipe.minutes} min</div>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-500">
                      Ingredients
                    </div>
                    <ul className="mt-2 space-y-1 text-sm">
                      {recipe.ingredients.map((i) => (
                        <li key={i} className="text-slate-700">• {i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-500">Steps</div>
                    <ol className="mt-2 space-y-2 text-sm">
                      {recipe.steps.map((s, i) => (
                        <li key={i} className="text-slate-700">
                          <span className="font-medium text-slate-900 mr-1">{i + 1}.</span>
                          {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return { slides, hasSelection: catId !== null, onPrev };
}

export function useTravelSlides() {
  const [destId, setDestId] = useState<string | null>(null);
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
  const dest = DESTINATIONS.find((d) => d.id === destId) ?? null;
  const highlight =
    dest && highlightIdx !== null ? dest.highlights[highlightIdx] ?? null : null;

  const onPrev = () => {
    if (highlightIdx !== null) setHighlightIdx(null);
    else if (destId) setDestId(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      size: "2/3",
      hideOnNarrow: true,

      content: (
        <div className="p-6 text-white h-full flex flex-col justify-end">
          <div className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/60">Travel wishlist</div>
          <div className="mt-3 font-hero text-4xl md:text-5xl lg:text-6xl font-bold italic leading-[1.05]">
            The world waits<br />in your dreams
          </div>
          <p className="mt-4 text-sm md:text-base text-white/70 max-w-md">
            Pick a place, follow the feeling — and make it real.
          </p>
          <button
            type="button"
            className="mt-6 w-fit inline-flex items-center justify-center bg-white text-slate-900 hover:bg-white/90 font-display font-semibold text-sm md:text-base px-6 py-3 rounded-full shadow-lg transition-colors cursor-pointer"
            onClick={() => {}}
          >
            Book now
          </button>
        </div>
      ),
    },
    {
      key: "destinations",
      tabTitle: "Destinations",
      content: (
        <ul className="p-2 space-y-1">
          {DESTINATIONS.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => {
                  setDestId(d.id);
                  setHighlightIdx(null);
                }}
                className={`w-full rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 ${
                  destId === d.id ? "ring-2 ring-slate-900" : ""
                }`}
              >
                <div className="h-24 w-full bg-slate-100">
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-3 text-left">
                  <div className="font-medium">{d.name}</div>
                  <div className="text-xs text-slate-500">{d.country}</div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    ...(dest
      ? [
          {
            key: `dest-${dest.id}`,
            tabTitle: dest.name,
            onBack: () => setDestId(null),
            content: (
              <div>
                <div className="h-32 w-full bg-slate-100">
                  <img src={dest.image} alt={dest.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="text-xs uppercase tracking-wider text-slate-500">
                    {dest.country}
                  </div>
                  <div className="mt-1 text-xl font-bold">{dest.name}</div>
                  <p className="mt-2 text-sm text-slate-600">{dest.blurb}</p>
                </div>
                <ul className="px-2 pb-3 space-y-1">
                  {dest.highlights.map((h, idx) => (
                    <li key={h.title}>
                      <button
                        type="button"
                        onClick={() => setHighlightIdx(idx)}
                        className={`w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-slate-100 ${
                          highlightIdx === idx ? "bg-slate-100" : ""
                        }`}
                      >
                        <img
                          src={h.image}
                          alt=""
                          className="h-10 w-10 rounded-md object-cover"
                        />
                        <span className="text-sm font-medium">{h.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(highlight
      ? [
          {
            key: `hl-${highlight.title}`,
            tabTitle: highlight.title,
            size: "2/3" as const,
            onBack: () => setHighlightIdx(null),
            content: (
              <div>
                <div className="h-48 w-full bg-slate-100">
                  <img
                    src={highlight.image}
                    alt={highlight.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold tracking-tight">{highlight.title}</h3>
                  <p className="mt-2 text-slate-600">{highlight.note}</p>
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return { slides, hasSelection: destId !== null, onPrev };
}

// ---- small helpers --------------------------------------------------------

export function DemoFrame({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 p-3 bg-slate-50">{children}</div>;
}

export { MultiWidget };
