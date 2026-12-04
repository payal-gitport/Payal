import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/profile";

export default function Projects() {
  const [active, setActive] = useState("All");

  const tags = useMemo(() => {
    const all = projects.flatMap((p) => p.tags);
    return ["All", ...new Set(all)];
  }, []);

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  return (
    <section id="projects" className="mx-auto max-w-5xl
      px-4 py-20">
      <h2 className="mb-6 text-3xl font-bold">Projects</h2>
      <div className="mb-8 flex flex-wrap gap-2"
        role="group" aria-label="Filter projects">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(t)}
            aria-pressed={active === t}
            className={
              "rounded-full px-3 py-1 text-sm " +
              (active === t
                ? "bg-brand-600 text-white"
                : "bg-slate-100 dark:bg-slate-800")
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2
        lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}