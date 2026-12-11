import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const alt = "MIENDA — journeys through Ha Giang";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px",
        color: "#fff6df",
        background: "linear-gradient(130deg,#103b2e,#47735b)",
        position: "relative",
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <path
          d="M0 630V450L180 160 275 360 440 230 620 460 820 100 970 350 1120 220 1200 420V630Z"
          fill="#6f927b"
          opacity=".3"
        />
        <path
          d="M0 630V540L240 320 410 550 680 260 880 510 1080 340 1200 550V630Z"
          fill="#9fae83"
          opacity=".3"
        />
      </svg>
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 5,
          marginBottom: 70,
        }}
      >
        HÀ GIANG, VIETNAM
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 700,
          maxWidth: 950,
          lineHeight: 1.1,
        }}
      >
        MIENDA
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 31,
          color: "#edc59a",
          marginTop: 30,
        }}
      >
        Mountain roads. Local journeys. Lasting memories.
      </div>
      <div style={{ display: "flex", fontSize: 18, marginTop: 65 }}>
        Demo experience · Sample services · No online payment
      </div>
    </div>,
    size,
  );
}
