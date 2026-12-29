import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Share image in the style of the homepage map: axes, routes and one line of text. */
export async function renderShareImage(title: string, subtitle: string) {
  const font = (weight: 400 | 600) =>
    readFile(path.join(process.cwd(), `src/assets/fonts/SchibstedGrotesk-${weight}.ttf`));
  const [regular, semibold] = await Promise.all([font(400), font(600)]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a1a38", fontFamily: "Schibsted" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        <g fill="none" stroke="#2b4270" strokeWidth="1.5">
          <circle cx="760" cy="520" r="150" />
          <circle cx="760" cy="520" r="300" />
          <circle cx="760" cy="520" r="450" />
        </g>
        <path d="M660 520H1200M760 0V630" stroke="#6b7fa6" strokeWidth="1.5" />
        <path d="M760 520 1034 136M760 520 1055 154M760 520 1130 469" stroke="#7fa0ff" strokeWidth="4" fill="none" />
        <g fill="#ffffff">
          <rect x="751" y="511" width="18" height="18" />
          <rect x="1027" y="129" width="14" height="14" />
          <rect x="1048" y="147" width="14" height="14" />
          <rect x="1123" y="462" width="14" height="14" />
        </g>
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 690,
          padding: "64px 0 64px 72px",
        }}
      >
        <div style={{ display: "flex", color: "#ffffff", fontSize: 30, fontWeight: 600 }}>AXIS Globalworks</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#ffffff",
              fontSize: title.length > 26 ? 60 : 72,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ color: "#c3cfe4", fontSize: 28, lineHeight: 1.35, marginTop: 24, maxWidth: 560 }}>
            {subtitle}
          </div>
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Schibsted", data: regular, weight: 400 },
        { name: "Schibsted", data: semibold, weight: 600 },
      ],
    },
  );
}
