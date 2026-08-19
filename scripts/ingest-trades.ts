import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

type CompactTrade = {
  i: string;
  d: string;
  f: string;
  m: string;
  c: "H" | "S";
  p: "D" | "R" | "I" | "U";
  st: string;
  t: string;
  a: string;
  k: "buy" | "sell" | "exchange" | "other";
  lo: number;
  hi: number | null;
  u: string;
};

const OUT_DIR = path.join(process.cwd(), "public/data");
const META_PATH = path.join(process.cwd(), "src/data/trades-meta.json");
const OUT_PATH = path.join(OUT_DIR, "trades.json");

const URLS = {
  kadoa:
    "https://raw.githubusercontent.com/kadoa-org/congress-trading-monitor/main/public/data/trades.json",
  house:
    "https://raw.githubusercontent.com/sourcesync/capitol-gains/master/data/parsed_disclosures/house.json",
  senate:
    "https://raw.githubusercontent.com/timothycarambat/senate-stock-watcher-data/master/aggregate/all_transactions.json",
  legislators:
    "https://unitedstates.github.io/congress-legislators/legislators-current.json",
};

function bandLabel(lo: number | null | undefined, hi: number | null | undefined) {
  if (lo == null && hi == null) return "Unknown";
  const low = lo ?? 0;
  if (hi == null) return `$${low.toLocaleString()}+`;
  return `$${low.toLocaleString()} - $${hi.toLocaleString()}`;
}

function parseAmountRange(label: string | null | undefined): {
  lo: number;
  hi: number | null;
  b: string;
} {
  if (!label) return { lo: 0, hi: null, b: "Unknown" };
  const nums = [...label.matchAll(/\$?([\d,]+)/g)].map((m) =>
    Number(m[1].replace(/,/g, "")),
  );
  if (nums.length >= 2) {
    return { lo: nums[0], hi: nums[1], b: bandLabel(nums[0], nums[1]) };
  }
  if (nums.length === 1) {
    return { lo: nums[0], hi: null, b: bandLabel(nums[0], null) };
  }
  return { lo: 0, hi: null, b: "Unknown" };
}

function kindFrom(raw: string | null | undefined): CompactTrade["k"] {
  const value = (raw || "").toLowerCase();
  if (value.includes("purchase") || value === "buy") return "buy";
  if (value.includes("sale") || value === "sell") return "sell";
  if (value.includes("exchange")) return "exchange";
  return "other";
}

function isoDate(raw: string | null | undefined) {
  if (!raw) return "";
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const m = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    return `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
  }
  return "";
}

function partyCode(raw: string | null | undefined): CompactTrade["p"] {
  const value = (raw || "").toLowerCase();
  if (value.startsWith("d") || value.includes("democrat")) return "D";
  if (value.startsWith("r") || value.includes("republican")) return "R";
  if (value.startsWith("i") || value.includes("independent")) return "I";
  return "U";
}

function cleanTicker(raw: string | null | undefined) {
  if (!raw) return "";
  const t = raw.replace(/[^A-Za-z0-9.-]/g, "").toUpperCase();
  if (!t || t === "NANE" || t === "NA") return "";
  return t;
}

function housePdf(docId: string, date: string) {
  const year = date.slice(0, 4) || "2024";
  return `https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/${year}/${docId}.pdf`;
}

type LegislatorIndex = Map<string, CompactTrade["p"]>;

function legislatorKey(last: string, first: string) {
  return `${last.trim().toLowerCase()}|${first.trim().toLowerCase().split(/\s+/)[0]}`;
}

async function fetchJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function loadLegislators(): Promise<LegislatorIndex> {
  const index: LegislatorIndex = new Map();
  try {
    const data = (await fetchJson(URLS.legislators)) as Array<{
      name?: { first?: string; last?: string };
      terms?: Array<{ party?: string }>;
    }>;
    for (const person of data) {
      const last = person.name?.last || "";
      const first = person.name?.first || "";
      const party = person.terms?.at(-1)?.party;
      if (last && first) {
        index.set(legislatorKey(last, first), partyCode(party));
      }
    }
  } catch (error) {
    console.warn("legislators lookup failed", error);
  }
  return index;
}

function lookupParty(
  index: LegislatorIndex,
  name: string,
  fallback?: string | null,
) {
  if (fallback) {
    const coded = partyCode(fallback);
    if (coded !== "U") return coded;
  }
  const parts = name.replace(/,/g, " ").trim().split(/\s+/);
  if (parts.length < 2) return "U";
  const last = parts.at(-1) || "";
  const first = parts[0] || "";
  return index.get(legislatorKey(last, first)) || "U";
}

function fingerprint(row: CompactTrade) {
  return [row.c, row.m, row.d, row.t, row.k, row.lo, row.hi].join("|");
}

async function main() {
  const existing = fs.existsSync(OUT_PATH);
  const legislators = await loadLegislators();
  const rows: CompactTrade[] = [];
  const sources: string[] = [];
  const warnings: string[] = [];

  try {
    const kadoa = (await fetchJson(URLS.kadoa)) as Array<Record<string, unknown>>;
    sources.push("kadoa-org/congress-trading-monitor (recent, both chambers)");
    for (const row of kadoa) {
      if (row.branch !== "congress") continue;
      const chamber = row.chamber === "house" ? "H" : row.chamber === "senate" ? "S" : null;
      if (!chamber) continue;
      const d = isoDate(String(row.transaction_date || ""));
      if (!d) continue;
      const amount = parseAmountRange(String(row.amount_range_label || ""));
      const name = String(row.filer_name || "");
      rows.push({
        i: String(row.id || `${chamber}-${name}-${d}-${row.ticker}`),
        d,
        f: isoDate(String(row.filing_date || "")),
        m: name,
        c: chamber,
        p: lookupParty(legislators, name, String(row.party || "")),
        st: String(row.state || ""),
        t: cleanTicker(String(row.ticker || "")),
        a: String(row.asset_name || "").slice(0, 80),
        k: kindFrom(String(row.transaction_type || "")),
        lo: Number(row.amount_range_low ?? amount.lo),
        hi:
          row.amount_range_high == null
            ? amount.hi
            : Number(row.amount_range_high),
        u: String(row.doc_url || ""),
      });
    }
  } catch (error) {
    warnings.push(`Kadoa feed failed: ${error}`);
  }

  try {
    const house = (await fetchJson(URLS.house)) as {
      disclosures: Array<Record<string, unknown>>;
    };
    sources.push("sourcesync/capitol-gains house PTRs (historical House)");
    for (const row of house.disclosures || []) {
      const d = isoDate(String(row.transaction_date || ""));
      if (!d) continue;
      const lo = Number(row.asset_value_low ?? 0);
      const hi =
        row.asset_value_high == null ? null : Number(row.asset_value_high);
      const name = `${row.first_name || ""} ${row.last_name || ""}`.trim();
      const docId = String(row.doc_id || "");
      rows.push({
        i: `h-${docId}-${d}-${row.ticker}-${name}`,
        d,
        f: isoDate(String(row.notification_date || "")),
        m: name,
        c: "H",
        p: lookupParty(legislators, name),
        st: "",
        t: cleanTicker(String(row.ticker || "")),
        a: String(row.asset_name || "").slice(0, 80),
        k: kindFrom(String(row.transaction || "")),
        lo,
        hi,
        u: docId ? housePdf(docId, d) : "",
      });
    }
  } catch (error) {
    warnings.push(`House historical feed failed: ${error}`);
  }

  try {
    const senate = (await fetchJson(URLS.senate)) as Array<Record<string, unknown>>;
    sources.push("senate-stock-watcher (historical Senate eFD PTRs)");
    for (const row of senate) {
      const d = isoDate(String(row.transaction_date || ""));
      if (!d) continue;
      const amount = parseAmountRange(String(row.amount || ""));
      const name = String(row.senator || "");
      rows.push({
        i: `s-${name}-${d}-${row.ticker}-${row.ptr_link}`,
        d,
        f: "",
        m: name,
        c: "S",
        p: lookupParty(legislators, name),
        st: "",
        t: cleanTicker(String(row.ticker || "")),
        a: String(row.asset_description || "").slice(0, 80),
        k: kindFrom(String(row.type || "")),
        lo: amount.lo,
        hi: amount.hi,
        u: String(row.ptr_link || ""),
      });
    }
  } catch (error) {
    warnings.push(`Senate historical feed failed: ${error}`);
  }

  const seen = new Set<string>();
  const unique: CompactTrade[] = [];
  for (const row of rows) {
    const key = fingerprint(row);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(row);
  }
  unique.sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  unique.forEach((row, index) => {
    row.i = String(index);
  });

  if (unique.length < 100) {
    if (existing) {
      console.error("Ingest produced too few rows. Keeping committed snapshot.");
      process.exit(0);
    }
    throw new Error("Ingest produced too few rows and no snapshot exists.");
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(META_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(unique));
  fs.writeFileSync(`${OUT_PATH}.gz`, zlib.gzipSync(JSON.stringify(unique), { level: 9 }));
  const meta = {
    generatedAt: new Date().toISOString(),
    rowCount: unique.length,
    sources,
    warnings,
    dateMin: unique.at(-1)?.d ?? null,
    dateMax: unique[0]?.d ?? null,
    note: "Disclosures report value ranges, not exact amounts. Reporting often lags the trade. This is a compilation of public STOCK Act filings, not an accusation of wrongdoing.",
  };
  fs.writeFileSync(META_PATH, JSON.stringify(meta, null, 2));
  console.log(`Wrote ${unique.length} trades to ${OUT_PATH}`);
  if (warnings.length) console.warn(warnings.join("\n"));
}

main().catch((error) => {
  console.error(error);
  if (fs.existsSync(OUT_PATH)) {
    console.error("Keeping existing snapshot.");
    process.exit(0);
  }
  process.exit(1);
});
