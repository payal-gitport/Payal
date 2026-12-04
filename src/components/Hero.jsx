import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-[80vh]
      max-w-5xl flex-col justify-center px-4 py-20">
      <p className="mb-3 font-mono text-sm text-brand-600
        dark:text-brand-400">
        Hi, my name is
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight
        sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600
        sm:text-xl dark:text-slate-400">
        {profile.headline}. Based in {profile.location}.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="#projects" className="rounded-lg
          bg-brand-600 px-5 py-3 font-medium text-white
          hover:bg-brand-500">
          View projects
        </a>
        <a href={profile.resume} download className="rounded-lg
          border border-slate-300 px-5 py-3 font-medium
          hover:border-brand-500 dark:border-slate-700">
          Download resume
        </a>
      </div>
    </section>
  );
}