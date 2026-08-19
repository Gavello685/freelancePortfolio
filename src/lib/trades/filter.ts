import { BANDS, type CompactTrade, type TradeFilters } from "@/lib/trades/types";

export function parseFilters(search: string): TradeFilters {
  const params = new URLSearchParams(search);
  const chamber = params.get("chamber");
  const party = params.get("party");
  return {
    member: params.get("member") || "",
    chamber: chamber === "H" || chamber === "S" ? chamber : "",
    party:
      party === "D" || party === "R" || party === "I" || party === "U"
        ? party
        : "",
    ticker: (params.get("ticker") || "").toUpperCase(),
    from: params.get("from") || "",
    to: params.get("to") || "",
    band: params.get("band") || "",
  };
}

export function serializeFilters(filters: TradeFilters) {
  const params = new URLSearchParams();
  if (filters.member) params.set("member", filters.member);
  if (filters.chamber) params.set("chamber", filters.chamber);
  if (filters.party) params.set("party", filters.party);
  if (filters.ticker) params.set("ticker", filters.ticker);
  if (filters.from) params.set("from", filters.from);
  if (filters.to) params.set("to", filters.to);
  if (filters.band) params.set("band", filters.band);
  return params.toString();
}

export function filterTrades(rows: CompactTrade[], filters: TradeFilters) {
  const member = filters.member.trim().toLowerCase();
  const ticker = filters.ticker.trim().toUpperCase();
  const band = BANDS.find((item) => item.id === filters.band);
  return rows.filter((row) => {
    if (member && !row.m.toLowerCase().includes(member)) return false;
    if (filters.chamber && row.c !== filters.chamber) return false;
    if (filters.party && row.p !== filters.party) return false;
    if (ticker && row.t !== ticker) return false;
    if (filters.from && row.d < filters.from) return false;
    if (filters.to && row.d > filters.to) return false;
    if (band) {
      const rowHi = row.hi ?? row.lo;
      const bandHi = band.hi ?? Number.POSITIVE_INFINITY;
      if (rowHi < band.lo || row.lo > bandHi) return false;
    }
    return true;
  });
}

export function uniqueMembers(rows: CompactTrade[]) {
  return [...new Set(rows.map((row) => row.m))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function uniqueTickers(rows: CompactTrade[]) {
  return [...new Set(rows.map((row) => row.t).filter(Boolean))].sort();
}

export function tickerLeaderboard(rows: CompactTrade[], limit = 10) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    if (!row.t) continue;
    counts.set(row.t, (counts.get(row.t) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([ticker, count]) => ({ ticker, count }));
}

export function currentQuarterRows(rows: CompactTrade[]) {
  if (rows.length === 0) return [];
  const latest = rows[0].d;
  const year = Number(latest.slice(0, 4));
  const month = Number(latest.slice(5, 7));
  const qStartMonth = Math.floor((month - 1) / 3) * 3 + 1;
  const start = `${year}-${String(qStartMonth).padStart(2, "0")}-01`;
  const endMonth = qStartMonth + 3;
  const end =
    endMonth > 12
      ? `${year + 1}-01-01`
      : `${year}-${String(endMonth).padStart(2, "0")}-01`;
  return rows.filter((row) => row.d >= start && row.d < end);
}

export function monthlyTimeline(rows: CompactTrade[]) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const month = row.d.slice(0, 7);
    if (!month) continue;
    counts.set(month, (counts.get(month) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, 18)
    .reverse()
    .map(([month, count]) => ({ month, count }));
}
