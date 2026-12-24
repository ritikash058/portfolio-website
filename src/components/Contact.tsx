"use client";

import { useState } from "react";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/utils/icon";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const EMAIL = "ritikashrestha058@gmail.com";

const channels = [
  {
    title: "Email Me",
    subtitle: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <EmailIcon />,
  },
  {
    title: "LinkedIn",
    subtitle: "Connect professionally",
    href: "https://linkedin.com/in/ritika-shresth",
    icon: <LinkedInIcon />,
  },
  {
    title: "GitHub",
    subtitle: "Explore my projects",
    href: "https://github.com/ritikash058",
    icon: <GitHubIcon />,
  },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export default function Contact() {
  const left = useScrollAnimation<HTMLDivElement>("slide-left", { threshold: 0.15 });
  const right = useScrollAnimation<HTMLDivElement>("slide-right", {
    threshold: 0.15,
    delay: 150,
  });
  const emptyForm = { name: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  // Sends the message to my inbox through Web3Forms (https://web3forms.com).
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: form.subject
            ? `Portfolio: ${form.subject}`
            : `Portfolio message from ${form.name}`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      setForm(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div ref={left.ref} className={left.className}>
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
            Let&apos;s talk about your next project.
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed mb-8">
            Whether you have a website idea, a project opportunity or simply
            want to connect, my inbox is always open.
          </p>

          <div className="space-y-4">
            {channels.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 transition hover:border-indigo-200 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-gray-900">
                    {c.title}
                  </span>
                  <span className="block truncate text-gray-500">{c.subtitle}</span>
                </span>
              </a>
            ))}
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-gray-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to new opportunities and project discussions
          </p>
        </div>

        <div
          ref={right.ref}
          className={`rounded-2xl border border-gray-100 bg-white p-6 sm:p-10 shadow-sm ${right.className}`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            Send Me a Message
          </h3>
          <p className="mt-3 mb-8 text-lg text-gray-500">
            Fill out the form and I&apos;ll get back to you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Your Name</span>
              <input required value={form.name} onChange={update("name")} placeholder="Enter your name" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Your Email</span>
              <input required type="email" value={form.email} onChange={update("email")} placeholder="Enter your email" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Subject</span>
              <input value={form.subject} onChange={update("subject")} placeholder="What would you like to discuss?" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Your Message</span>
              <textarea required rows={5} value={form.message} onChange={update("message")} placeholder="Tell me about your project..." className={`${inputClass} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 hover:scale-105 duration-300 disabled:opacity-60 disabled:hover:scale-100"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
                <span aria-hidden>↗</span>
              </button>
              <p role="status" className="text-sm">
                {status === "sent" && (
                  <span className="text-emerald-600">
                    Thanks! Your message was sent. I&apos;ll get back to you soon.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-600">
                    Something went wrong. Please email me at{" "}
                    <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
