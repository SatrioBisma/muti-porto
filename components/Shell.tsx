import { Anybody } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import type { Dictionary, Lang } from "@/content/types";
import { site } from "@/content/site";
import "@/app/globals.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody" });

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${GeistSans.variable} ${anybody.variable}`}>
      <body>{children}</body>
    </html>
  );
}

export const viewport: Viewport = { themeColor: "#10130d" };

export function metadataFor(t: Dictionary): Metadata {
  const path = t.lang === "id" ? "/" : "/en";
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: path, languages: { id: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      siteName: site.name,
      locale: t.lang === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}
