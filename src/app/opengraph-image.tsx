import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Rishabh Kumar, backend engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const font = (file: string) =>
    readFile(join(process.cwd(), "node_modules/@fontsource", file));
  const [scene, sans, serif] = await Promise.all([
    readFile(join(process.cwd(), "public/hilltop.png")),
    font("manrope/files/manrope-latin-700-normal.woff"),
    font("instrument-serif/files/instrument-serif-latin-400-italic.woff"),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundImage:
          "url(data:image/png;base64," + scene.toString("base64") + ")",
        backgroundSize: "cover",
        fontFamily: "Manrope",
        fontWeight: 700,
        color: "#fffaf6",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          paddingLeft: 78,
          flexDirection: "column",
          justifyContent: "center",
          backgroundImage:
            "linear-gradient(90deg, rgba(10,7,31,0.8), rgba(18,8,42,0.5) 35%, transparent 65%)",
        }}
      >
        <span style={{ fontSize: 28, color: "#ffcba5" }}>Backend Engineer</span>
        <div
          style={{
            display: "flex",
            fontSize: 86,
            letterSpacing: -5,
            alignItems: "center",
          }}
        >
          <span>Rishabh</span>
          <span
            style={{
              fontFamily: "Instrument",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: 99,
              letterSpacing: -2,
              marginLeft: 17,
            }}
          >
            Kumar
          </span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Manrope", data: sans, weight: 700 },
        { name: "Instrument", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
