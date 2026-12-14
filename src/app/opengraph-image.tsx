import { ImageResponse } from "next/og";
import { profile, projects } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fafaf9", color: "#1c1917", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#0f766e", fontWeight: 700, letterSpacing: 2 }}>{profile.role.toUpperCase()}</div>
          <div style={{ fontSize: 84, fontWeight: 800, marginTop: 16 }}>{profile.name}</div>
          <div style={{ fontSize: 36, color: "#57534e", marginTop: 12 }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {projects.map((p) => (
            <div key={p.slug} style={{ display: "flex", flexDirection: "column", flex: 1, padding: 24, borderRadius: 20, background: "#ffffff", border: "2px solid #e7e5e4" }}>
              <div style={{ fontSize: 44, fontWeight: 800, color: "#0f766e" }}>{p.metric.value}</div>
              <div style={{ fontSize: 22, color: "#57534e", marginTop: 6 }}>{p.metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
