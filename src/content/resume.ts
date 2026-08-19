/**
 * Client-facing resume. This is not the federal contracting resume.
 *
 * Redaction rules (see ARCHITECTURE.md and the README launch checklist):
 * - No phone number.
 * - No city until TODO(hayden) is resolved.
 * - Employer names stay. Agency customers become role-level descriptions.
 * - Clearance: "Top Secret clearance" and nothing about programs or systems.
 * - No operational detail about access control, patching cadence, or who
 *   could reach what.
 * - Every bullet should end in a capability a non-technical buyer recognizes.
 *
 * TODO(hayden): sign off on how far these redactions go before the domain
 * is indexed. Your FSO and outside-employment policy should both see this page.
 */

export type ResumeRole = {
  org: string;
  title: string;
  dates: string;
  bullets: string[];
};

export const resume = {
  name: "Hayden Kelly",
  tagline:
    "Cleared federal engineer. Independent product builder. Same person, same standards.",
  /**
   * TODO(hayden): domain email. Assembled from site.email; do not add a phone.
   */
  clearance: "Top Secret clearance",
  summary:
    "I build complete web products solo, and I spend my days on federal cloud infrastructure that is not allowed to go down. If you need one person who can own a build end to end, and who is already trusted with systems that matter, that is the work.",
  independent: {
    org: "Independent",
    title: "The Spider's Web",
    dates: "Live product · TODO(hayden): launch date",
    bullets: [
      "Designed, built, launched, and still operate a browser-based TTRPG relationship and campaign mapper at thespidersweb.app.",
      "Ships a real free tier plus a $10/month Pro plan (Stripe). Pricing, marketing, and support are part of the job, not extras.",
      "TODO(hayden): users, paying subscribers, and anything quotable. Do not invent metrics on this page.",
    ],
  } satisfies ResumeRole,
  roles: [
    {
      org: "StraitSys",
      title: "Cloud Solutions Analyst",
      dates: "January 2026 – present",
      bullets: [
        "Build and run cloud infrastructure for federal customers, the kind of systems that have to stay up.",
        "Encode environments in Terraform so a working setup can be rebuilt, instead of living in one person's head.",
        "TODO(hayden): swap in two redacted bullets from the source resume. Keep employer name, drop agency names and access-control detail.",
      ],
    },
    {
      org: "PVM, Inc.",
      title: "Intermediate Software Engineer",
      dates: "March 2024 – June 2025",
      bullets: [
        "Built and kept enterprise data platforms running for public-sector customers, including a federal law enforcement customer and a national laboratory.",
        "Moved data between systems (ETL pipelines) so operators could work from one picture instead of five disconnected ones.",
        "Worked in Palantir Foundry, an enterprise data platform. Translated it from a toolkit into something the customer could actually run their job on.",
        "TODO(hayden): confirm dates and trim anything the FSO would not want indexed.",
      ],
    },
    {
      org: "TODO(hayden): earlier employers",
      title: "Federal contracting",
      dates: "TODO(hayden): dates that complete the four-year claim",
      bullets: [
        "Four years total on federal contracts. The roles above do not cover the whole span; remaining employers and dates belong here.",
        "Source resume also includes work for a county public safety agency. Place it under the employer that actually paid you, with the customer described at role level only.",
      ],
    },
  ] satisfies ResumeRole[],
  education: {
    title: "Bachelor's degree, in progress",
    detail:
      "TODO(hayden): school and program. Until confirmed, this line stays generic.",
  },
  skills: [
    "TypeScript / JavaScript",
    "React / Next.js",
    "Python",
    "AWS",
    "Terraform / IaC",
    "ETL and data pipelines",
    "SQL",
    "Linux",
  ],
};
