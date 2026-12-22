import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.name} — ${portfolio.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0c0d0e",
          color: "#e7e9ec",
          padding: "72px",
          fontFamily: "monospace",
          border: "1px solid rgba(52, 211, 153, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#34d399",
          }}
        >
          <span>{">_"}</span>
          <span style={{ color: "#9aa2aa" }}>
            {`visitor@${portfolio.prompt.host}:~ $ whoami`}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "74px", fontWeight: 700, letterSpacing: "-2px" }}>
            {portfolio.name}
          </div>
          <div style={{ fontSize: "30px", color: "#34d399" }}>
            {`${portfolio.role} · ${portfolio.roleSubtitle}`}
          </div>
          <div style={{ fontSize: "24px", color: "#9aa2aa", maxWidth: "900px" }}>
            CS Graduate · Cairo University (3.94 GPA · Ranked #1)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#6e7681",
          }}
        >
          <span>{portfolio.email}</span>
          <span>github.com/lojayn2004</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
