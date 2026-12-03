import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

export function renderOg(line1: string, line2: string, eyebrow: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 85% 15%, #3a0c1c 0%, #0d0508 60%)",
          color: "#f5f5f5",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", width: 90, height: 3, background: "linear-gradient(90deg,#ff4d8d,#ff8a00)" }} />
        <div style={{ display: "flex", marginTop: 24, color: "#ff8fb8", fontSize: 24, letterSpacing: 8, fontFamily: "sans-serif", textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 84, lineHeight: 1.05 }}>{line1}</div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            lineHeight: 1.1,
            fontStyle: "italic",
            backgroundImage: "linear-gradient(100deg,#ffb3cf,#ff4d8d 45%,#ff8a00)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {line2}
        </div>
        <div style={{ display: "flex", marginTop: "auto", fontSize: 26, color: "#a3a3a3", fontFamily: "sans-serif" }}>
          {site.brandName} · {site.serviceCities.join(" · ")} · {site.domain}
        </div>
      </div>
    ),
    ogSize,
  );
}
