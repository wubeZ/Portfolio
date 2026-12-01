import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { yearsOfExperience } from "@/lib/experience";
import { SITE_URL } from "@/lib/site";
import { STACK_LAYERS } from "@/lib/stack";
import { techLabel } from "@/lib/tech";

export const alt =
  "Wubshet Zeleke, full-stack engineer for SaaS founders and growing businesses: 4+ years, 100% Job Success and 2,600+ hours on Upwork, with a stack of interface, server and data technologies.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The dark palette from globals.css. The image renders outside the page, so it can't read the CSS variables.
const colors = {
  canvas: "#06102a",
  surface: "#0e2140",
  line: "#1d3558",
  ink: "#eaf1fa",
  muted: "#93a3bc",
  accent: "#2cd4ea",
};

const fontDir = join(process.cwd(), "assets/fonts");
const fonts = Promise.all([
  readFile(join(fontDir, "SchibstedGrotesk-Medium.ttf")),
  readFile(join(fontDir, "SchibstedGrotesk-Bold.ttf")),
  readFile(join(fontDir, "IBMPlexMono-Medium.ttf")),
]);

// Three chips fit on one row of a slab at this size.
const CHIPS_PER_LAYER = 3;

export default async function Image() {
  const [medium, bold, mono] = await fonts;
  const layers = STACK_LAYERS.map((layer) => ({
    name: layer.name,
    items: layer.items.slice(0, CHIPS_PER_LAYER).map(techLabel),
  }));

  // Same numbers as the hero. The image is built at deploy time.
  const stats = [
    { value: `${yearsOfExperience(new Date())}+`, label: "years" },
    { value: "100%", label: "Job Success" },
    { value: "2,600+", label: "hours on Upwork" },
  ];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 40,
        padding: "0 72px",
        background: colors.canvas,
        color: colors.ink,
        fontFamily: "Schibsted Grotesk",
        borderTop: `8px solid ${colors.accent}`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: colors.muted,
          }}
        >
          Wubshet Zeleke
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 50,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
          }}
        >
          Full-stack engineer for SaaS founders and growing businesses
        </div>
        <div
          style={{
            display: "flex",
            gap: 40,
            marginTop: 40,
            paddingTop: 26,
            borderTop: `2px solid ${colors.line}`,
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <div style={{ fontSize: 38, fontWeight: 700 }}>{stat.value}</div>
              <div style={{ marginTop: 4, fontSize: 19, color: colors.muted }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 34,
            fontFamily: "IBM Plex Mono",
            fontSize: 22,
            color: colors.accent,
          }}
        >
          {new URL(SITE_URL).host}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          width: 460,
        }}
      >
        {layers.map((layer, index) => (
          <div
            key={layer.name}
            style={{
              display: "flex",
              flexDirection: "column",
              width: 392,
              marginLeft: index * 34,
              padding: "18px 22px",
              borderRadius: 16,
              border: `2px solid ${colors.line}`,
              background: colors.surface,
              boxShadow: `0 8px 0 0 ${colors.line}`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700 }}>{layer.name}</div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 12,
              }}
            >
              {layer.items.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 8,
                    border: `1.5px solid ${colors.line}`,
                    background: colors.canvas,
                    fontFamily: "IBM Plex Mono",
                    fontSize: 17,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: medium, weight: 500 },
        { name: "Schibsted Grotesk", data: bold, weight: 700 },
        { name: "IBM Plex Mono", data: mono, weight: 500 },
      ],
    },
  );
}
