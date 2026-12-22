import Image from "next/image";
import type { Dictionary } from "@/content/types";
import { site, waLink } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { ArrowIcon, CheckIcon } from "./icons";
import { Nav } from "./Nav";
import { Showcase } from "./Showcase";
import { Work } from "./Work";

export function Home({ t }: { t: Dictionary }) {
  return (
    <>
      <Nav t={t} />
      <main id="isi">
        <Hero t={t} />
        <Services t={t} />
        <Work t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <footer className="on-lime bg-lime text-lime-deep">
        <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-lime-deep/25 py-6 text-sm">
          <p>
            © {new Date().getFullYear()} {site.name}, {site.owner}
          </p>
          <a href="#isi" className="py-2 font-medium underline-offset-4 hover:underline">
            {t.footer.top}
          </a>
        </div>
      </footer>
    </>
  );
}

function Hero({ t }: { t: Dictionary }) {
  return (
    <section className="overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
      <div className="shell">
        <p className="wordmark -ml-[0.04em] text-lime">{site.name}</p>
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <h1 className="max-w-[20ch] text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{t.hero.headline}</h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-moss">{t.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#kontak" className="rounded-lg bg-lime px-5 py-3.5 font-semibold text-lime-deep transition-colors hover:bg-bone">
                {t.hero.primary}
              </a>
              <a href="#karya" className="rounded-lg border border-line px-5 py-3.5 font-semibold transition-colors hover:border-lime hover:text-lime">
                {t.hero.secondary}
              </a>
            </div>
          </div>
          <Showcase projects={t.work.projects} label={t.hero.showcase} />
        </div>
      </div>
    </section>
  );
}

function Services({ t }: { t: Dictionary }) {
  const s = t.services;
  return (
    <section id="layanan" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <h2 className="heading max-w-[16ch]">{s.title}</h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-moss">{s.intro}</p>
        <div className="mt-12 border-t border-line">
          {s.items.map((item) => (
            <article key={item.title} className="grid gap-x-12 gap-y-5 border-b border-line py-9 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_0.95fr]">
              <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-[1.75rem]">{item.title}</h3>
              <div>
                <p className="max-w-[48ch] leading-relaxed">{item.body}</p>
                <p className="mt-4 text-moss">
                  {s.proofLabel}: {item.proof}
                </p>
              </div>
              <ul className="space-y-2.5 md:col-start-2 lg:col-start-auto">
                {item.gets.map((g) => (
                  <li key={g} className="flex gap-3">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-lime" />
                    {g}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ t }: { t: Dictionary }) {
  const a = t.about;
  return (
    <section id="tentang" className="border-t border-line py-20 md:py-28">
      <div className="shell grid gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16 lg:gap-24">
        <Image
          src="/satrio.webp"
          alt={a.photoAlt}
          width={900}
          height={1350}
          sizes="(min-width: 768px) 20rem, 90vw"
          className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_60%]"
        />
        <div>
          <h2 className="heading max-w-[20ch]">{a.title}</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 border-t border-line">
            {a.facts.map((f) => (
              <div key={f.label} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-moss">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={site.personal}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 py-2 font-semibold text-lime underline-offset-4 hover:underline"
          >
            {a.link} <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact({ t }: { t: Dictionary }) {
  const c = t.contact;
  const direct = [
    { label: "WhatsApp", value: site.whatsappDisplay, href: waLink(c.waGreeting) },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: "in/satriobisma", href: site.linkedin },
  ];
  return (
    <section id="kontak" className="on-lime bg-lime py-20 text-lime-deep md:py-28">
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="heading max-w-[15ch]">{c.title}</h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed">{c.body}</p>
          <h3 className="mt-10 font-semibold">{c.or}</h3>
          <ul className="mt-3 border-t border-lime-deep/25">
            {direct.map((d) => (
              <li key={d.label} className="border-b border-lime-deep/25">
                <a
                  href={d.href}
                  {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex flex-wrap justify-between gap-x-6 py-3.5 underline-offset-4 hover:underline"
                >
                  <span>{d.label}</span>
                  <span className="font-semibold">{d.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm t={c} />
      </div>
    </section>
  );
}
