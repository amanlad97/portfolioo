import Section from "@/components/ui/Section";
import { objective, education, stats } from "@/data/portfolio";

export default function About() {
  return (
    <Section id="about" number="01" title="About">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-4 rounded-2xl border border-line bg-card p-6">
          <p className="text-lg leading-7 text-fg">
            I&apos;m a Full Stack + DevOps Engineer with 3+ years of experience shipping production
            web and mobile apps, currently at BBD Software in Pune, India.
          </p>
          <p className="text-[15px] leading-6 text-fg-2">{objective}</p>
          <p className="text-[15px] leading-6 text-fg-2">
            I like owning things end to end: from the first commit of a monorepo to the pipeline
            that signs and ships it to the app stores, and the AI agent that triages what breaks in
            production.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-card p-5">
              <dd
                className={`text-[28px] font-medium leading-none tracking-[-0.01em] tabular-nums ${
                  stat.highlight ? "text-accent" : "text-fg"
                }`}
              >
                {stat.value}
              </dd>
              <dt className="text-sm leading-5 text-fg-2">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12">
        <h3 className="mb-4 text-[15px] font-medium text-fg">Education</h3>
        <div className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div>
            <p className="text-[15px] font-medium text-fg">{education.degree}</p>
            <p className="mt-1 text-sm text-fg-2">{education.school}</p>
          </div>
          <div className="font-mono text-xs leading-5 text-muted sm:text-right">
            <p>{education.duration}</p>
            <p className="tabular-nums">
              CGPA {education.cgpa} · Grade {education.grade}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
