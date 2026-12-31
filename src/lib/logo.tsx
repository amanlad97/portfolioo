import { ImageResponse } from "next/og";

// The mark: a lowercase "a" and an orange full stop on near-black,
// echoing the full stops in the site's headline.
export function renderLogo(size: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0c0b",
          borderRadius: radius,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            color: "#efece6",
            fontSize: size * 0.78,
            WebkitTextStroke: `${size * 0.035}px #efece6`,
            lineHeight: 1,
            marginTop: -size * 0.12,
          }}
        >
          a
          <div
            style={{
              width: size * 0.15,
              height: size * 0.15,
              background: "#ff5b1f",
              marginLeft: size * 0.03,
              marginBottom: size * 0.1,
            }}
          />
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
