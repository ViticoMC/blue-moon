import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { SITE_NAME, SITE_TAGLINE, PHONE_DISPLAY } from "@/lib/site"

const geistSans = readFileSync(
  join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")
)
const geistSansBold = readFileSync(
  join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf")
)
const geistSansBlack = readFileSync(
  join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Black.ttf")
)

export interface OGImageProps {
  title: string
  subtitle?: string
}

/**
 * Imagen Open Graph 1200x630 con branding de Blue Moon Studio.
 * Reutilizable por la home, servicios y productos.
 */
export function renderOGImage({ title, subtitle }: OGImageProps): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #09090b 0%, #1c1017 45%, #2e1065 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow violeta */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)",
          }}
        />
        {/* Glow dorado */}
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: -100,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)",
          }}
        />
        {/* Textura de ruido ligera */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.5,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Marca */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "0 80px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#a78bfa",
                boxShadow: "0 0 24px rgba(167,139,250,0.9)",
              }}
            />
            <span
              style={{
                fontSize: 28,
                letterSpacing: 12,
                fontWeight: 700,
                color: "rgba(255,255,255,0.9)",
                fontFamily: "Geist Sans",
              }}
            >
              BLUE MOON
            </span>
            <span
              style={{
                fontSize: 28,
                letterSpacing: 12,
                fontWeight: 400,
                color: "#a78bfa",
                fontFamily: "Geist Sans",
              }}
            >
              STUDIO
            </span>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#fbbf24",
                boxShadow: "0 0 24px rgba(251,191,36,0.9)",
              }}
            />
          </div>

          {/* Título */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.05,
              textAlign: "center",
              color: "#ffffff",
              fontFamily: "Geist Sans",
              maxWidth: 960,
            }}
          >
            {title}
          </div>

          {(subtitle || SITE_TAGLINE) && (
            <div
              style={{
                fontSize: 32,
                color: "rgba(255,255,255,0.65)",
                marginTop: 28,
                textAlign: "center",
                fontFamily: "Geist Sans",
              }}
            >
              {(subtitle || SITE_TAGLINE) + " · La Habana"}
            </div>
          )}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 40,
              padding: "14px 28px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <span style={{ color: "#4ade80", fontSize: 26, fontFamily: "Geist Sans" }}>●</span>
            <span style={{ color: "#ffffff", fontSize: 26, fontFamily: "Geist Sans", letterSpacing: 1 }}>
              {PHONE_DISPLAY}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist Sans", data: geistSans, weight: 400 },
        { name: "Geist Sans", data: geistSansBold, weight: 700 },
        { name: "Geist Sans", data: geistSansBlack, weight: 900 },
      ],
    }
  )
}