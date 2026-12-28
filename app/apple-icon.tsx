import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"
export const dynamic = "force-dynamic"

export default async function AppleIcon() {
  const fontBold = await readFile(join(process.cwd(), "public", "fonts", "schibsted-grotesk-800.ttf"))

  // Mismo color que app/icon.svg y --accent en tema claro
  const accent = "#1E7D47"

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: accent,
          color: "#FFFFFF",
          fontFamily: "Schibsted Grotesk, sans-serif",
          fontSize: 68,
          fontWeight: 800,
          letterSpacing: "-2px",
        }}
      >
        MC
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Schibsted Grotesk", data: fontBold, style: "normal", weight: 800 }],
    }
  )
}
