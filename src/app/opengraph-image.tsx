import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brandName} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Generates a crisp 1200x630 Open Graph / Twitter card image using siteConfig.
 * You can replace this with a static public/og-image.png if preferred.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#060709",
          color: "#F4F4F0",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22), transparent 48%)",
          borderTop: "4px solid #10B981",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: "rgba(16, 185, 129, 0.14)",
                border: "1px solid rgba(16, 185, 129, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#34D399",
                fontSize: 22,
              }}
            >
              &gt;_
            </div>
            <span>{siteConfig.brandName}</span>
          </div>

          <div
            style={{
              fontSize: 18,
              color: "#34D399",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              padding: "8px 18px",
              borderRadius: 8,
            }}
          >
            Neemrana · Delhi NCR · Jaipur · Remote
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: 26, color: "#94A3B8" }}>
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#94A3B8",
          }}
        >
          <span>{siteConfig.hero.trustStrip}</span>
          <span style={{ color: "#34D399", fontWeight: 700 }}>
            Get a Free Quote →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
