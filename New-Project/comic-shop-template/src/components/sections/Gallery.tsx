import { site } from "@/config/site";
import { Panel, SmartImage } from "../Panel";
import { SectionTitle } from "../SectionTitle";
import { Reveal } from "../Reveal";

export function Gallery() {
  if (!site.gallery.enabled) return null;

  return (
    <Panel
      id="gallery"
      as="section"
      shape="b"
      mobileShape="flat"
      innerClassName="bg-ink"
    >
      <div className="relative">
        {/* strip */}
        <ul className="flex h-[46vw] max-h-[420px] min-h-[240px] gap-[3px] overflow-hidden bg-brand px-[3px]">
          {site.gallery.images.map((src, i) => (
            <li
              key={`shot-${i}-${src || "ph"}`}
              className="group relative flex-1 overflow-hidden transition-[flex] duration-500 ease-out hover:flex-[1.5]"
              style={{ transform: "skewX(-9deg) scale(1.06)" }}
            >
              <div
                className="h-full w-full"
                style={{ transform: "skewX(9deg) scale(1.16)" }}
              >
                <SmartImage
                  src={src}
                  alt={`${site.brand.fullName} gallery image ${i + 1}`}
                  variant="scene"
                  index={i}
                  imgClassName="transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <span className="pointer-events-none absolute inset-0 bg-ink/25 transition-opacity duration-300 group-hover:opacity-0" />
            </li>
          ))}
        </ul>

        {/* floating title */}
        <Reveal className="pointer-events-none absolute inset-x-0 top-3 flex justify-center md:top-5">
          <SectionTitle className="drop-shadow-[0_8px_0_rgb(var(--ink)/.35)]">
            {site.gallery.title}
          </SectionTitle>
        </Reveal>
      </div>
    </Panel>
  );
}
