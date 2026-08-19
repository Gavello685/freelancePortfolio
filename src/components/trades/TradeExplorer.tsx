"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  currentQuarterRows,
  filterTrades,
  monthlyTimeline,
  parseFilters,
  serializeFilters,
  tickerLeaderboard,
  uniqueMembers,
} from "@/lib/trades/filter";
import {
  amountLabel,
  BANDS,
  chamberLabel,
  emptyFilters,
  kindLabel,
  partyLabel,
  type CompactTrade,
  type TradeFilters,
} from "@/lib/trades/types";

export function TradeExplorer() {
  const [rows, setRows] = useState<CompactTrade[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TradeFilters>(emptyFilters);
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFilters(parseFilters(window.location.search));
    const worker = new Worker(
      new URL("../../lib/trades/parse.worker.ts", import.meta.url),
      { type: "module" },
    );
    worker.onmessage = (event: MessageEvent<{ ok: boolean; rows?: CompactTrade[] }>) => {
      if (event.data.ok && event.data.rows) setRows(event.data.rows);
      else {
        setLoadError(
          "The disclosure file did not load. Refresh, or check that public/data/trades.json is present.",
        );
      }
      worker.terminate();
    };
    worker.onerror = () => {
      setLoadError(
        "The disclosure file did not load. Refresh, or check that public/data/trades.json is present.",
      );
      worker.terminate();
    };
    worker.postMessage("start");
    return () => worker.terminate();
  }, []);

  function apply(next: TradeFilters) {
    setFilters(next);
    const qs = serializeFilters(next);
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState({}, "", url);
  }

  const filtered = useMemo(
    () => (rows ? filterTrades(rows, filters) : []),
    [rows, filters],
  );
  const members = useMemo(() => (rows ? uniqueMembers(rows) : []), [rows]);
  const quarter = useMemo(
    () => (rows ? currentQuarterRows(rows) : []),
    [rows],
  );
  const leaders = useMemo(() => tickerLeaderboard(quarter), [quarter]);
  const timeline = useMemo(() => monthlyTimeline(filtered), [filtered]);
  const maxMonth = Math.max(1, ...timeline.map((item) => item.count));

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 76,
    overscan: 14,
  });

  if (loadError) {
    return (
      <p className="text-ochre" role="alert">
        {loadError}
      </p>
    );
  }

  if (!rows) {
    return (
      <p className="text-muted" aria-live="polite">
        Loading disclosures…
      </p>
    );
  }

  return (
    <div className="space-y-10">
      <form
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="text-sm">
          Member
          <input
            list="member-list"
            value={filters.member}
            onChange={(event) =>
              apply({ ...filters, member: event.target.value })
            }
            className="input mt-1"
            placeholder="Name"
          />
          <datalist id="member-list">
            {members.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </label>
        <label className="text-sm">
          Chamber
          <select
            value={filters.chamber}
            onChange={(event) =>
              apply({
                ...filters,
                chamber: event.target.value as TradeFilters["chamber"],
              })
            }
            className="input mt-1"
          >
            <option value="">Any</option>
            <option value="H">House</option>
            <option value="S">Senate</option>
          </select>
        </label>
        <label className="text-sm">
          Party
          <select
            value={filters.party}
            onChange={(event) =>
              apply({
                ...filters,
                party: event.target.value as TradeFilters["party"],
              })
            }
            className="input mt-1"
          >
            <option value="">Any</option>
            <option value="D">Democratic</option>
            <option value="R">Republican</option>
            <option value="I">Independent</option>
            <option value="U">Not listed</option>
          </select>
        </label>
        <label className="text-sm">
          Ticker
          <input
            value={filters.ticker}
            onChange={(event) =>
              apply({ ...filters, ticker: event.target.value.toUpperCase() })
            }
            className="input mt-1"
            placeholder="NVDA"
          />
        </label>
        <label className="text-sm">
          From
          <input
            type="date"
            value={filters.from}
            onChange={(event) => apply({ ...filters, from: event.target.value })}
            className="input mt-1"
          />
        </label>
        <label className="text-sm">
          To
          <input
            type="date"
            value={filters.to}
            onChange={(event) => apply({ ...filters, to: event.target.value })}
            className="input mt-1"
          />
        </label>
        <label className="text-sm sm:col-span-2 lg:col-span-3">
          Size band
          <select
            value={filters.band}
            onChange={(event) => apply({ ...filters, band: event.target.value })}
            className="input mt-1"
          >
            <option value="">Any disclosed range</option>
            {BANDS.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2 lg:col-span-3">
          <button
            type="button"
            onClick={() => apply(emptyFilters())}
            className="text-sm text-signal"
          >
            Clear filters
          </button>
          <p className="mt-2 font-mono text-sm text-muted">
            {filtered.length.toLocaleString()} of {rows.length.toLocaleString()}{" "}
            disclosures
          </p>
        </div>
      </form>

      <section>
        <h2 className="font-display text-lg font-semibold">
          Most traded tickers this quarter
        </h2>
        <p className="mt-1 text-sm text-muted">
          Count of disclosed transactions in the latest quarter present in the
          snapshot, not dollar volume. Ranges are not exact amounts.
        </p>
        {leaders.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No tickers in that window.</p>
        ) : (
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {leaders.map((item, index) => (
              <li key={item.ticker}>
                <button
                  type="button"
                  onClick={() => apply({ ...emptyFilters(), ticker: item.ticker })}
                  className="flex w-full items-baseline justify-between rounded-[10px] border border-ink/10 bg-surface px-3 py-2 text-left"
                >
                  <span>
                    <span className="font-mono text-xs text-muted">
                      {index + 1}.
                    </span>{" "}
                    <span className="font-mono font-medium">{item.ticker}</span>
                  </span>
                  <span className="font-mono text-sm text-muted">
                    {item.count}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold">Timeline</h2>
        <p className="mt-1 text-sm text-muted">
          Disclosed transactions per month in the current filter. Eighteen months
          shown.
        </p>
        <ul className="mt-4 space-y-1">
          {timeline.map((item) => (
            <li key={item.month} className="flex items-center gap-3">
              <span className="w-20 shrink-0 font-mono text-xs text-muted">
                {item.month}
              </span>
              <span
                className="h-3 rounded-sm bg-signal/70"
                style={{ width: `${Math.max(4, (item.count / maxMonth) * 100)}%` }}
                title={`${item.count} disclosures`}
              />
              <span className="font-mono text-xs text-muted">{item.count}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold">Disclosures</h2>
        <div
          ref={parentRef}
          className="mt-4 h-[70vh] overflow-auto rounded-[10px] border border-ink/10 bg-surface"
          role="list"
          aria-label="Disclosure list"
        >
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {virtualizer.getVirtualItems().map((item) => {
              const row = filtered[item.index];
              return (
                <article
                  key={row.i}
                  role="listitem"
                  className="absolute left-0 right-0 border-b border-ink/10 px-4 py-3"
                  style={{
                    height: `${item.size}px`,
                    transform: `translateY(${item.start}px)`,
                  }}
                >
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-sm text-ochre">{row.d}</span>
                    <span className="font-medium">{row.m}</span>
                    <span className="font-mono text-xs text-muted">
                      {chamberLabel(row.c)}
                      {row.st ? ` ${row.st}` : ""} · {partyLabel(row.p)}
                    </span>
                  </p>
                  <p className="mt-1 text-sm">
                    <span className="font-mono font-medium">
                      {row.t || "No ticker"}
                    </span>
                    <span className="text-muted"> · {kindLabel(row.k)} · </span>
                    {amountLabel(row.lo, row.hi)}
                    {row.a ? (
                      <span className="text-muted"> · {row.a}</span>
                    ) : null}
                  </p>
                  {row.u ? (
                    <a
                      href={row.u}
                      className="font-mono text-xs text-signal"
                    >
                      Source filing
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-muted">
                      Source filing not linked in this snapshot
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
