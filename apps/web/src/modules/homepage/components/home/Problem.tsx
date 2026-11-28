import { Container } from "@/modules/homepage/components/Container";
import { TYPE } from "@/modules/homepage/components/typography";

const PAINS = [
  "Bukti transfer klien tenggelam di antara chat lain, dan pelunasan dicek ulang dari awal.",
  "Klien bertanya sudah sampai mana, dan Anda menjawab satu per satu, sering di luar jam kerja.",
  "Posisi termin hanya diketahui satu orang di tim. Saat orang itu cuti, yang lain menebak.",
];

/** The problem and what it costs, in the owner's own words: three things that happen, then the one consequence. */
export function Problem() {
  return (
    <section aria-labelledby="masalah-judul" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="masalah-judul" className={TYPE.sectionTitle}>
            Kontrak di satu berkas, bukti bayar di chat, jadwal di spreadsheet.
          </h2>
          <ul className="divide-y divide-paper-line border-y border-paper-line">
            {PAINS.map((pain) => (
              <li key={pain} className={`py-5 ${TYPE.body}`}>
                {pain}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-[40ch] text-[20px] leading-[28px] font-semibold text-balance md:mt-10 md:text-[22px] md:leading-[30px]">
          Waktu habis untuk mencocokkan catatan, bukan untuk menyiapkan hari H.
        </p>
      </Container>
    </section>
  );
}
