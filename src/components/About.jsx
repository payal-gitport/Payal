import { profile, skills } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl
      px-4 py-20">
      <h2 className="mb-8 text-3xl font-bold">About me</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <p className="leading-relaxed text-slate-700
          dark:text-slate-300">
          {profile.about}
        </p>
        <ul className="flex flex-wrap content-start gap-2">
          {skills.map((s) => (
            <li key={s} className="rounded-full border
              border-brand-500/40 bg-brand-50 px-3 py-1
              text-sm text-brand-600 dark:bg-brand-500/10
              dark:text-brand-400">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}