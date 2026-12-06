// SSOT for the homepage (Sriram.tsx).
// Consumed by SriramSource (code view) and SriramPreview (bio card).
// Values cross-referenced from homepages4.jsx SriramTsxBody and Handoff.html.
//
// Fields removed (now derived):
//   - reach          → CONTACT.email
//   - featured       → featuredProjects() from src/lib/projects.ts
//   - prevCompanies  → EXPERIENCE.filter(c => c.slug !== "highlevel")
//
// links.resume stays here — a CV download is not a contact channel.
export const SRIRAM = {
  author: "G. Sriram",
  since: 2021,
  role: "Sr. SDE",
  open: "senior IC opportunities",
  company: "HighLevel",
  companySince: "Dec '23",
  promotedAt: "Jun '25",
  location: "Bengaluru",
  stack: ["vue", "nuxt", "nest", "node", "claude"],
  skills: ["Vue", "Nuxt", "React", "Nest", "Node", "TypeScript", "Claude"],
  bio: "I build across HighLevel's Funnels & Websites platform. I architected Schema Markup, which reached 1.56M schemas, and led the New Order Forms redesign from concept through implementation across the editor, published checkout, and backend. The redesigned checkout processed $2.30M during its Labs rollout.",
  shipping: ["schema-markup", "order-form", "ask-ai"],
  links: {
    resume: "https://drive.google.com/file/d/12edOMqi3L_D1poXKup5NYzqL1_DgFxcM/view?usp=drive_link",
  },
} as const;
