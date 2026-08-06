import Link from "next/link";
import { site } from "@/config/site";
import { Panel } from "../Panel";
import { SmartImage } from "../Panel";
import { SectionTitle } from "../SectionTitle";
import { Reveal } from "../Reveal";
import { ArrowUpRight } from "../Icons";

export function Team() {
  if (!site.team.enabled) return null;

  return (
    <Panel
      id="team"
      as="section"
      shape="a"
      mobileShape="top-down"
      className="h-full"
      innerClassName="grain bg-ink"
    >
      {/* backdrop */}
      <div className="halftone-brand absolute inset-0 opacity-[0.22]" />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, rgb(var(--brand-deep) / .55), transparent 62%)",
        }}
      />

      <div className="relative flex h-full flex-col px-5 py-12 md:px-10 md:py-16">
        <Reveal className="mb-9 flex justify-center md:mb-12">
          <SectionTitle>{site.team.title}</SectionTitle>
        </Reveal>

        <ul className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3">
          {site.team.members.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 70} className="group text-center">
              <div
                className="relative mx-auto aspect-[3/4] w-full max-w-[190px] border-[var(--stroke)] border-ink shadow-ink-sm transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]"
                style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.4}deg)` }}
              >
                <SmartImage
                  src={m.photo}
                  alt={m.name}
                  variant="portrait"
                  index={i}
                />
                <span className="pointer-events-none absolute inset-0 bg-brand/0 transition-colors duration-300 group-hover:bg-brand/20" />
              </div>
              <h3 className="display mt-3 text-xl uppercase leading-none text-paper md:text-2xl">
                {m.name}
              </h3>
              <p className="ui-font text-[11px] font-semibold uppercase tracking-[0.22em] text-pop">
                {m.role}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-11 flex justify-center" delay={140}>
          <Link
            href={site.team.joinHref}
            className="ui-font group inline-flex items-center gap-2 border-b-[3px] border-pop pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:text-pop"
          >
            {site.team.joinLabel}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </Panel>
  );
}
