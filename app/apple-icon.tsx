import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "linear-gradient(145deg, #7B2332 0%, #5B1622 55%, #3F0D16 100%)",
          padding: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 28,
            border: "3px solid #C9A24B",
            boxShadow: "inset 0 0 0 1px rgba(232, 210, 147, 0.45)",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              background: "#E8D293",
              transform: "rotate(45deg)",
              marginBottom: 14,
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              gap: 6,
              fontFamily: "Georgia, serif",
              color: "#FFF8EC",
            }}
          >
            <span style={{ fontSize: 56, fontWeight: 700, lineHeight: 1 }}>P</span>
            <span
              style={{
                fontSize: 34,
                fontStyle: "italic",
                color: "#E8D293",
                lineHeight: 1,
              }}
            >
              &amp;
            </span>
            <span style={{ fontSize: 56, fontWeight: 700, lineHeight: 1 }}>M</span>
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 13,
              letterSpacing: 3,
              color: "#E8D293",
              fontFamily: "Georgia, serif",
            }}
          >
            11 · 12 · 26
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
