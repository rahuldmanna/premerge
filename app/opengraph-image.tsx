/**
 * Dynamic Open Graph image for PreMerge.
 *
 * Uses Next.js `ImageResponse` (flexbox-only layout per Satori constraints).
 */

import { ImageResponse } from "next/og";

export const alt = "PreMerge — Automated AI Pull Request Reviews";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#0c0e16",
          color: "#f4f5f9",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #4F46E5, #7C83FF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            PM
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            PreMerge
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "880px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(129, 140, 248, 0.35)",
              backgroundColor: "rgba(99, 102, 241, 0.14)",
              color: "#a5b4fc",
              fontSize: "18px",
              letterSpacing: "0.06em",
            }}
          >
            AI-POWERED GITHUB PR REVIEWER
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Catch issues before you merge.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#9ca3b8",
              lineHeight: 1.4,
            }}
          >
            Automated pull request reviews with codebase context, severity signals, and instant GitHub comments.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#9ca3b8",
          }}
        >
          <span>Connect GitHub → Open PR → Get AI Review</span>
          <span style={{ color: "#818cf8" }}>premerge</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
