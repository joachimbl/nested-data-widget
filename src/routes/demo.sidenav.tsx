import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout, CodeBlock } from "@/components/docs-layout";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";
import { LayoutDashboard, FolderKanban, Users, Settings, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/demo/sidenav")({
  head: () => ({
    meta: [
      { title: "Sidebar navigation — MultiWidget demo" },
      { name: "description", content: "Use the first slide as a vertical sidebar navigation and the rest as the workspace — an app shell built from one widget." },
      { property: "og:title", content: "Sidebar navigation — MultiWidget demo" },
      { property: "og:description", content: "MultiWidget as an app shell with a sidebar nav." },
      { property: "og:url", content: "https://data-drill-down-widget.lovable.app/demo/sidenav" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://data-drill-down-widget.lovable.app/demo/sidenav" }],
  }),
  component: SidenavDemo,
});

const MENU = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, count: null },
  { id: "projects", label: "Projects", icon: FolderKanban, count: 12 },
  { id: "team", label: "Team", icon: Users, count: 8 },
  { id: "settings", label: "Settings", icon: Settings, count: null },
];

const PROJECTS = [
  { id: "p1", name: "Website redesign", status: "In progress", due: "Dec 15" },
  { id: "p2", name: "Mobile app v2", status: "Planning", due: "Jan 10" },
  { id: "p3", name: "API migration", status: "Review", due: "Nov 30" },
  { id: "p4", name: "Design system", status: "Done", due: "Nov 1" },
];

const TEAM = [
  { id: "t1", name: "Anna S.", role: "Designer", email: "anna@example.com" },
  { id: "t2", name: "Mikael R.", role: "Engineer", email: "mikael@example.com" },
  { id: "t3", name: "Sofia L.", role: "PM", email: "sofia@example.com" },
];

function SidenavDemo() {
  const [section, setSection] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);

  const project = PROJECTS.find((p) => p.id === projectId) ?? null;

  const onPrev = () => {
    if (projectId) setProjectId(null);
    else if (section) setSection(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "nav",
      size: "full",
      content: (
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-slate-200">
            <div className="font-bold text-slate-900">Acme Corp</div>
            <div className="text-xs text-slate-500">Workspace</div>
          </div>
          <nav className="flex-1 p-2 space-y-1">
            {MENU.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setProjectId(null);
                  }}
                  className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-left transition-colors ${
                    section === item.id ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.count !== null && (
                    <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full">
                      {item.count}
                    </span>
                  )}
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                JD
              </div>
              <div className="text-sm">
                <div className="font-medium text-slate-900">John Doe</div>
                <div className="text-xs text-slate-500">john@example.com</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    ...(section === "projects"
      ? [
          {
            key: "projects-list",
            size: "full" as const,
            tabTitle: "Projects",
            onBack: () => setSection(null),
            content: (
              <div className="flex flex-col h-full">
                <div className="p-4 border-b border-slate-200">
                  <div className="text-xs uppercase tracking-wider text-slate-500">Workspace</div>
                  <div className="text-lg font-bold text-slate-900">Projects</div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {PROJECTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProjectId(p.id)}
                      className={`w-full text-left rounded-lg px-3 py-3 hover:bg-slate-50 transition-colors ${
                        projectId === p.id ? "bg-slate-100" : ""
                      }`}
                    >
                      <div className="font-medium text-slate-900">{p.name}</div>
                      <div className="mt-1 flex items-center gap-2 text-xs">
                        <span
                          className={`px-1.5 py-0.5 rounded-full font-medium ${
                            p.status === "Done"
                              ? "bg-emerald-50 text-emerald-700"
                              : p.status === "In progress"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {p.status}
                        </span>
                        <span className="text-slate-400">Due {p.due}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(section === "team"
      ? [
          {
            key: "team-list",
            size: "full" as const,
            tabTitle: "Team",
            onBack: () => setSection(null),
            content: (
              <div className="flex flex-col h-full">
                <div className="p-4 border-b border-slate-200">
                  <div className="text-xs uppercase tracking-wider text-slate-500">Workspace</div>
                  <div className="text-lg font-bold text-slate-900">Team</div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {TEAM.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-slate-50"
                    >
                      <div className="h-8 w-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                        {m.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-slate-900">{m.name}</div>
                        <div className="text-xs text-slate-500">{m.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(section === "settings"
      ? [
          {
            key: "settings-list",
            size: "full" as const,
            tabTitle: "Settings",
            onBack: () => setSection(null),
            content: (
              <div className="flex flex-col h-full">
                <div className="p-4 border-b border-slate-200">
                  <div className="text-xs uppercase tracking-wider text-slate-500">Workspace</div>
                  <div className="text-lg font-bold text-slate-900">Settings</div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {[
                    { label: "Workspace name", value: "Acme Corp" },
                    { label: "Timezone", value: "Europe/Copenhagen" },
                    { label: "Week starts on", value: "Monday" },
                    { label: "Default currency", value: "DKK" },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-sm text-slate-600">{s.label}</span>
                      <span className="text-sm font-medium text-slate-900">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(project
      ? [
          {
            key: `project-${project.id}`,
            size: "full" as const,
            tabTitle: project.name,
            onBack: () => setProjectId(null),
            content: (
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-slate-500">Project</div>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{project.name}</h3>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      project.status === "Done"
                        ? "bg-emerald-50 text-emerald-700"
                        : project.status === "In progress"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="text-xs text-slate-500">Due {project.due}</span>
                </div>
                <div className="mt-6 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
                  This is a full-width detail panel. Every slide in this demo uses{" "}
                  <code>size: "full"</code> so each panel fills the entire sidebar.
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        <header>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Sidenav · full-panel navigation
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Sidebar navigation</h1>
          <p className="mt-2 text-slate-600">
            When every slide uses <code>size: "full"</code>, each panel fills the entire container.
            The result feels like a native sidebar: you see one menu at a time and swipe or click to
            drill deeper. Works great in a fixed-width column next to a main content area.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* The sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 overflow-hidden h-[600px]">
              <MultiWidget
                eyebrow="Navigation"
                title="Menu"
                slides={slides}
                hasSelection={section !== null}
                onPrev={onPrev}
                fullHeight
              
              />
            </div>
          </div>

          {/* Fake main content */}
          <div className="lg:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 h-[600px] flex flex-col items-center justify-center text-center">
            <div className="text-4xl font-bold tracking-tight text-slate-300">Main content</div>
            <p className="mt-3 text-slate-400 max-w-sm">
              The widget sits in a narrow column on the left. Each slide is{" "}
              <code>size: "full"</code> so it always fills the sidebar edge-to-edge.
            </p>
          </div>
        </div>

        <CodeBlock>{`// Every slide is full width — one panel at a time
const slides = [
  { key: "nav",     size: "full", content: <MainMenu /> },
  { key: "list",    size: "full", content: <ItemList /> },
  { key: "detail",  size: "full", content: <Detail /> },
];

// Place it in a fixed-width column next to your content
<div className="grid grid-cols-[280px_1fr] gap-4">
  <div className="h-screen">
    <MultiWidget slides={slides} fullHeight showCover={false} ... />
  </div>
  <main>…</main>
</div>`}</CodeBlock>
      </div>
    </DocsLayout>
  );
}
