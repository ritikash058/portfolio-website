"use client";

import SkillBar from "./Skillbar";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { projects, personalProjects } from "@/utils/data";

const stats = [
  { value: "3+", label: "Years experience" },
  { value: `${projects.length + personalProjects.length}+`, label: "Projects built" },
  { value: "5", label: "Payment gateways" },
  { value: "2", label: "Platforms: web & mobile" },
];

const highlights = [
  { icon: "💻", title: "Full-stack web & mobile", text: "React, Next.js and React Native front to back." },
  { icon: "☁️", title: "Cloud-native on AWS", text: "Deployments, storage and containers with Docker." },
  { icon: "🔗", title: "Scalable APIs & databases", text: "Node.js services on PostgreSQL and MongoDB." },
  { icon: "💳", title: "Payment integrations", text: "eSewa, Khalti, FonePay, Paytrail and Stripe." },
];

const proficiency = [
  { label: "JavaScript / TypeScript", level: 95 },
  { label: "React / Next.js", level: 95 },
  { label: "HTML / CSS / Tailwind", level: 95 },
  { label: "Node.js / Express", level: 90 },
  { label: "PostgreSQL / MongoDB", level: 85 },
  { label: "Git / CI-CD", level: 85 },
  { label: "React Native", level: 80 },
  { label: "AWS / Docker", level: 75 },
  {label: "Flutter", level: 40 },
];

export default function About() {
  const header = useScrollAnimation<HTMLDivElement>("fade-down", { threshold: 0.2 });
  const bio = useScrollAnimation<HTMLDivElement>("slide-right", { threshold: 0.2 });
  const skillsCard = useScrollAnimation<HTMLDivElement>("slide-left", {
    threshold: 0.2,
    delay: 150,
  });

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      {/* soft background glows */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-100/60 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-purple-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={header.ref} className={`text-center mb-16 ${header.className}`}>
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
            Get to Know Me
          </h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Bio */}
          <div ref={bio.ref} className={`lg:col-span-3 ${bio.className}`}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
              I turn complex problems into{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
                simple, elegant products.
              </span>
            </h3>

            <div className="mt-6 space-y-4 border-l-2 border-indigo-200 pl-5">
              <p className="text-gray-600 leading-relaxed">
                With over <strong className="text-gray-900">3 years of experience</strong> in
                software development, I&apos;ve worked on diverse projects ranging from
                enterprise applications to innovative startups. My journey began with a
                strong foundation in computer science fundamentals, which has allowed me
                to adapt quickly to new technologies.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I specialize in <strong className="text-gray-900">full-stack development</strong>{" "}
                with a focus on React, Next.js, Node.js, and cloud technologies, building
                things that provide real value to users.
              </p>
              <p className="text-gray-600 leading-relaxed">
                When I&apos;m not coding, you can find me exploring the latest tech trends
                and experimenting with new things.
              </p>
            </div>

            {/* Stats */}
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-indigo-100 bg-white/80 backdrop-blur p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <dd className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-indigo-600 to-purple-500 bg-clip-text text-transparent">
                    {s.value}
                  </dd>
                  <dt className="mt-1 text-xs text-gray-500 leading-tight">{s.label}</dt>
                </div>
              ))}
            </dl>

            {/* Highlights */}
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {highlights.map((h) => (
                <li
                  key={h.title}
                  className="group flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
                >
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg transition group-hover:scale-110 group-hover:rotate-6"
                  >
                    {h.icon}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-gray-900">{h.title}</span>
                    <span className="block text-xs text-gray-500 mt-0.5 leading-relaxed">
                      {h.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Core proficiency */}
          <div
            ref={skillsCard.ref}
            className={`lg:col-span-2 relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/60 p-8 shadow-sm ${skillsCard.className}`}
          >
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">Core Proficiency</h3>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
                  {proficiency.length} areas
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-7">
                The tools I reach for every day.
              </p>

              <div className="space-y-5">
                {proficiency.map((p, i) => (
                  <SkillBar key={p.label} label={p.label} level={p.level} delay={i * 120} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
