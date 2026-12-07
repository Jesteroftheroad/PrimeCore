import { ImageResponse } from "next/og";

export const alt = "PrimeCore Facility Services — Facility care. Under control.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101923", color: "#f5f6f3", padding: 72, backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "72px 72px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 40, height: 40, border: "3px solid #f5f6f3", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 16, height: 16, background: "#8fe4d3" }} />
          </div>
          <div style={{ fontSize: 28, letterSpacing: 6, fontWeight: 600 }}>PRIMECORE</div>
          <div style={{ fontSize: 16, letterSpacing: 5, color: "#8998a5", marginLeft: 8 }}>FACILITY SERVICES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 0.95, letterSpacing: -5, fontWeight: 600 }}>Facility care.</div>
          <div style={{ fontSize: 112, lineHeight: 0.95, letterSpacing: -5, fontWeight: 600, color: "#8998a5", display: "flex" }}>
            Under control<span style={{ color: "#8fe4d3" }}>.</span>
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#8998a5" }}>Commercial cleaning, managed with precision · Metro Vancouver, BC</div>
      </div>
    ),
    size,
  );
}
