/**
 * Imagem de compartilhamento (Open Graph) 1200×630.
 * É o que aparece na prévia ao enviar o link no WhatsApp, Facebook, LinkedIn etc.
 * Gerada no build (estática) a partir da foto e dos dados de lib/site.ts.
 * Sai em JPEG para ficar bem abaixo de 300 KB (limite prático do WhatsApp).
 */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { formattedPhone, site } from "./site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/jpeg";

type Font = { name: string; data: ArrayBuffer; weight: 500 | 600 | 700; style: "normal" };

/** Baixa um subconjunto da fonte do Google Fonts. Se falhar (sem rede no build), usa a fonte padrão. */
async function loadFont(family: string, weight: Font["weight"], name: string, text: string): Promise<Font[]> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return [];
    const data = await (await fetch(url)).arrayBuffer();
    return [{ name, data, weight, style: "normal" }];
  } catch {
    return [];
  }
}

export async function renderOg({ kicker, title }: { kicker: string; title: string }) {
  const photo = await readFile(path.join(process.cwd(), "public/images/dr-thauan.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const phone = formattedPhone();
  const details = `${site.oab} · ${site.mainCity} e Baixada Santista`;
  const whats = phone ? `WhatsApp ${phone}` : "Atendimento pelo WhatsApp";

  const serifFonts = await loadFont("Cormorant+Garamond", 600, "Serif", `${title}${site.name}`);
  const sansText = `${kicker.toUpperCase()}${details}${whats}`;
  const sansFonts = [
    ...(await loadFont("Inter", 500, "Sans", sansText)),
    ...(await loadFont("Inter", 700, "Sans", sansText)),
  ];
  const serif = serifFonts.length ? "Serif" : "serif";
  const sans = sansFonts.length ? "Sans" : "sans-serif";

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0a0b0d", color: "#ecebe7" }}>
        {/* Texto */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 760,
            padding: "60px 56px 56px 72px",
            backgroundImage: "radial-gradient(circle at 0% 0%, rgba(201,165,90,.18), transparent 55%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 40, height: 2, background: "#c9a55a" }} />
            <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 20, letterSpacing: 4, color: "#c9a55a" }}>
              {kicker.toUpperCase()}
            </div>
          </div>

          <div style={{ display: "flex", fontFamily: serif, fontSize: 64, fontWeight: 600, lineHeight: 1.08 }}>
            {title}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: serif, fontSize: 40, fontWeight: 600 }}>{site.name}</div>
            <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 19, color: "#a7a6a1", marginTop: 2 }}>
              {details}
            </div>
            <div style={{ display: "flex", marginTop: 22 }}>
              <div
                style={{
                  display: "flex",
                  background: "#25d366",
                  color: "#06210f",
                  borderRadius: 999,
                  padding: "12px 26px",
                  fontFamily: sans,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {whats}
              </div>
            </div>
          </div>
        </div>

        {/* Foto */}
        <div style={{ display: "flex", width: 440, height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={photoSrc}
            width={440}
            height={630}
            style={{ width: 440, height: 630, objectFit: "cover", objectPosition: "50% 40%" }}
          />
        </div>
      </div>
    ),
    { ...ogSize, fonts: [...serifFonts, ...sansFonts] },
  );

  const jpg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": ogContentType, "Cache-Control": "public, max-age=86400" },
  });
}
