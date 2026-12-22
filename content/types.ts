export type Lang = "id" | "en";

export type Shot = { src: string; alt: string; mobile?: boolean };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  shots: Shot[];
};

export type Service = { title: string; body: string; gets: string[]; proof: string };

export type ArchiveItem = { name: string; kind: string; platform: string; logo: string };

export type Dictionary = {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { services: string; work: string; about: string; contact: string; cta: string; menu: string; close: string; skip: string };
  hero: { headline: string; body: string; primary: string; secondary: string; showcase: string };
  services: { title: string; intro: string; proofLabel: string; items: Service[] };
  work: {
    title: string;
    intro: string;
    grid: string;
    list: string;
    view: string;
    open: string;
    problem: string;
    built: string;
    stack: string;
    close: string;
    ask: string;
    askMessage: string;
    archiveTitle: string;
    archiveIntro: string;
    projects: Project[];
    archive: ArchiveItem[];
  };
  about: { title: string; photoAlt: string; paragraphs: string[]; facts: { label: string; value: string }[]; link: string };
  contact: {
    title: string;
    body: string;
    name: string;
    namePlaceholder: string;
    need: string;
    needs: string[];
    message: string;
    messagePlaceholder: string;
    submit: string;
    note: string;
    or: string;
    waGreeting: string;
    waTemplate: { name: string; need: string };
  };
  footer: { top: string };
};
