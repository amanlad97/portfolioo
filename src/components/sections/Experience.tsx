import Section from "@/components/ui/Section";
import { experience } from "@/data/portfolio";

const categoryTitles: Record<string, string> = {
  ai: "AI engineering",
  devops: "DevOps and release engineering",
  platform: "Investment platform for a leading bank",
  web: "Trade finance portal",
};

export default function Experience() {
  return (
    <Section id="experience" number="02" title="Experience">
      {experience.map((exp) => {
        const current = exp.duration.includes("Present");
        return (
          <article key={exp.company + exp.duration} className="rounded-2xl border border-line bg-card p-6">
            <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-xl font-medium leading-7 text-fg">{exp.title}</h3>
                <p className="text-[15px] text-fg-2">{exp.company}</p>
              </div>
              <div className="font-mono text-xs leading-5 text-muted sm:text-right">
                <p className="flex items-center gap-2 sm:justify-end">
                  {current && <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />}
                  {exp.duration.replace("Present", "present")}
                </p>
                <p>{exp.location}</p>
              </div>
            </header>

            <div className="grid gap-3 md:grid-cols-2">
              {Object.entries(exp.highlights).map(([category, items]) => (
                <div key={category} className="rounded-xl bg-bg-deep/50 p-5">
                  <h4 className="mb-3 text-sm font-medium text-fg">{categoryTitles[category]}</h4>
                  <ul className="space-y-2">
                    {items.map((item, i) => (
                      <li key={i} className="highlight relative pl-4 text-sm leading-[22px] text-fg-2">
                        <span className="absolute left-0 top-[11px] h-px w-2 bg-muted" aria-hidden="true" />
                        <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {exp.techStack.map((tech) => (
                <li key={tech} className="rounded-md bg-raised px-2 py-1 font-mono text-xs text-fg-2">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </Section>
  );
}
