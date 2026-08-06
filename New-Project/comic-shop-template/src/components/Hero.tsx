import { site } from "@/config/site";
import { PlaceholderArt } from "./PlaceholderArt";
import { Pin, SocialIcon } from "./Icons";

export function Hero() {
  const { hero, contact, booking, brand } = site;

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92svh] flex-col items-center justify-center overflow-hidden bg-ink px-4 pb-16 pt-28 md:min-h-screen md:pt-32"
    >
      {/* ---- media ---- */}
      <div className="absolute inset-0 -z-10">
        {hero.video ? (
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={hero.image || undefined}
          >
            <source src={hero.video} type="video/mp4" />
          </video>
        ) : hero.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={hero.image}
            alt=""
            className="animate-drift h-full w-full object-cover"
          />
        ) : (
          <PlaceholderArt variant="burst" />
        )}
      </div>

      <div
        className="absolute inset-0 -z-10 bg-ink"
        style={{ opacity: hero.overlay }}
      />
      <div className="halftone-light absolute inset-0 -z-10 opacity-60" />

      {/* ---- content ---- */}
      <div className="flex w-full max-w-3xl flex-col items-center text-center">
        <p
          className="stroke-label animate-rise mb-6 text-[10px] text-paper/75 md:text-xs"
          style={{ animationDelay: "80ms" }}
        >
          {brand.tagline}
        </p>

        <a
          href={booking.url}
          className="btn-comic animate-pop px-10 py-5 text-xl md:px-16 md:py-7 md:text-3xl"
          style={{ animationDelay: "180ms" }}
        >
          <span className="display tracking-[0.06em]">{booking.label}</span>
        </a>

        <div
          className="animate-rise mt-10 flex flex-col items-center gap-2"
          style={{ animationDelay: "320ms" }}
        >
          <p className="ui-font flex items-center gap-2 text-base font-medium text-paper md:text-xl">
            <Pin className="h-4 w-4 shrink-0 text-pop md:h-5 md:w-5" />
            {contact.addressLine}
          </p>
          <a
            href={contact.phoneHref}
            className="ui-font link-underline text-lg font-semibold tracking-wide text-paper/85 md:text-2xl"
          >
            {contact.phone}
          </a>
        </div>

        <ul
          className="animate-rise mt-8 flex items-center gap-3 md:gap-4"
          style={{ animationDelay: "420ms" }}
        >
          {site.social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                aria-label={s.label}
                className="grid h-12 w-12 place-items-center border-[3px] border-paper/85 text-paper transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:bg-pop hover:text-ink md:h-14 md:w-14"
              >
                <SocialIcon platform={s.platform} className="h-6 w-6 md:h-7 md:w-7" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* ---- torn bottom edge onto the paper page ---- */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[var(--slant)] bg-paper"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
}
