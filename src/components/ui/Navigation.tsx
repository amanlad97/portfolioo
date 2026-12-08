"use client";

import { useState, useEffect } from "react";
import { navItems, personalInfo } from "@/data/portfolio";
import Icon from "@/components/ui/Icon";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      let current = "";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && scrollPos >= section.offsetTop) current = item.id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 no-print">
      <nav className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6 md:px-8">
        <a href="#home" className="text-base font-medium tracking-[-0.01em] text-fg">
          {personalInfo.name}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "true" : undefined}
              className={`rounded-lg px-3 py-2 text-sm transition-colors duration-150 ease-out ${
                activeSection === item.id ? "text-fg" : "text-fg-2 hover:text-fg"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={personalInfo.resume}
            download
            className="ml-3 inline-flex h-8 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm text-fg transition-colors duration-150 ease-out hover:bg-raised-hover"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-fg-2 transition-colors duration-150 ease-out hover:text-fg md:hidden"
        >
          <Icon name={open ? "x" : "menu"} size={18} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-line px-6 pb-4 pt-2 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`flex h-10 items-center text-[15px] ${
                activeSection === item.id ? "text-fg" : "text-fg-2"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a href={personalInfo.resume} download className="flex h-10 items-center gap-2 text-[15px] text-fg">
            <Icon name="download" />
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
