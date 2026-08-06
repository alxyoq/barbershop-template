import { site } from "@/config/site";
import { Panel } from "../Panel";
import { PlaceholderArt } from "../PlaceholderArt";
import { ArrowUpRight, Pin } from "../Icons";

export function MapPanel() {
  if (!site.map.enabled) return null;
  const { mapEmbedUrl, mapLinkUrl, addressLine } = site.contact;

  return (
    <Panel id="map" as="section" shape="flat" innerClassName="bg-paper">
      <div className="relative h-[52vw] max-h-[520px] min-h-[300px]">
        {mapEmbedUrl ? (
          <iframe
            title={`Map to ${site.brand.fullName}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full grayscale-[0.25]"
            style={{ border: 0 }}
          />
        ) : (
          <PlaceholderArt variant="map" />
        )}

        {/* address card */}
        <div className="absolute left-3 top-3 max-w-[min(320px,72%)] border-[var(--stroke)] border-ink bg-paper p-3 shadow-ink-sm md:left-5 md:top-5 md:p-4">
          <p className="ui-font flex items-start gap-2 text-[13px] font-semibold uppercase leading-snug tracking-[0.1em] text-ink md:text-sm">
            <Pin className="mt-[1px] h-4 w-4 shrink-0 text-brand" />
            {addressLine}
          </p>
          <a
            href={mapLinkUrl}
            target="_blank"
            rel="noreferrer"
            className="ui-font mt-2 inline-flex items-center gap-1.5 border-b-2 border-brand pb-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand transition-colors hover:border-ink hover:text-ink"
          >
            Open in maps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </Panel>
  );
}
