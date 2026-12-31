"use client";

import { useState } from "react";

type Area = { id: string; label: string; blurb: string; items: string[] };

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <span key={i} className="text-fg">
            {part.slice(2, -2)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function Areas({ areas }: { areas: Area[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="border-t border-line">
      {areas.map((a, idx) => {
        const isOpen = open === a.id;
        return (
          <li key={a.id} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? null : a.id)}
              aria-expanded={isOpen}
              className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 text-left md:grid-cols-[6rem_1fr_1fr_auto]"
            >
              <span className="meta text-muted">
                ({String(idx + 1).padStart(2, "0")})
              </span>
              <span className="text-3xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-5xl">
                {a.label}
              </span>
              <span className="hidden text-muted md:block">{a.blurb}</span>
              <span
                className={`text-2xl text-muted transition-transform duration-300 ${
                  isOpen ? "rotate-45 text-accent" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <ul className="grid gap-x-12 gap-y-4 pb-10 md:ml-[7rem] md:grid-cols-2">
                  {a.items.map((item) => (
                    <li key={item} className="flex gap-3 text-muted">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 bg-accent" />
                      <span>
                        <Rich text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
