import { ImageResponse } from "next/og";

export const alt = "Pragati Srivastava: applied AI on Python backends";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared-link card (LinkedIn, WhatsApp, X). Colours follow the Hackathon Badge palette in badge.css.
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
          background: "#0b1f3a",
          color: "#f2f4f7",
          padding: "72px 80px",
          borderLeft: "28px solid #ff6a13",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 4, color: "#1ba39c", textTransform: "uppercase" }}>
          Hackathon Badge · Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, lineHeight: 1 }}>Pragati Srivastava</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 28, color: "#cfe3f5", lineHeight: 1.25 }}>
            Applied AI on Python backends: Gemini and Pinecone pipelines, computer vision for drone footage.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#ff8240" }}>Global Nominee, NASA Space Apps 2025</div>
      </div>
    ),
    size,
  );
}
