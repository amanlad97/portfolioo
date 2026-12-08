import Section from "@/components/ui/Section";
import Icon, { type IconName } from "@/components/ui/Icon";
import { personalInfo } from "@/data/portfolio";

const contactLinks: { label: string; value: string; href: string; icon: IconName }[] = [
  { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: "mail" },
  { label: "LinkedIn", value: "aman-lad", href: personalInfo.linkedin, icon: "linkedin" },
  { label: "Website", value: "amanlad.world", href: personalInfo.website, icon: "globe" },
];

export default function Contact() {
  return (
    <Section id="contact" number="05" title="Get in touch">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <p className="max-w-[28rem] text-lg leading-7 text-fg-2">
            I&apos;m interested in new opportunities, interesting projects, or a chat about
            engineering.
          </p>
          <a
            href={personalInfo.resume}
            download
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-[10px] bg-fg px-5 text-[15px] font-medium text-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.98]"
          >
            <Icon name="download" />
            Download resume
          </a>
        </div>

        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
          {contactLinks.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors duration-150 ease-out hover:bg-raised"
                >
                  <Icon name={link.icon} size={18} className="text-muted" />
                  <span className="w-20 text-sm text-fg-2">{link.label}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] text-fg">{link.value}</span>
                  <Icon
                    name="arrowUpRight"
                    className="text-muted transition-colors duration-150 ease-out group-hover:text-fg"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
