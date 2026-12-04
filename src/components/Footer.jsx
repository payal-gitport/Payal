import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 py-8
      text-center text-sm text-slate-500
      dark:border-slate-800">
      <div className="mb-2 flex justify-center gap-6">
        <a href={profile.github} target="_blank"
          rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank"
          rel="noreferrer">LinkedIn</a>
      </div>
      <p>&copy; {year} {profile.name}. Built with React
        and Tailwind.</p>
    </footer>
  );
}