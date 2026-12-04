import { ExternalLink, Code2 } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, description, tags, github, demo } = project;
  return (
    <article className="flex flex-col rounded-xl border
      border-slate-200 bg-white p-6 shadow-sm transition
      hover:-translate-y-1 hover:shadow-lg
      dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600
        dark:text-slate-400">
        {description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded bg-slate-100 px-2
            py-0.5 font-mono text-xs dark:bg-slate-800">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-4 text-sm font-medium">
        {github && (
          <a href={github} target="_blank" rel="noreferrer"
            className="flex items-center gap-1
            hover:text-brand-600">
            <Code2 size={16} /> Code
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noreferrer"
            className="flex items-center gap-1
            hover:text-brand-600">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    </article>
  );
}