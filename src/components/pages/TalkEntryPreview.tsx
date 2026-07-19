import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import type { TalkEntry } from "@/data/types";
import { formatTalkDate, getYouTubeEmbedUrl, getEventLink, isMeetupLink } from "@/lib/talks";
import { Breadcrumb } from "./Breadcrumb";

function getSlidesEmbedUrl(url: string): string {
  const gsMatch = url.match(/docs\.google\.com\/presentation\/d\/([^/]+)/);
  if (gsMatch) return `https://docs.google.com/presentation/d/${gsMatch[1]}/embed`;
  return url;
}

export function TalkEntryPreview({ talk: t }: { talk: TalkEntry }) {
  const date = formatTalkDate(t);
  const eventLink = getEventLink(t);
  const eventLabel = eventLink && isMeetupLink(eventLink) ? "meetup event" : "event";

  const slidesEmbedUrl = t.slidesUrl ? getSlidesEmbedUrl(t.slidesUrl) : null;
  const recordingEmbedUrl = t.recordingUrl ? getYouTubeEmbedUrl(t.recordingUrl) : null;

  return (
    <div className="overflow-auto h-full pb-12">
      <div className="max-w-360 flex flex-col gap-6 md:gap-8">
        {/* Back nav */}
        <Breadcrumb href="/talks" segments={["talks", `${t.slug}.tsx`]} />

        {/* Header */}
        <div className="flex flex-col gap-2.5">
          {/* Event + status badge */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-code text-meta text-type">{t.event}</span>
            <span className="font-code text-meta px-1.75 py-0.5 rounded-xs text-dim bg-muted">
              ✓ past
            </span>
          </div>

          {/* Title */}
          <h1 className="font-ui text-h1 font-bold text-fg-hi m-0 tracking-tight leading-[1.1]">
            {t.title}
          </h1>

          {/* Meta row */}
          <div className="flex gap-4 flex-wrap font-code text-code text-dim">
            <span>📅 {date}</span>
            <span>📍 {t.location}</span>
          </div>

          {/* Links row */}
          {(eventLink || t.slidesUrl || t.recordingUrl) && (
            <div className="flex gap-3 flex-wrap">
              {eventLink && (
                <a
                  href={eventLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-code text-code text-accent no-underline hover:opacity-80 transition-opacity duration-(--duration-fast)"
                >
                  <ExternalLink size={10} strokeWidth={2} aria-hidden /> {eventLabel}
                </a>
              )}
              {t.slidesUrl && (
                <a
                  href={t.slidesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-code text-code text-accent no-underline hover:opacity-80 transition-opacity duration-(--duration-fast)"
                >
                  <ExternalLink size={10} strokeWidth={2} aria-hidden /> slides
                </a>
              )}
              {t.recordingUrl && (
                <a
                  href={t.recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-code text-code text-accent no-underline hover:opacity-80 transition-opacity duration-(--duration-fast)"
                >
                  <Play size={10} strokeWidth={2} fill="currentColor" aria-hidden /> recording
                </a>
              )}
            </div>
          )}
        </div>

        {/* Photo */}
        {t.photo && (
          <div className="relative w-full aspect-video rounded-sm overflow-hidden border border-border">
            <Image
              src={t.photo}
              alt={`${t.event} — ${t.title}`}
              fill
              priority
              quality={90}
              sizes="(max-width: 768px) 100vw, 760px"
              className="object-cover"
            />
          </div>
        )}

        {/* Description */}
        {t.description && (
          <div className="flex flex-col gap-2">
            <div className="font-code text-meta text-accent uppercase tracking-[0.08em] mb-2.5">
              About this talk
            </div>
            <p className="font-ui text-body leading-[1.7] text-fg m-0">{t.description}</p>
          </div>
        )}

        {/* Slides embed */}
        {slidesEmbedUrl && (
          <div className="flex flex-col  gap-2">
            <div className="font-code text-meta text-accent uppercase tracking-[0.08em] mb-2.5">
              Slides
            </div>
            <iframe
              src={slidesEmbedUrl}
              title="Slides"
              loading="lazy"
              className="w-full aspect-video rounded-sm border border-border"
              allowFullScreen
            />
          </div>
        )}

        {/* Recording embed */}
        {recordingEmbedUrl && (
          <div className="flex flex-col  gap-2">
            <div className="font-code text-meta text-accent uppercase tracking-[0.08em] mb-2.5">
              Recording
            </div>
            <iframe
              src={recordingEmbedUrl}
              title="Recording"
              loading="lazy"
              className="w-full aspect-video rounded-sm border border-border"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
}
