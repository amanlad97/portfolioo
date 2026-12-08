import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

const whoami = [
  ["name", personalInfo.name],
  ["role", personalInfo.role],
  ["location", personalInfo.location],
  ["experience", personalInfo.experience],
];

const focus = ["React Native", "TypeScript", "Azure DevOps", "AI Agents"];

// Quality gates from the Azure DevOps pipelines described in Experience
const stages = [
  { name: "secret scan" },
  { name: "lint" },
  { name: "typecheck" },
  { name: "audit" },
  { name: "expo doctor" },
  { name: "eas build", meta: "30m", was: "50m" },
];

function Terminal() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex h-10 items-center border-b border-line bg-bg-deep/60 px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border border-line-strong" />
          <span className="h-3 w-3 rounded-full border border-line-strong" />
          <span className="h-3 w-3 rounded-full border border-line-strong" />
        </div>
        <span className="flex-1 pr-14 text-center font-mono text-xs text-muted">aman@portfolio: ~</span>
      </div>

      <div className="p-5 font-mono text-xs leading-5 sm:p-6 sm:text-[13px]">
        <p className="text-fg">
          <span className="text-accent">❯</span> whoami
        </p>
        <dl className="mt-2 grid grid-cols-[88px_1fr] gap-x-4 gap-y-1 sm:grid-cols-[96px_1fr]">
          {whoami.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{k}</dt>
              <dd className="text-fg">{v}</dd>
            </div>
          ))}
          <dt className="text-muted">focus</dt>
          <dd className="text-fg-2">{focus.join(" · ")}</dd>
        </dl>

        <p className="mt-6 text-fg">
          <span className="text-accent">❯</span> pipeline status --latest
        </p>
        <ul className="mt-2 space-y-1">
          {stages.map((s) => (
            <li key={s.name} className="grid grid-cols-[12px_1fr_auto] items-center gap-x-3">
              <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />
              <span className="text-fg-2">{s.name}</span>
              <span className="tabular-nums text-muted">
                {s.meta ? (
                  <>
                    <span className="mr-2 line-through decoration-muted/60">{s.was}</span>
                    <span className="text-fg">{s.meta}</span>
                  </>
                ) : (
                  "passed"
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-positive">✓ all stages passed</p>
        <p className="mt-4 flex items-center gap-2 text-fg">
          <span className="text-accent">❯</span>
          <span className="inline-block h-4 w-2 bg-fg-2" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-56px)] max-w-[1120px] items-center px-6 py-16 md:px-8 lg:py-20"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="mb-8 flex items-center gap-4">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-line object-cover object-top"
              priority
            />
            <div>
              <p className="text-[15px] font-medium text-fg">{personalInfo.name}</p>
              <p className="text-sm text-fg-2">
                {personalInfo.role} · {personalInfo.location}
              </p>
            </div>
          </div>

          <h1 className="text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-fg md:text-[56px] md:tracking-[-0.03em]">
            Production apps, and the pipelines and AI agents behind them
          </h1>

          <p className="mt-6 max-w-[36rem] text-lg leading-7 text-fg-2">
            {personalInfo.experience} at BBD Software shipping React Native and React apps, and
            owning the Azure DevOps CI/CD, app store releases and the AI agent that triages what
            breaks in production.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-fg px-5 text-[15px] font-medium text-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.98]"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-line bg-raised px-5 text-[15px] font-medium text-fg transition-[background-color,transform] duration-150 ease-out hover:bg-raised-hover active:scale-[0.98]"
            >
              View work
            </a>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
