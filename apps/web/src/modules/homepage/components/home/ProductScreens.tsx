import { Container } from "@/modules/homepage/components/Container";
import { TYPE } from "@/modules/homepage/components/typography";
import { HeroScreens } from "@/modules/homepage/components/home/HeroScreens";

// Each note says what the picture above it shows. The first one repeats the sample's schedule (SAMPLE: Uang muka 30 %,
// Termin 2 40 %, Pelunasan 30 %) as written text: change it together with SAMPLE.
const NOTES = [
  "Pada contoh ini, termin dihitung dari nilai kontrak: Uang muka 30%, Termin 2 40%, Pelunasan 30%.",
  "Pasangan mengirim bukti transfer dari Portal Klien; tim Anda memeriksanya lalu menandainya sesuai.",
  "Margin Anda tidak pernah dikirim ke Portal Klien.",
];

/** The two screens of the product side by side, with three plain notes on what they show. */
export function ProductScreens() {
  return (
    <section aria-labelledby="layar-judul" className="bg-card py-16 md:py-24">
      <Container>
        <div className="max-w-[680px]">
          <h2 id="layar-judul" className={TYPE.sectionTitle}>
            Apa yang tim lihat, itu juga yang klien lihat.
          </h2>
          <p className={`mt-4 ${TYPE.lead}`}>Tim Anda bekerja di WO Console. Pasangan membuka Portal Klien dari tautan WhatsApp.</p>
        </div>
        <div className="mt-10 md:mt-14">
          <HeroScreens />
        </div>
        <ul className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-10">
          {NOTES.map((note) => (
            <li key={note} className={`border-t border-paper-line pt-4 text-foreground ${TYPE.body}`}>
              {note}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
