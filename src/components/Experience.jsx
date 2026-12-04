import { timeline } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl
      px-4 py-20">
      <h2 className="mb-8 text-3xl font-bold">
        Experience &amp; Education
      </h2>
      <ol className="relative border-l-2 border-brand-500/40
        pl-6">
        {timeline.map((item) => (
          <li key={item.title} className="mb-10">
            <span className="absolute -left-[9px] mt-1.5 h-4
              w-4 rounded-full bg-brand-500" />
            <p className="font-mono text-xs text-slate-500">
              {item.period}
            </p>
            <h3 className="text-lg font-semibold">
              {item.title}
            </h3>
            <p className="text-sm text-brand-600
              dark:text-brand-400">{item.org}</p>
            <p className="mt-1 text-sm text-slate-600
              dark:text-slate-400">{item.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}