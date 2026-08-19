import type {
  CategoryScore,
  Finding,
  FindingBucket,
  HealthReport,
} from "@/lib/health/types";

type Audit = {
  id?: string;
  score?: number | null;
  displayValue?: string;
  numericValue?: number;
  scoreDisplayMode?: string;
};

type LighthouseResult = {
  finalUrl?: string;
  audits?: Record<string, Audit>;
  categories?: Record<string, { score?: number | null }>;
};

function asPercent(score: number | null | undefined) {
  if (score == null) return null;
  return Math.round(score * 100);
}

function lcpBucket(ms: number | undefined): FindingBucket {
  if (ms == null) return "soon";
  if (ms > 4000) return "now";
  if (ms > 2500) return "soon";
  return "fine";
}

function clsBucket(value: number | undefined): FindingBucket {
  if (value == null) return "soon";
  if (value > 0.25) return "now";
  if (value > 0.1) return "soon";
  return "fine";
}

function tbtBucket(ms: number | undefined): FindingBucket {
  if (ms == null) return "soon";
  if (ms > 600) return "now";
  if (ms > 200) return "soon";
  return "fine";
}

function formatSeconds(ms: number | undefined) {
  if (ms == null) return null;
  return `${(ms / 1000).toFixed(1)} seconds`;
}

function audit(
  lighthouse: LighthouseResult,
  id: string,
): Audit | undefined {
  return lighthouse.audits?.[id];
}

function failed(a: Audit | undefined) {
  if (!a) return false;
  if (a.scoreDisplayMode === "informative" || a.scoreDisplayMode === "manual") {
    return false;
  }
  return a.score != null && a.score < 0.9;
}

export function translateLighthouse(
  lighthouse: LighthouseResult,
  requestedUrl: string,
  domain: string,
): HealthReport {
  const performance = lighthouse.categories?.performance?.score ?? null;
  const accessibility = lighthouse.categories?.accessibility?.score ?? null;
  const seo = lighthouse.categories?.seo?.score ?? null;
  const lcp = audit(lighthouse, "largest-contentful-paint");
  const cls = audit(lighthouse, "cumulative-layout-shift");
  const tbt = audit(lighthouse, "total-blocking-time");
  const fcp = audit(lighthouse, "first-contentful-paint");
  const ttfb = audit(lighthouse, "server-response-time");
  const viewport = audit(lighthouse, "viewport");
  const tap = audit(lighthouse, "tap-targets");
  const title = audit(lighthouse, "document-title");
  const meta = audit(lighthouse, "meta-description");
  const crawlable = audit(lighthouse, "is-crawlable");
  const https = audit(lighthouse, "is-on-https");
  const contrast = audit(lighthouse, "color-contrast");
  const imageAlt = audit(lighthouse, "image-alt");
  const buttons = audit(lighthouse, "button-name");
  const links = audit(lighthouse, "link-name");
  const lang = audit(lighthouse, "html-has-lang");
  const labels = audit(lighthouse, "label");

  const findings: Finding[] = [];

  const lcpSec = formatSeconds(lcp?.numericValue);
  findings.push({
    id: "lcp",
    bucket: lcpBucket(lcp?.numericValue),
    category: "speed",
    title: lcpSec
      ? `The main content takes ${lcpSec} to show up on a phone.`
      : "I could not measure how long the main content takes to appear.",
    detail:
      lcpBucket(lcp?.numericValue) === "now"
        ? "Most people leave after about 3 seconds on mobile. If the page is still blank, they bounce, and they do not come back to give it a second chance."
        : lcpBucket(lcp?.numericValue) === "soon"
          ? "It is not a disaster, but it is slower than what people now expect. Tightening images, fonts, and the first screen usually gets this under 2.5 seconds."
          : "The first real content shows up fast enough that a shopper on a phone is unlikely to bounce for speed alone.",
  });

  findings.push({
    id: "tbt",
    bucket: tbtBucket(tbt?.numericValue),
    category: "speed",
    title: tbt?.displayValue
      ? `The page stays busy for ${tbt.displayValue} after it looks like it loaded.`
      : "Script work after load could not be measured.",
    detail:
      tbtBucket(tbt?.numericValue) === "now"
        ? "Buttons feel dead. People tap Add to cart or Call and nothing happens, so they assume the site is broken."
        : tbtBucket(tbt?.numericValue) === "soon"
          ? "The page looks ready before it actually is. Cutting unused JavaScript is usually the fix."
          : "The page responds when someone taps. That is what you want.",
  });

  findings.push({
    id: "cls",
    bucket: clsBucket(cls?.numericValue),
    category: "mobile",
    title:
      clsBucket(cls?.numericValue) === "fine"
        ? "The layout stays put while it loads."
        : "The layout jumps while it loads.",
    detail:
      clsBucket(cls?.numericValue) === "now"
        ? "Text and buttons move after they appear. On a phone, that means people tap the wrong thing, including the wrong product or the wrong number."
        : clsBucket(cls?.numericValue) === "soon"
          ? "A little jump is common when images have no reserved space. Giving images width and height usually settles it."
          : "Content does not jump around. People can tap what they meant to tap.",
  });

  if (fcp?.numericValue && fcp.numericValue > 3000) {
    findings.push({
      id: "fcp",
      bucket: fcp.numericValue > 4000 ? "now" : "soon",
      category: "speed",
      title: `The first pixel of content takes ${formatSeconds(fcp.numericValue)}.`,
      detail:
        "Until something shows up, visitors are staring at a white screen. That is when they hit Back.",
    });
  }

  if (ttfb?.numericValue && ttfb.numericValue > 800) {
    findings.push({
      id: "ttfb",
      bucket: ttfb.numericValue > 1800 ? "now" : "soon",
      category: "speed",
      title: `The server took ${formatSeconds(ttfb.numericValue)} to start answering.`,
      detail:
        "That delay is before the browser can even start drawing. Hosting, caching, or a slow plugin is usually the cause.",
    });
  }

  findings.push({
    id: "viewport",
    bucket: failed(viewport) ? "now" : "fine",
    category: "mobile",
    title: failed(viewport)
      ? "The site is not set up for phones."
      : "The site is set up to fit a phone screen.",
    detail: failed(viewport)
      ? "Without a mobile viewport, people pinch and zoom to read. Most of them will not bother. They will call a competitor instead."
      : "The layout can scale to a phone. That is the baseline, not a nice-to-have.",
  });

  if (failed(tap)) {
    findings.push({
      id: "tap-targets",
      bucket: "soon",
      category: "mobile",
      title: "Some buttons and links are too small or too close together to tap.",
      detail:
        "On a phone, fat-finger mistakes feel like the site is fighting the customer. Spacing the main actions (call, email, buy) is the fix.",
    });
  }

  findings.push({
    id: "title",
    bucket: failed(title) ? "now" : "fine",
    category: "seo",
    title: failed(title)
      ? "The homepage has no real title for Google."
      : "The page has a title Google can show in search.",
    detail: failed(title)
      ? "Search results will look like a raw URL or a generic default. People skip those. A title is a one-line job: who you are, and what you do."
      : "A title is present. Make sure it names the business and the service, not just 'Home'.",
  });

  findings.push({
    id: "meta",
    bucket: failed(meta) ? "soon" : "fine",
    category: "seo",
    title: failed(meta)
      ? "Google has no description to show under your name in search."
      : "The page has a meta description.",
    detail: failed(meta)
      ? "You are letting Google invent the snippet. Write one sentence that says what you do and who it is for."
      : "Good. Keep it specific. 'Family-owned HVAC in Huntsville, same-day service' beats 'Welcome to our website.'",
  });

  if (failed(crawlable)) {
    findings.push({
      id: "crawlable",
      bucket: "now",
      category: "seo",
      title: "Search engines are told not to index this page.",
      detail:
        "If you want customers from Google, this setting is the whole game. A noindex tag or a blocking robots file will hide you on purpose.",
    });
  }

  if (failed(https)) {
    findings.push({
      id: "https",
      bucket: "now",
      category: "seo",
      title: "The site is not served over HTTPS.",
      detail:
        "Browsers warn people. Payment tools refuse to run. This is a trust problem before it is a technical one.",
    });
  }

  findings.push({
    id: "contrast",
    bucket: failed(contrast) ? "now" : "fine",
    category: "accessibility",
    title: failed(contrast)
      ? "Some text is too faint to read comfortably."
      : "Body text contrast looks solid.",
    detail: failed(contrast)
      ? "Low contrast is not a style choice. Older customers, bright sunlight, and cheap phones will all fail to read the offer. If they cannot read it, they cannot buy it."
      : "Text should stay readable outdoors and on a mid-range Android. This check passed.",
  });

  if (failed(imageAlt)) {
    findings.push({
      id: "image-alt",
      bucket: "soon",
      category: "accessibility",
      title: "Some images have no text alternative.",
      detail:
        "Screen readers skip them, and Google cannot tell a photo of the storefront from a decorative blob. Short, literal alt text is enough.",
    });
  }

  if (failed(buttons) || failed(links) || failed(labels)) {
    findings.push({
      id: "names",
      bucket: "now",
      category: "accessibility",
      title: "Some buttons or links have no accessible name.",
      detail:
        "A button that is only an icon is invisible to keyboard and screen-reader users. If those users are customers (they are), they cannot complete the action.",
    });
  }

  if (failed(lang)) {
    findings.push({
      id: "lang",
      bucket: "soon",
      category: "accessibility",
      title: "The page does not declare its language.",
      detail:
        "Screen readers guess the accent. One attribute on the html tag fixes it.",
    });
  }

  const viewportFailed = failed(viewport);
  const tapFailed = failed(tap);
  const clsNow = clsBucket(cls?.numericValue) === "now";
  const clsSoon = clsBucket(cls?.numericValue) === "soon";
  let mobileScore = 100;
  if (viewportFailed) mobileScore = 35;
  else {
    if (tapFailed) mobileScore -= 20;
    if (clsNow) mobileScore -= 25;
    else if (clsSoon) mobileScore -= 10;
  }
  mobileScore = Math.max(0, Math.min(100, mobileScore));

  const scores: CategoryScore[] = [
    { id: "speed", label: "Speed", score: asPercent(performance) },
    { id: "mobile", label: "Mobile", score: mobileScore },
    { id: "seo", label: "SEO basics", score: asPercent(seo) },
    {
      id: "accessibility",
      label: "Accessibility",
      score: asPercent(accessibility),
    },
  ];

  const overalls = [performance, seo, accessibility].filter(
    (value): value is number => value != null,
  );
  const overall =
    overalls.length > 0
      ? Math.round(
          (overalls.reduce((sum, value) => sum + value, 0) / overalls.length) *
            100,
        )
      : null;

  const nowCount = findings.filter((item) => item.bucket === "now").length;
  let headline: string;
  if (nowCount >= 3) {
    headline = `${domain} is leaving money on the table. Several issues will cost you visitors on a phone.`;
  } else if (nowCount === 1 || nowCount === 2) {
    headline = `${domain} has a small number of problems worth fixing before they cost you calls.`;
  } else if ((performance ?? 1) < 0.9) {
    headline = `${domain} is in decent shape. A few improvements would still make it feel faster.`;
  } else {
    headline = `${domain} looks solid on a phone. The basics (speed, SEO, accessibility) are in good shape.`;
  }

  const order: FindingBucket[] = ["now", "soon", "fine"];
  findings.sort(
    (a, b) => order.indexOf(a.bucket) - order.indexOf(b.bucket),
  );

  return {
    url: lighthouse.finalUrl || requestedUrl,
    domain,
    fetchedAt: new Date().toISOString(),
    scores,
    headline,
    findings,
    overall,
  };
}
