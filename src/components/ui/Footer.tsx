import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between md:px-8">
        <p>
          {personalInfo.name} · {personalInfo.location}
        </p>
        <p className="tabular-nums">© {currentYear}</p>
      </div>
    </footer>
  );
}
