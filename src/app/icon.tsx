import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 18,
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 52%, #06b6d4 100%)",
          color: "#ffffff",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        SV
      </div>
    ),
    { ...size }
  );
}
