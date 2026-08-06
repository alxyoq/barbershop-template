import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Panel } from "@/components/Panel";
import { SectionTitle } from "@/components/SectionTitle";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/Icons";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `${site.careers.title} — ${site.brand.fullName}`,
  description: site.careers.intro,
};

export default function ApplyPage() {
  return (
    <>
      <Nav />
      <main className="bg-ink pt-24 md:pt-32">
        <div className="mx-auto flex max-w-page flex-col gap-[var(--gutter)] p-[var(--gutter)]">
          {/* header panel */}
          <Panel shape="bottom-down" innerClassName="grain bg-brand">
            <div className="halftone absolute inset-0 opacity-[0.14]" />
            <div className="relative px-5 py-14 text-center md:px-10 md:py-20">
              <Reveal className="flex justify-center">
                <SectionTitle>{site.careers.title}</SectionTitle>
              </Reveal>
              <Reveal delay={90}>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-paper/90 md:text-lg">
                  {site.careers.intro}
                </p>
              </Reveal>
            </div>
          </Panel>

          {/* openings */}
          <Panel shape="flat" innerClassName="bg-paper">
            <div className="halftone-brand absolute inset-0 opacity-25" />
            <div className="relative px-5 py-12 md:px-10 md:py-16">
              <ul className="mx-auto grid max-w-4xl gap-[var(--gutter)] md:grid-cols-2">
                {site.careers.openings.map((job, i) => (
                  <Reveal as="li" key={job.role} delay={i * 90}>
                    <article className="h-full border-[var(--stroke)] border-ink bg-paper p-6 shadow-ink transition-transform duration-300 hover:-translate-y-1 md:p-8">
                      <span className="ui-font inline-block bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-paper">
                        {job.type}
                      </span>
                      <h3 className="display mt-4 text-3xl uppercase leading-none text-ink md:text-4xl">
                        {job.role}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
                        {job.blurb}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={200} className="mt-12 flex flex-col items-center gap-5">
                <a href={site.careers.applyHref} className="btn-comic px-8 py-4 text-sm">
                  {site.careers.applyLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/"
                  className="ui-font link-underline text-xs font-semibold uppercase tracking-[0.24em] text-ink/60"
                >
                  Back to the shop
                </Link>
              </Reveal>
            </div>
          </Panel>
        </div>
      </main>
      <Footer />
    </>
  );
}
