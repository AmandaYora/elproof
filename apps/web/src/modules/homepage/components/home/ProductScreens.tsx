import { Container } from "@/modules/homepage/components/Container";
import { TYPE } from "@/modules/homepage/components/typography";
import { HeroScreens } from "@/modules/homepage/components/home/HeroScreens";
import { TrustBand } from "@/modules/homepage/components/home/TrustBand";

// Each note says what the picture above it shows and what it saves the owner: time, cost or income, in plain words.
// The first one repeats the sample's schedule (SAMPLE: Uang muka 30 %, Termin 2 40 %, Pelunasan 30 %) only as "termin
// terhitung sendiri"; the figures themselves are in the picture.
const NOTES = [
  "Masukkan nilai kontrak, termin terhitung sendiri. Lebih sedikit hitungan manual, lebih kecil peluang salah tagih.",
  "Klien mengirim bukti transfer sendiri, tim tinggal memeriksa. Tidak perlu lagi meminta foto bukti lewat chat.",
  "Margin Anda tidak pernah tampil di Portal Klien, jadi ruang tawar Anda tetap terjaga.",
];

/** The two screens of the product side by side, three plain notes on what they save, and the one number about users. */
export function ProductScreens() {
  return (
    <section aria-labelledby="layar-judul" className="bg-card py-16 md:py-24">
      <Container>
        <div className="max-w-[760px]">
          <h2 id="layar-judul" className="text-[28px] leading-[34px] text-balance md:text-[40px] md:leading-[48px]">
            Tim dan klien melihat angka yang sama.
          </h2>
          <p className={`mt-3 ${TYPE.lead}`}>
            Tim Anda bekerja di WO Console. Klien membuka Portal Klien dari tautan WhatsApp, tanpa memasang aplikasi.
          </p>
        </div>
        <div className="mt-10 md:mt-12">
          <HeroScreens />
        </div>
        <ul className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-10">
          {NOTES.map((note) => (
            <li key={note} className={`border-t border-paper-line pt-4 text-foreground md:font-medium ${TYPE.body}`}>
              {note}
            </li>
          ))}
        </ul>
        <TrustBand />
      </Container>
    </section>
  );
}
