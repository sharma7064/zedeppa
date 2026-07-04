import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B1526",
        }}
      >
        <span
          style={{
            fontSize: 96,
            color: "#C4A25A",
            fontFamily: "Georgia, serif",
            transform: "translateY(-2px)",
          }}
        >
          Z
        </span>
      </div>
    ),
    { ...size }
  );
}
