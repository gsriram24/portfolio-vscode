import type { TalkEntry } from "./types";

// /talks page data.
//
// Talks ordered most recent first.
//
// Sources:
//   - Meetup pages (titles, exact dates, venues)
//   - Talk submissions (titles, abstracts, key takeaways) — provided by user
//   - Slide decks for past talks (slidesUrl field — RevealJS or Google Slides)
//
// Status (upcoming vs past) derives from `date` at render time. Upcoming
// talks intentionally do NOT generate a detail page — listing card covers
// what's known. Past talks have detail pages (per /talks/[slug] route).

export const TALKS: TalkEntry[] = [
  {
    slug: "react-bangalore-109",
    color: "var(--color-keyword)",
    event: "React Bangalore #109",
    title: "Lie to the Network: The Untold Powers of event.respondWith",
    date: new Date("2026-10-31"),
    location: "Bengaluru, IN",
    description:
      "A practical look at what service workers can do with event.respondWith. The demos showed how to generate streaming exports in the browser without a server and simulate token-by-token AI responses for repeatable tests. The talk also covered the service worker lifecycle and how storage eviction affects real deployments.",
    slidesUrl: "https://service-worker-talk.web.app/",
    links: [
      { label: "Meetup ↗", href: "https://www.meetup.com/reactjs-bangalore/events/316851281/" },
    ],
  },

  {
    slug: "react-bangalore-107",
    color: "var(--color-type)",
    event: "React Bangalore #107",
    title: "Lessons from Building a Website Builder: Frontend Architecture Beyond Components",
    date: new Date("2026-08-22"),
    location: "Bengaluru, IN",
    description:
      "A system design walkthrough of a visual website builder, from how to model and store an editable page to how to turn that model into responsive HTML and CSS. The talk followed one page through the editor and published site to show how their rendering and caching needs differ.",
    slidesUrl: "https://builder-talk-react-bangalore.web.app/",
    links: [
      { label: "Meetup ↗", href: "https://www.meetup.com/reactjs-bangalore/events/315814840/" },
    ],
  },

  // ─── PAST ────────────────────────────────────────────────────────────
  {
    slug: "react-nexus-2026",
    color: "var(--color-func)",
    event: "React Nexus 2026",
    title:
      "Structured Data and Schema Markup for Frontend Developers: SSR, CSR, and the AI Search Era",
    date: new Date("2026-07-02"),
    location: "Bengaluru, IN",
    photo: "/images/talks/react-nexus-2026.jpg",
    description:
      "Structured data decides whether your React app shows up in search as a plain blue link or a rich result with stars, price, and stock — and whether it earns a place in Google's Knowledge Graph at all. Starting from two identical product pages that render completely differently in Google Search, we unpacked what schema markup actually is (JSON-LD, Schema.org, the handful of types that matter), and separated its verified wins from the AI-search hype: per Google's own docs, schema is not a ranking factor and not required for AI Overviews.\n\nThe second half tackled the question frontend developers actually get wrong — can crawlers even see your schema? We mapped what Googlebot, Bingbot, GPTBot, and PerplexityBot each render, then ranked the delivery options: server-rendered JSON-LD in the Next.js App Router as the safest default, and a Google-documented client-side fallback for CSR apps. We closed with four production pitfalls (misusing next/script, unescaped output, SSG freezing dynamic schema, and reading per-request state) and a concrete validation workflow to run before you ship.",
    slidesUrl: "https://schema-markup-nexus.web.app/",
    recordingUrl: "https://www.youtube.com/watch?v=rrcvdcc0-KY",
    links: [
      { label: "React Nexus ↗", href: "https://reactnexus.com/" },
    ],
  },

  {
    slug: "reactplay-april-2026",
    color: "var(--color-type)",
    event: "ReactPlay Bengaluru · April 2026",
    title: "Your Website Isn't SEO-Ready (Until You Add Schema Markup)",
    date: new Date("2026-04-18"),
    location: "Bengaluru, IN",
    photo: "/images/talks/reactplay-april-2026.jpg",
    description:
      "How frontend developers can make their sites SEO-ready by shipping structured data with JSON-LD. We walked through what Google actually sees on your page, why schema is the name tag that introduces your content to crawlers and AI search engines, the highest-ROI schema types (Organization, FAQPage, and the handful that cover 90% of real use cases), common bugs (SPAs, schema drift, duplicate schemas), a validation workflow, and five concrete next steps you can ship the same night.",
    slidesUrl: "https://schema-markup-talk.web.app/",
    links: [
      { label: "Meetup ↗", href: "https://www.meetup.com/reactplay-bengaluru/events/314034551/" },
    ],
  },

  {
    slug: "react-bangalore-84",
    color: "var(--color-string)",
    event: "React Bangalore #84",
    title: "Data Fetching in React — Why use React Query?",
    date: new Date("2024-12-14"),
    location: "Bengaluru, IN",
    photo: "/images/talks/react-bangalore-84.jpg",
    description:
      "A practical introduction to data fetching in React. We started with the obvious \"just use useEffect\" approach, then walked through the pile of complexity it actually buys: race conditions, loading and error states, empty states, manual caching. Then we introduced React Query, which collapses most of that into a single hook — and surveyed its key features: automatic caching, query invalidation, retries, background refetching, pagination + infinite scroll, optimistic updates, polling, prefetching, window-focus refetching, and dependent queries. Live demos compared a manual fetcher to the React Query equivalent, side by side.",
    slidesUrl: "https://react-query-talk.web.app/",
    recordingUrl: "https://www.youtube.com/live/KrkNC9kdJXk?t=4913",
    links: [
      { label: "Meetup ↗", href: "https://www.meetup.com/reactjs-bangalore/events/304826571/" },
    ],
  },

  {
    slug: "react-bangalore-78",
    color: "var(--color-keyword)",
    event: "React Bangalore #78",
    title: "All new React Compiler!",
    date: new Date("2024-06-01"),
    location: "Bengaluru, IN",
    photo: "/images/talks/react-bangalore-78.jpg",
    description:
      "A walkthrough of React's new compiler and how it changes the way components get rendered. We compared component output with and without the compiler across patterns from tiny renders to memoized lists — exploring opt-in vs opt-out reactivity, what the compiler optimises automatically, and what changes (or doesn't) for the code you already write.",
    slidesUrl: "https://docs.google.com/presentation/d/1B2Ac9VONZx1xSHOHkeBu6J4EBug5dQLnyCXMK5id5gc/edit?usp=sharing",
    links: [
      { label: "Meetup ↗", href: "https://www.meetup.com/reactjs-bangalore/events/300882807/" },
    ],
  },
];
