import {
  personalInfo,
  experience,
  projects,
  education,
  skills,
  selectedWork,
  workProjects,
} from "@/data/portfolio";
import Clock from "@/components/Clock";
import Areas from "@/components/Areas";
import Avatar from "@/components/Avatar";

const job = experience[0];

const numbers = [
  { v: "3+", l: "Years in production" },
  { v: "4", l: "Platforms shipped" },
  { v: "10+", l: "Engineers onboarded" },
  { v: "3", l: "App stores released to" },
];

const toolbox: [string, string[]][] = [
  ["AI", skills.ai],
  ["DevOps", skills.devops],
  ["Frontend", skills.frontend],
  ["Backend", skills.backend],
  ["Languages", skills.languages],
  ["Observability", skills.monitoring],
];

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function SectionHead({ n, title, aside }: { n: string; title: string; aside?: string }) {
  return (
    <div className="reveal mb-12 flex items-end justify-between gap-6 border-b border-line pb-4">
      <h2 className="flex items-baseline gap-4">
        <span className="meta text-accent">({n})</span>
        <span className="text-sm uppercase tracking-[0.2em]">{title}</span>
      </h2>
      {aside && <span className="meta text-muted">{aside}</span>}
    </div>
  );
}

const ext = { target: "_blank", rel: "noreferrer" } as const;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header className="mx-auto flex min-h-svh max-w-[1440px] flex-col px-5 py-6 md:px-10">
        <div
          className="rise meta grid grid-cols-2 gap-y-4 text-muted md:grid-cols-4"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div>
            <p className="text-fg">{personalInfo.name}</p>
            <p>Full Stack + DevOps</p>
          </div>
          <nav className="hidden md:block">
            {nav.map((l, i) => (
              <a key={l.href} href={l.href} className="u mr-5 inline-block hover:text-fg">
                0{i + 1} {l.label}
              </a>
            ))}
          </nav>
          <div className="text-right md:text-left">
            <p>Goa, India</p>
            <p className="text-fg">
              <Clock />
            </p>
          </div>
          <div className="col-span-2 md:col-span-1 md:text-right">
            <p>
              Open to collaborate
              <br />
              Remote · hybrid · relocation
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-8 py-16">
          <Avatar className="rise h-36 w-36 md:hidden" />
          <h1
            className="rise relative text-[clamp(2.75rem,8vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.055em]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {/* sits beside the two short lines, sized in ems so it scales with the type */}
            <Avatar className="absolute bottom-[0.95em] right-0 hidden h-[2.3em] w-[2.3em] md:block" />
            Web &amp; mobile apps<span className="text-accent">.</span>
            <br />
            AI agents<span className="text-accent">.</span>
            <br />
            The pipelines that{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em]">
              ship
            </span>{" "}
            them<span className="text-accent">.</span>
          </h1>
        </div>

        <div
          className="rise grid gap-10 border-t border-line pt-6 md:grid-cols-12"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <p className="max-w-[44ch] text-lg leading-snug text-muted md:col-span-5">
            I&apos;m Aman, a full stack and React Native engineer at{" "}
            <span className="text-fg">{job.company}</span> who also owns the
            DevOps. I was the sole founding engineer on a leading bank&apos;s
            investment app, and I run its CI/CD, builds and store releases.
            Before that, React and Go on a trade finance portal.
          </p>
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-7">
            {numbers.map((n) => (
              <div key={n.l}>
                <dt className="meta order-2 text-muted">{n.l}</dt>
                <dd className="text-4xl font-medium tracking-tight">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* WORK */}
        <section id="work" className="scroll-mt-8 pt-32">
          <SectionHead
            n="01"
            title="Work"
            aside={`${job.title} · ${job.company} · 2023 → now`}
          />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {selectedWork.map((w, i) => (
              <li
                key={w.title}
                className="reveal group flex flex-col bg-bg p-6 transition-colors duration-300 hover:bg-surface md:p-8"
              >
                <div className="meta flex justify-between text-muted">
                  <span className="text-accent">{w.area}</span>
                  <span>
                    {w.project} · {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-10 text-2xl font-medium tracking-tight">
                  {w.title}
                </h3>
                <p className="mt-3 text-muted">{w.summary}</p>
                <div className="mt-auto pt-10">
                  <p className="text-4xl font-medium tracking-tight transition-colors group-hover:text-accent">
                    {w.metric}
                  </p>
                  <p className="meta mt-1 text-muted">{w.metricLabel}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {w.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>

          <div className="reveal mt-24">
            <p className="meta mb-6 text-muted">The full story, by project</p>
            <Areas areas={workProjects} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-8 pt-40">
          <SectionHead n="02" title="Side projects" aside="Built for fun, shipped anyway" />
          <ul>
            {projects.map((p, i) => (
              <li key={p.title} className="reveal border-b border-line">
                <a
                  href={p.github ?? p.link}
                  {...ext}
                  className="group grid gap-4 py-10 md:grid-cols-12 md:items-baseline"
                >
                  <span className="meta text-muted md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-5xl font-medium leading-[0.95] tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:col-span-6 md:text-6xl">
                    {p.title}{" "}
                    <span className="inline-block align-top text-3xl text-muted transition-all duration-500 group-hover:-translate-y-2 group-hover:text-accent">
                      ↗
                    </span>
                  </span>
                  <span className="text-muted md:col-span-3">{p.description}</span>
                  <span className="meta text-muted md:col-span-2 md:text-right">
                    {p.award ?? p.techStack.slice(0, 3).join(" · ")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* TOOLBOX */}
        <section className="pt-40">
          <SectionHead
            n="03"
            title="Toolbox"
            aside={`B.E. Computer Engg · ${education.school} · CGPA ${education.cgpa}`}
          />
          <div className="reveal grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-6">
            {toolbox.map(([group, list]) => (
              <div key={group}>
                <p className="meta mb-4 text-accent">{group}</p>
                <ul className="space-y-1.5 text-muted">
                  {list.map((s) => (
                    <li key={s} className="transition-colors hover:text-fg">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="mt-48 overflow-hidden border-t border-line">
        <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10">
          <div className="reveal grid gap-10 md:grid-cols-12">
            <p className="text-4xl font-medium leading-[1.05] tracking-tight md:col-span-7 md:text-6xl">
              Got something worth{" "}
              <span className="font-serif font-normal italic">building</span>?
              <br />
              Let&apos;s talk<span className="text-accent">.</span>
            </p>
            <div className="flex flex-col justify-end gap-3 md:col-span-5 md:items-end">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group inline-flex items-center gap-3 text-xl md:text-2xl"
              >
                <span className="u">{personalInfo.email}</span>
                <span className="text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <div className="meta flex gap-6 text-muted">
                <a href={personalInfo.github} {...ext} className="u hover:text-fg">
                  GitHub
                </a>
                <a href={personalInfo.linkedin} {...ext} className="u hover:text-fg">
                  LinkedIn
                </a>
                <a href={personalInfo.resume} {...ext} className="u hover:text-fg">
                  Résumé
                </a>
              </div>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap text-center text-[21.5vw] font-medium leading-[0.75] tracking-[-0.07em] text-surface"
          style={{ WebkitTextStroke: "1px var(--line)" }}
        >
          Aman Lad
        </p>
        <div className="meta mx-auto flex max-w-[1440px] justify-between px-5 py-6 text-muted md:px-10">
          <span>© {new Date().getFullYear()}</span>
          <span>Built in Goa</span>
        </div>
      </footer>
    </>
  );
}
