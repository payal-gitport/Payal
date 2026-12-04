import { useState } from "react";
import { profile } from "../data/profile";

const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.target);
    data.append("access_key", ACCESS_KEY);
    try {
      const res = await fetch(
        "https://api.web3forms.com/submit",
        { method: "POST", body: data }
      );
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const input = "w-full rounded-lg border border-slate-300 " +
    "bg-transparent px-3 py-2 dark:border-slate-700";

  return (
    <section id="contact" className="mx-auto max-w-2xl
      px-4 py-20">
      <h2 className="mb-2 text-3xl font-bold">Contact</h2>
      <p className="mb-8 text-slate-600 dark:text-slate-400">
        Hiring, or have a question? Email{" "}
        <a className="text-brand-600"
          href={`mailto:${profile.email}`}>
          {profile.email}
        </a>{" "}or use the form.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm">Name</span>
          <input name="name" required className={input} />
        </label>
        <label className="block">
          <span className="text-sm">Email</span>
          <input name="email" type="email" required
            className={input} />
        </label>
        <label className="block">
          <span className="text-sm">Message</span>
          <textarea name="message" rows="5" required
            className={input} />
        </label>
        <input type="checkbox" name="botcheck"
          className="hidden" tabIndex="-1" />
        <button type="submit" disabled={status === "sending"}
          className="rounded-lg bg-brand-600 px-5 py-3
          font-medium text-white disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        <p aria-live="polite" className="text-sm">
          {status === "sent" && "Thanks! I will reply soon."}
          {status === "error" &&
            "Something went wrong. Please email me."}
        </p>
      </form>
    </section>
  );
}