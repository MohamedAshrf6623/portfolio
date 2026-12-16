import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mohamed Ashraf — Software Engineer & Back-End Architect";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          padding: "70px 80px",
          fontFamily: "sans-serif",
          border: "1px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#a3a3a3",
            letterSpacing: "2px",
          }}
        >
          <span style={{ color: "#22c55e" }}>●</span>
          <span>mohamedashraf-weld.vercel.app</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.1,
            }}
          >
            Mohamed Ashraf
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#d4d4d4",
              fontWeight: 400,
            }}
          >
            Software Engineer • Back-End & Systems Architecture
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "22px",
            color: "#e5e5e5",
          }}
        >
          {["Node.js", "Python", "PostgreSQL", "System Design", "AWS"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 22px",
                  borderRadius: "8px",
                  backgroundColor: "#171717",
                  border: "1px solid #333333",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
