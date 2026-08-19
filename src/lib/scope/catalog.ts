export const projectTypes = [
  {
    id: "site",
    label: "Small business website",
    blurb: "A marketing site with a clear offer and one call to action.",
  },
  {
    id: "app",
    label: "Web application",
    blurb: "Accounts, payments, or an admin path. A product, not a brochure.",
  },
  {
    id: "rescue",
    label: "Rescue / inherited codebase",
    blurb: "Something stalled, abandoned, or handed over without notes.",
  },
  {
    id: "cloud",
    label: "Cloud and infrastructure",
    blurb: "Hosting, Terraform, CI, the path from laptop to production.",
  },
  {
    id: "data",
    label: "Data pipeline / automation",
    blurb: "Move data, scrape, or take a repeating job off someone's plate.",
  },
] as const;

export type ProjectTypeId = (typeof projectTypes)[number]["id"];

export const deliverables: Record<ProjectTypeId, { id: string; label: string }[]> = {
  site: [
    { id: "ia", label: "Information architecture and page list" },
    { id: "design", label: "Custom design in the browser (no separate mockup round)" },
    { id: "pages-5", label: "Up to 5 unique page templates" },
    { id: "cms", label: "A simple way for you to edit copy after launch" },
    { id: "forms", label: "Contact path (email, not a newsletter popup)" },
    { id: "seo", label: "On-page SEO basics (titles, descriptions, sitemap)" },
    { id: "analytics", label: "Cookieless analytics hooked up" },
    { id: "deploy", label: "Deploy to production hosting you own" },
    { id: "redirects", label: "Redirects from the old site" },
    { id: "training", label: "One 45-minute walkthrough after launch" },
  ],
  app: [
    { id: "scope-slice", label: "Written slice: what is in v1 and what waits" },
    { id: "auth", label: "Sign-in (email magic link or OAuth)" },
    { id: "core", label: "Core user flow, end to end" },
    { id: "admin", label: "Admin view for you to see what users see" },
    { id: "billing", label: "Stripe billing for one plan" },
    { id: "email", label: "Transactional email for the core flow" },
    { id: "deploy", label: "Deploy, backups, and a staging URL" },
    { id: "docs", label: "A short README for the next person who touches it" },
  ],
  rescue: [
    { id: "read", label: "Read the codebase and write a one-page diagnosis" },
    { id: "run", label: "Get it running locally and in staging" },
    { id: "fix", label: "Fix the blocking bugs named in the diagnosis" },
    { id: "harden", label: "Basic hardening: secrets out of git, env documented" },
    { id: "handoff", label: "Handoff notes and a recommended next slice" },
  ],
  cloud: [
    { id: "iac", label: "Infrastructure as code (Terraform) for the app's stack" },
    { id: "ci", label: "CI that runs tests and deploys on merge" },
    { id: "env", label: "Staging and production environments" },
    { id: "logs", label: "Logging and a basic uptime check" },
    { id: "secrets", label: "Secrets management, not .env files in Slack" },
    { id: "runbook", label: "A one-page runbook for when something pages" },
  ],
  data: [
    { id: "sources", label: "Documented source systems and a field map" },
    { id: "pipeline", label: "A scheduled pipeline that actually runs unattended" },
    { id: "fail", label: "Failure email when a run breaks" },
    { id: "output", label: "Output in the place you already work (Sheet, DB, or CSV)" },
    { id: "backfill", label: "One historical backfill" },
  ],
};

export const paymentTerms = [
  {
    id: "5050",
    label: "50% to start, 50% on delivery",
    body: "Half the fee is due before work starts. The remainder is due when the agreed deliverables are in production.",
  },
  {
    id: "404020",
    label: "40% / 40% / 20%",
    body: "Forty percent to start, forty percent at the mid-project review, twenty percent on delivery.",
  },
  {
    id: "weekly",
    label: "Weekly while the work is in progress",
    body: "Invoiced weekly for time spent that week, due on receipt. Used when the scope is a rescue or otherwise cannot be fixed up front.",
  },
] as const;

export const exclusions = [
  {
    id: "revisions",
    label: "Revision limit",
    body: "Two rounds of revisions are included on the pages and flows named in this document. Additional rounds are a new slice of work.",
  },
  {
    id: "content",
    label: "You supply the content",
    body: "Final copy, photos, logos, and logins are your responsibility. If they are not in hand by the kickoff date we pick, the timeline moves by the same number of days.",
  },
  {
    id: "third-party",
    label: "Third-party costs",
    body: "Domains, hosting, stock photography, paid APIs, SMS, and app-store fees are yours. I will tell you before I incur any of them.",
  },
  {
    id: "support",
    label: "Post-launch support window",
    body: "Bug fixes for work delivered under this statement of work are included for 14 days after launch. After that, support is a separate engagement.",
  },
  {
    id: "rankings",
    label: "No ranking promise",
    body: "I will implement on-page SEO basics. I do not promise a search ranking, a traffic number, or a lead volume.",
  },
  {
    id: "legal-a11y",
    label: "No legal accessibility certification",
    body: "I build to a serious accessibility baseline (keyboard, contrast, semantics). I do not certify WCAG conformance for a lawsuit, and this statement of work is not an audit.",
  },
  {
    id: "native",
    label: "No native mobile apps",
    body: "Unless named above, this is a web project. iOS and Android store apps are out of scope.",
  },
  {
    id: "marketing",
    label: "No ongoing marketing",
    body: "Ads, social posting, email campaigns, and SEO retainers are not included.",
  },
  {
    id: "training",
    label: "Training cap",
    body: "Training is one walkthrough. Additional training or a recorded course is a separate item.",
  },
  {
    id: "migrations",
    label: "Data migration cap",
    body: "Unless a migration is listed as a deliverable, moving years of content or customer records from another system is out of scope.",
  },
] as const;

export const timelineOptions = [2, 3, 4, 6, 8, 12] as const;
