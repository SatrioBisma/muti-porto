"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Dictionary, Project } from "@/content/types";
import { waLink } from "@/content/site";
import { ArrowIcon, CheckIcon, CloseIcon } from "./icons";

type View = "grid" | "list";

export function Work({ t }: { t: Dictionary }) {
  const w = t.work;
  const [view, setView] = useState<View>("grid");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (p: Project) => {
    // Isi dialog dirender dulu supaya fokus jatuh ke tombol tutup, bukan ke seluruh dialog.
    flushSync(() => setSelected(p));
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };

  return (
    <section id="karya" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="heading max-w-[18ch]">{w.title}</h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-moss">{w.intro}</p>
          </div>
          <div role="group" aria-label={w.view} className="flex w-fit shrink-0 rounded-lg bg-panel p-1">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className="rounded-md px-5 py-2.5 text-sm font-medium text-moss transition-colors hover:text-bone aria-pressed:bg-lime aria-pressed:text-lime-deep"
              >
                {v === "grid" ? w.grid : w.list}
              </button>
            ))}
          </div>
        </div>

        {view === "grid" ? (
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {w.projects.map((p) => (
              <li key={p.slug}>
                <button type="button" onClick={() => open(p)} className="group block w-full text-left">
                  <span className="block overflow-hidden rounded-xl bg-panel px-5 pt-5 transition-colors duration-300 group-hover:bg-lime sm:px-8 sm:pt-8">
                    <span className="relative block aspect-[16/9] overflow-hidden rounded-t-lg">
                      <Image
                        src={p.shots[0].src}
                        alt={p.shots[0].alt}
                        fill
                        sizes="(min-width: 768px) 44vw, 90vw"
                        className="object-cover object-top"
                      />
                    </span>
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-4">
                    <span className="text-2xl font-semibold tracking-tight">{p.name}</span>
                    <span className="flex shrink-0 items-center gap-1.5 text-sm text-moss transition-colors group-hover:text-lime">
                      {w.open} <ArrowIcon />
                    </span>
                  </span>
                  <span className="mt-1 block text-moss">{p.kind}</span>
                  <span className="mt-3 block max-w-[58ch] leading-relaxed">{p.summary}</span>
                  <span className="mt-3 block text-sm text-moss">{p.stack.join(", ")}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-12 border-t border-line">
            {w.projects.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => open(p)}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 text-left md:grid-cols-[14rem_1fr_1fr_auto]"
                >
                  <span className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-lime">{p.name}</span>
                  <span className="col-start-1 text-moss md:col-start-auto">{p.kind}</span>
                  <span className="col-start-1 text-sm text-moss md:col-start-auto">{p.stack.join(", ")}</span>
                  <span className="col-start-2 row-span-3 row-start-1 text-moss transition-colors group-hover:text-lime md:col-start-auto md:row-span-1 md:row-start-auto">
                    <ArrowIcon className="size-5" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-24 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{w.archiveTitle}</h3>
            <p className="mt-2 text-moss">{w.archiveIntro}</p>
          </div>
          <ul className="border-t border-line">
            {w.archive.map((a) => (
              <li key={a.name} className="flex items-center gap-4 border-b border-line py-4">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">
                  <Image src={a.logo} alt="" fill sizes="48px" className="object-contain p-1" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{a.name}</span>
                  <span className="block text-moss">{a.kind}</span>
                </span>
                <span className="shrink-0 text-sm text-moss">{a.platform}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="judul-detail"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => setSelected(null)}
        className="m-auto max-h-[92dvh] w-[min(68rem,94vw)] overflow-y-auto rounded-2xl bg-ink text-bone"
      >
        {selected && <Detail project={selected} t={t} onClose={() => dialog.current?.close()} />}
      </dialog>
    </section>
  );
}

function Detail({ project: p, t, onClose }: { project: Project; t: Dictionary; onClose: () => void }) {
  const w = t.work;
  const wide = p.shots.filter((s) => !s.mobile);
  const phone = p.shots.find((s) => s.mobile);

  return (
    <div>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ink px-5 py-4 sm:px-8">
        <div>
          <h3 id="judul-detail" className="text-2xl font-semibold tracking-tight">
            {p.name}
          </h3>
          <p className="text-moss">{p.kind}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={w.close} className="grid size-11 shrink-0 place-items-center rounded-lg bg-panel transition-colors hover:bg-lime hover:text-lime-deep">
          <CloseIcon />
        </button>
      </div>

      <div className="space-y-10 px-5 py-8 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <div>
            <h4 className="font-semibold text-lime">{w.problem}</h4>
            <p className="mt-3 leading-relaxed">{p.problem}</p>
            <h4 className="mt-8 font-semibold text-lime">{w.stack}</h4>
            <p className="mt-3 text-moss">{p.stack.join(", ")}</p>
          </div>
          <div>
            <h4 className="font-semibold text-lime">{w.built}</h4>
            <ul className="mt-3 space-y-3">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-lime" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={phone ? "grid items-start gap-5 md:grid-cols-[1fr_15rem]" : ""}>
          <div className="space-y-5">
            {wide.map((s) => (
              <Image key={s.src} src={s.src} alt={s.alt} width={2160} height={1350} sizes="(min-width: 1100px) 60rem, 90vw" className="h-auto w-full rounded-lg" />
            ))}
          </div>
          {phone && (
            <Image src={phone.src} alt={phone.alt} width={780} height={1560} sizes="15rem" className="mx-auto h-auto w-full max-w-60 rounded-lg" />
          )}
        </div>

        <div className="on-lime flex flex-col gap-4 rounded-xl bg-lime p-6 text-lime-deep sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-semibold">{w.ask}</p>
          <a
            href={waLink(w.askMessage.replace("{name}", p.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit whitespace-nowrap rounded-lg bg-lime-deep px-5 py-3 font-semibold text-bone transition-colors hover:bg-ink"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
