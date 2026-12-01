// Default social share card (used by any page without its own image).
import { ImageResponse } from "next/og";

export const alt = "Richard Haar — Full-Stack Engineer";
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
          justifyContent: "center",
          padding: "0 96px",
          backgroundColor: "rgb(16,21,34)",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, color: "#ffffff", letterSpacing: "-0.03em" }}>
          Richard Haar
        </div>
        <div style={{ marginTop: 16, fontSize: 40, fontWeight: 600, color: "rgb(148,163,184)" }}>
          Full-Stack Engineer.
        </div>
        <div style={{ marginTop: 48, width: 96, height: 4, background: "rgb(45,212,191)" }} />
      </div>
    ),
    size
  );
}
