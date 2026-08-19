/**
 * Site-wide copy and contact. Swap TODO(hayden) values here; do not scatter them.
 */

export const site = {
  name: "Hayden Kelly",
  shortName: "HK",
  /**
   * TODO(hayden): approve this headline, or pick one of the other two candidates
   * from the build spec. This one leads with clearance because the trust
   * decision happens before the technical one.
   */
  headline:
    "Cleared federal engineer. Independent product builder. Same person, same standards.",
  /**
   * TODO(hayden): public contact email.
   * Recommend a domain mailbox (hello@yourdomain.com) once the domain is live.
   * A Gmail or school address reads as a hobby. Both parts below assemble in
   * JS on mount; change them in this file only.
   */
  email: {
    local: "hello",
    domain: "haydenkelly.dev",
  },
  github: "https://github.com/Gavello685",
  githubRepo: "https://github.com/Gavello685/freelancePortfolio",
  /**
   * TODO(hayden): confirm whether to display this LinkedIn URL.
   * Public profile matches StraitSys / PVM / Huntsville.
   */
  linkedin: "https://www.linkedin.com/in/hayden-kelly-275467178",
  /**
   * TODO(hayden): production canonical URL once the domain is attached in Vercel.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://haydenkelly.dev",
  spidersWeb: "https://thespidersweb.app",
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/labs", label: "Labs" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
] as const;

export const credibility = [
  { label: "Four years", detail: "on federal contracts" },
  { label: "Top Secret", detail: "clearance" },
  { label: "Cloud infrastructure", detail: "federal, day job" },
  { label: "Degree", detail: "in progress" },
] as const;

export const services = {
  specialty: {
    title: "Complete products, built solo",
    body: "Idea, architecture, build, deploy, iterate. You talk to one person, and that person ships the thing you can click. No team, no handoff, no 'the other guy owns that part.'",
  },
  /**
   * TODO(hayden): replace with a number. Four years of professional engineering
   * plus a Top Secret clearance supports a materially higher floor than a
   * typical Fiverr rate. Pricing at the bottom of the market undercuts the
   * credibility the rest of the site is building.
   */
  startingPrice: "TODO(hayden)",
  secondary: [
    {
      title: "Cloud infrastructure and deployment",
      body: "AWS, Terraform, infrastructure as code. This is paid professional work, not a side skill. If your app has nowhere solid to live, that is the job.",
    },
    {
      title: "Data pipelines, ETL, scraping, and automation",
      body: "Move data from the place it sits to the place you can use it. Keep it running. Same work I do on federal systems, applied to a shop that cannot hire a data team.",
    },
    {
      title: "Small business sites that actually convert",
      body: "A site with one job: a stranger decides to email you. Speed, mobile, clear offer, one call to action. I will tell you if you do not need a custom app.",
    },
    {
      title: "AI and LLM integration into existing apps",
      body: "Add a model where it earns its keep: search, drafting, classification, extraction. No chatbot bolted on for the pitch deck.",
    },
    {
      title: "Debugging and rescue work",
      body: "Stalled builds, inherited codebases, the contractor who disappeared. I read the code, say what is actually wrong, and fix it or tell you to throw it out.",
    },
  ],
};

export const howIWork = [
  {
    title: "How I scope",
    body: "We start with what has to be true when we are done, not a list of screens. I write a short statement of work (the Scope Builder on this site is the same motion) so exclusions are explicit: revision limits, who supplies content, what third-party costs you own, and what 'done' means.",
  },
  {
    title: "How I communicate",
    body: "Email, with a written decision log. You get progress you can click, not status theater. If something is blocked on you, I say so in one sentence.",
  },
  {
    title: "Typical timeline",
    body: "A focused site or a well-bounded app slice is weeks, not quarters. A complete product with payments, accounts, and an admin path takes longer; I will say which one you are buying before we start. I do not quote a date I cannot defend.",
  },
  {
    title: "After launch",
    body: "Handoff includes how to update it, where it is hosted, and what will break if you ignore it. Post-launch support is a defined window, not an open tab in my head. If you want a retainer after that, we write it down.",
  },
];

export const about = {
  home: "I spend my days on federal cloud infrastructure. On my own time I find a niche, ship the product, and run it. If you need something built end to end, that is the same motion.",
  lead: "I am a software engineer with four years on federal contracts, a Top Secret clearance, and a product I shipped and still operate myself. Clients hire me when they need one person who can be trusted with the keys and who will actually finish the work.",
  background: [
    "The day job is cloud infrastructure, Terraform, and data pipelines in environments where downtime is not a blog post. That is the standard I already work to. Independent work does not get a lower one.",
    "The Spider's Web is the proof on the product side: a live TTRPG mapping tool with a free tier and a paid Pro plan, built and marketed without a team. The labs on this site (a site health check, a statement-of-work builder, a congressional trade explorer) are the same idea. You can click them.",
    "I am working through a bachelor's degree while I do this. TODO(hayden): school and program, once you want them public.",
  ],
  /**
   * TODO(hayden): current city, and whether to display it at all.
   * Source resume says Huntsville, AL. Other context suggested northern Virginia.
   * Do not guess. Location is omitted until you confirm.
   */
  location: null as string | null,
  /**
   * TODO(hayden): headshot. Until then the site uses a typographic HK monogram,
   * not a stock photo and not a generated face.
   */
  headshot: null as string | null,
};

export const mailtoSubjects = {
  header: "Project inquiry",
  footer: "Project inquiry",
  hero: "Project inquiry from the site",
  services: "Services inquiry",
  about: "About page inquiry",
  resume: "Resume inquiry",
  health: "Site health report",
  scope: "Statement of work",
  trades: "Project inquiry (Trade Tracker)",
  work: "Project inquiry from a case study",
} as const;
