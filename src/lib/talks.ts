import { TALKS } from "@/data/talks";
import type { TalkEntry, TalkLink } from "@/data/types";

export function isUpcoming(t: TalkEntry): boolean {
  return t.date >= new Date();
}

// The external event link for a talk (meetup page, conference site, …).
// Slides and recordings live in their own fields, so links[0] is the event.
export function getEventLink(t: TalkEntry): TalkLink | undefined {
  return t.links?.[0];
}

export function isMeetupLink(link: TalkLink): boolean {
  return link.label.toLowerCase().includes("meetup");
}

export function formatTalkDate(t: TalkEntry): string {
  return t.date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function findTalk(slug: string): TalkEntry | undefined {
  return TALKS.find((t) => t.slug === slug);
}

export function pathForTalk(t: TalkEntry): string {
  return `/talks/${t.slug}`;
}

export function getYouTubeEmbedUrl(url: string): string | null {
  const watchMatch = url.match(/youtube\.com\/watch\?v=([^&]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const liveMatch = url.match(/youtube\.com\/live\/([^?]+)/);
  if (liveMatch) {
    const tMatch = url.match(/[?&]t=(\d+)/);
    return `https://www.youtube.com/embed/${liveMatch[1]}${tMatch ? `?start=${tMatch[1]}` : ""}`;
  }
  return null;
}
