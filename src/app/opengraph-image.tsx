import { ImageResponse } from "next/og";

export const alt = "Locum GNC — Healthcare recruitment and staffing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#092641",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            color: "#ff6b66",
            fontWeight: 700,
          }}
        >
          UK HEALTHCARE RECRUITMENT
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            Connecting healthcare talent with opportunities that matter.
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#c7d7e3" }}>
            Locum GNC · Clinicians paid every Friday
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: 22,
            fontSize: 24,
            color: "#c7d7e3",
          }}
        >
          <span>locumgnc.co.uk</span>
          <span style={{ color: "#ffb6a9" }}>0203 697 6800</span>
        </div>
      </div>
    ),
    size,
  );
}
