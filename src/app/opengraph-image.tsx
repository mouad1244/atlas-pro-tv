import { ImageResponse } from "next/og";

export const alt = "Atlas Pro TV — Abonnement IPTV Premium en France";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 82px",
          color: "white",
          background:
            "radial-gradient(circle at 18% 15%, #1d4ed8 0, transparent 38%), radial-gradient(circle at 82% 75%, #6d28d9 0, transparent 40%), #05070d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700 }}>
          ATLAS PRO <span style={{ color: "#ffb545", marginLeft: 12 }}>ON TV</span>
        </div>
        <div style={{ marginTop: 56, fontSize: 68, lineHeight: 1.08, fontWeight: 800, maxWidth: 980 }}>
          Toute la TV, le sport et la VOD sur tous vos écrans
        </div>
        <div style={{ display: "flex", marginTop: 38, fontSize: 25, color: "#b8c2d9" }}>
          +18 000 chaînes • 40 000 films &amp; séries • Support francophone 7j/7
        </div>
      </div>
    ),
    size,
  );
}
