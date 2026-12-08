import Section from "@/components/ui/Section";
import { skills, additionalSkills } from "@/data/portfolio";

const categoryTitles: Record<string, string> = {
  ai: "AI",
  languages: "Languages",
  frontend: "Frontend and mobile",
  backend: "Backend and data",
  database: "Database",
  devops: "DevOps and cloud",
  monitoring: "Observability and security",
};

export default function Skills() {
  return (
    <Section id="skills" number="03" title="Skills">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="rounded-2xl border border-line bg-card p-5">
            <h3 className="mb-3 font-mono text-xs text-muted">{categoryTitles[category]}</h3>
            <ul className="space-y-1">
              {items.map((name) => (
                <li key={name} className="text-[15px] leading-7 text-fg">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="mb-4 text-[15px] font-medium text-fg">Also worked with</h3>
        <ul className="flex flex-wrap gap-2">
          {additionalSkills.map((skill) => (
            <li key={skill} className="rounded-md bg-raised px-2 py-1 font-mono text-xs text-fg-2">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
