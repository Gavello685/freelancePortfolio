import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

export function ogImage(title: string, kicker = "Hayden Kelly") {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F2F5F8",
          color: "#17324D",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#0E7C7B",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#4E6274" }}>
          Cleared federal engineer. Independent product builder.
        </div>
      </div>
    ),
    { ...size },
  );
}
