import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DocsLayout } from "@/components/docs-layout";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";
import { toast } from "sonner";

type Project = { id: string; name: string; tasks: { id: string; title: string }[] };

const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Website redesign",
    tasks: [
      { id: "t1", title: "Audit current pages" },
      { id: "t2", title: "Draft new IA" },
      { id: "t3", title: "Build component library" },
    ],
  },
  {
    id: "p2",
    name: "Mobile app",
    tasks: [
      { id: "t4", title: "Login flow" },
      { id: "t5", title: "Push notifications" },
    ],
  },
  {
    id: "p3",
    name: "Marketing site",
    tasks: [
      { id: "t6", title: "Hero copy" },
      { id: "t7", title: "Pricing page" },
    ],
  },
];

export const Route = createFileRoute("/demo/drilldown")({ component: DrilldownDemo });

function DrilldownDemo() {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);

  const project = PROJECTS.find((p) => p.id === projectId) ?? null;
  const task = project?.tasks.find((t) => t.id === taskId) ?? null;

  const onPrev = () => {
    if (taskId) setTaskId(null);
    else if (projectId) setProjectId(null);
  };

  const slides: MultiWidgetSlide[] = [
    {
      key: "overview",
      variant: "dark",
      hideOnNarrow: true,
      content: (
        <div className="p-6 text-white">
          <div className="text-xs uppercase tracking-wider text-white/60">Overview</div>
          <div className="mt-2 text-3xl font-bold">{PROJECTS.length} projects</div>
          <p className="mt-3 text-sm text-white/70">
            The dark "overview" slide stays visible behind drill-down state, blurring as the user
            selects.
          </p>
        </div>
      ),
    },
    {
      key: "projects",
      tabTitle: "Projects",
      onEdit: () => toast.message("Edit projects clicked"),
      editLabel: "Edit projects",
      content: (
        <ul className="p-2">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  setProjectId(p.id);
                  setTaskId(null);
                }}
                className={`w-full text-left rounded-lg px-3 py-3 hover:bg-slate-100 ${
                  projectId === p.id ? "bg-slate-100" : ""
                }`}
              >
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-slate-500">{p.tasks.length} tasks</div>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    ...(project
      ? [
          {
            key: `tasks-${project.id}`,
            tabTitle: project.name,
            onBack: () => setProjectId(null),
            content: (
              <ul className="p-2">
                {project.tasks.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setTaskId(t.id)}
                      className={`w-full text-left rounded-lg px-3 py-3 hover:bg-slate-100 ${
                        taskId === t.id ? "bg-slate-100" : ""
                      }`}
                    >
                      {t.title}
                    </button>
                  </li>
                ))}
              </ul>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
    ...(task
      ? [
          {
            key: `task-${task.id}`,
            tabTitle: task.title,
            wide: true,
            onBack: () => setTaskId(null),
            onEdit: () => toast.message(`Edit "${task.title}"`),
            editLabel: `Edit ${task.title}`,
            content: (
              <div className="p-6 space-y-3">
                <h3 className="text-2xl font-bold tracking-tight">{task.title}</h3>
                <p className="text-slate-600 text-sm">
                  This slide is <code>wide</code> — it takes ~2/3 of the widget on desktop. Use
                  this for the "detail" view.
                </p>
                <div className="rounded-lg border border-slate-200 p-4 text-sm">
                  <div className="font-medium">Notes</div>
                  <p className="mt-1 text-slate-600">
                    The widget owns no data — it just renders what you give it.
                  </p>
                </div>
              </div>
            ),
          } satisfies MultiWidgetSlide,
        ]
      : []),
  ];

  return (
    <DocsLayout>
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Drill-down</h1>
        <p className="text-slate-600">
          Click a project, then a task. Notice the dark overview blurring, the back arrow on the
          new slide, the wide detail slide, and the "•••" edit button.
        </p>
        <MultiWidget
          eyebrow="Workspace"
          title="Projects"
          slides={slides}
          hasSelection={projectId !== null}
          onPrev={onPrev}
        />
      </div>
    </DocsLayout>
  );
}
