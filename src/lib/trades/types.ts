export type Chamber = "H" | "S";
export type Party = "D" | "R" | "I" | "U";
export type Kind = "buy" | "sell" | "exchange" | "other";

export type CompactTrade = {
  i: string;
  d: string;
  f: string;
  m: string;
  c: Chamber;
  p: Party;
  st: string;
  t: string;
  a: string;
  k: Kind;
  lo: number;
  hi: number | null;
  u: string;
};

export type TradeFilters = {
  member: string;
  chamber: "" | Chamber;
  party: "" | Party;
  ticker: string;
  from: string;
  to: string;
  band: string;
};

export const emptyFilters = (): TradeFilters => ({
  member: "",
  chamber: "",
  party: "",
  ticker: "",
  from: "",
  to: "",
  band: "",
});

export const BANDS = [
  { id: "1-15", label: "$1,001 - $15,000", lo: 1001, hi: 15000 },
  { id: "15-50", label: "$15,001 – $50,000", lo: 15001, hi: 50000 },
  { id: "50-100", label: "$50,001 – $100,000", lo: 50001, hi: 100000 },
  { id: "100-250", label: "$100,001 – $250,000", lo: 100001, hi: 250000 },
  { id: "250-500", label: "$250,001 – $500,000", lo: 250001, hi: 500000 },
  { id: "500-1000", label: "$500,001 – $1,000,000", lo: 500001, hi: 1000000 },
  { id: "1000+", label: "$1,000,001+", lo: 1000001, hi: null },
] as const;

export function amountLabel(lo: number, hi: number | null) {
  if (!lo && hi == null) return "Range not reported";
  const low = `$${lo.toLocaleString()}`;
  if (hi == null) return `${low}+`;
  return `${low} - $${hi.toLocaleString()}`;
}

export function chamberLabel(chamber: Chamber) {
  return chamber === "H" ? "House" : "Senate";
}

export function partyLabel(party: Party) {
  if (party === "D") return "Democratic";
  if (party === "R") return "Republican";
  if (party === "I") return "Independent";
  return "Not listed";
}

export function kindLabel(kind: Kind) {
  if (kind === "buy") return "Purchase";
  if (kind === "sell") return "Sale";
  if (kind === "exchange") return "Exchange";
  return "Other";
}
