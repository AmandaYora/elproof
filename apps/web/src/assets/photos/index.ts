/**
 * Catalogue of the public-site photos (source and licence of each: ./CREDITS.md). Each photo exists as AVIF and WebP at
 * 640/960/1280 px wide (never wider than its source); Vite hashes the files and the <Photo> component builds the srcset.
 * Alt text describes the scene only: no names, no claim about who the people are or what they use.
 */
import type { PhotoSource } from "@/shared/components/ui/Photo";

const urls = import.meta.glob<string>("./*.{avif,webp}", { eager: true, query: "?url", import: "default" });

function build(name: string, widths: number[], width: number, height: number, alt: string): PhotoSource {
  const set = (ext: "avif" | "webp") =>
    widths.map((w) => `${urls[`./${name}-${w}.${ext}`]} ${w}w`).join(", ");
  const largest = widths[widths.length - 1];
  return { avif: set("avif"), webp: set("webp"), fallback: urls[`./${name}-${largest}.webp`], width, height, alt };
}

export const photos = {
  /** Two make-up artists pin a gold headpiece and jasmine on a bride in Javanese dress. */
  hero: build("hero", [640, 960, 1280], 1600, 1068, "Dua perias menyematkan hiasan kepala emas dan untaian melati pada pengantin berbusana adat Jawa."),
  /** A wedding procession walking down a corridor. */
  procession: build("procession", [640, 960, 1280], 1600, 1068, "Arak-arakan pengantin berbusana adat berjalan di sebuah lorong."),
  /** A couple in white with a gold siger, plain white wall. */
  daftar: build("daftar", [640, 960], 1066, 1600, "Sepasang pengantin berbusana serba putih dengan siger emas di depan dinding putih."),
  /** A couple in white Javanese dress holding a pastel bouquet. */
  tentang: build("tentang", [640, 960, 1280], 1280, 1600, "Sepasang pengantin berbusana adat Jawa serba putih membawa buket bunga pastel."),
  /** Strands of blooming jasmine. */
  melati: build("melati", [640, 960, 1280], 1600, 1066, "Untaian bunga melati yang sedang mekar."),
  /** A ring on a finger with henna and lace. */
  masuk: build("masuk", [640, 960], 1066, 1600, "Cincin di jari dengan hiasan henna dan renda."),
} as const;
