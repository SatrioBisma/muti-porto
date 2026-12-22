"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/types";
import { site, waLink } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";

export function Nav({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#layanan", label: t.nav.services },
    { href: "#karya", label: t.nav.work },
    { href: "#tentang", label: t.nav.about },
    { href: "#kontak", label: t.nav.contact },
  ];

  const language = (
    <div className="flex items-center gap-1 text-sm">
      {(["id", "en"] as const).map((l) => (
        <a
          key={l}
          href={l === "id" ? "/" : "/en"}
          hrefLang={l}
          lang={l}
          aria-label={l === "id" ? "Bahasa Indonesia" : "English"}
          aria-current={t.lang === l ? "page" : undefined}
          className="rounded-md px-2 py-1.5 text-moss transition-colors hover:text-bone aria-[current]:font-semibold aria-[current]:text-lime"
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur-sm">
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-lime focus:px-4 focus:py-2 focus:text-lime-deep">
        {t.nav.skip}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#isi" className="whitespace-nowrap font-display text-xl font-extrabold tracking-tight [font-stretch:130%]">
          {site.name}
        </a>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3 py-2 text-[0.95rem] text-moss transition-colors hover:text-bone">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">{language}</div>
          <a
            href={waLink(t.contact.waGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-lg bg-lime px-4 py-2.5 text-sm font-semibold text-lime-deep transition-colors hover:bg-bone sm:block"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-hp"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="-mr-2 grid size-11 place-items-center rounded-lg lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-hp" className="absolute inset-x-0 top-full border-b border-line bg-ink lg:hidden">
          <nav aria-label={t.nav.menu} className="shell flex flex-col py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-xl font-medium">
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4 sm:hidden">
              {language}
              <a
                href={waLink(t.contact.waGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-lg bg-lime px-4 py-3 text-sm font-semibold text-lime-deep"
              >
                {t.nav.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
