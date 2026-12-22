"use client";

import type { FormEvent } from "react";
import type { Dictionary } from "@/content/types";
import { waLink } from "@/content/site";

const field =
  "mt-2 w-full rounded-lg border border-lime-deep/45 bg-transparent px-4 py-3 text-base text-lime-deep placeholder:text-lime-deep/70 focus:border-lime-deep";

export function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    // Fungsi pengganti dipakai supaya karakter seperti "$&" dari pengunjung tidak ditafsirkan.
    const text = [
      t.waTemplate.name.replace("{name}", () => value("name")),
      t.waTemplate.need.replace("{need}", () => value("need")),
      value("message"),
    ].join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block font-medium">
        {t.name}
        <input name="name" required maxLength={80} autoComplete="name" placeholder={t.namePlaceholder} className={field} />
      </label>
      <label className="block font-medium">
        {t.need}
        <select name="need" className={`${field} [color-scheme:light]`}>
          {t.needs.map((n) => (
            <option key={n} className="bg-white text-black">
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="block font-medium">
        {t.message}
        <textarea name="message" required rows={4} maxLength={1000} placeholder={t.messagePlaceholder} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="rounded-lg bg-lime-deep px-6 py-3.5 font-semibold text-bone transition-colors hover:bg-ink">
          {t.submit}
        </button>
        <p className="text-sm">{t.note}</p>
      </div>
    </form>
  );
}
