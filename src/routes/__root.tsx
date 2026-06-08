import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-slate-900">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-slate-900">Page not found</h2>
        <p className="mt-2 text-sm text-slate-600">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-slate-900">This page didn't load</h1>
        <p className="mt-2 text-sm text-slate-600">{error.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Data Drill-Down Widget — Responsive React component for exploring complex data" },
      {
        name: "description",
        content:
          "Open-source responsive React component that lets users drill into levels of data — built for complex finance dashboards. Works with Next.js, Vite, Remix, TanStack Start, Astro and Inertia. MIT licensed. By Joachim Blicher for myntr.dk.",
      },
      {
        name: "keywords",
        content:
          "data drill down, react drill down component, finance dashboard widget, responsive react carousel, hierarchical data ui, drill down react, open source react component, tailwind drill down, myntr",
      },
      { name: "author", content: "Joachim Blicher" },
      { property: "og:title", content: "Data Drill-Down Widget — Responsive React component for exploring complex data" },
      {
        property: "og:description",
        content:
          "Open-source responsive React component for diving into levels of complex data. Built for finance dashboards. MIT.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Data Drill-Down Widget" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Data Drill-Down Widget — Responsive React component for exploring complex data" },
      {
        name: "twitter:description",
        content:
          "Responsive React component for drilling into levels of complex data. Open source.",
      },
      { name: "description", content: "A responsive React component for visualizing and navigating nested data with interactive drill-downs." },
      { property: "og:description", content: "A responsive React component for visualizing and navigating nested data with interactive drill-downs." },
      { name: "twitter:description", content: "A responsive React component for visualizing and navigating nested data with interactive drill-downs." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a36dc3aa-ca16-4935-b162-4e6aca393f3f/id-preview-30a9b947--99d9527c-702f-495a-be34-5dd2c6b0011f.lovable.app-1780920054183.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a36dc3aa-ca16-4935-b162-4e6aca393f3f/id-preview-30a9b947--99d9527c-702f-495a-be34-5dd2c6b0011f.lovable.app-1780920054183.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-white text-slate-900 antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
