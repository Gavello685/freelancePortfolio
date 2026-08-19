/// <reference lib="webworker" />

addEventListener("message", async () => {
  try {
    const res = await fetch("/data/trades.json.gz");
    if (!res.ok || !res.body) throw new Error("gzip missing");
    const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
    const text = await new Response(stream).text();
    postMessage({ ok: true, rows: JSON.parse(text) });
  } catch {
    try {
      const res = await fetch("/data/trades.json");
      if (!res.ok) throw new Error("json missing");
      postMessage({ ok: true, rows: await res.json() });
    } catch {
      postMessage({ ok: false });
    }
  }
});
