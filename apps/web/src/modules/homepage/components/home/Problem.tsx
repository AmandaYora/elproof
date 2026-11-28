import { Container } from "@/modules/homepage/components/Container";
import { TYPE } from "@/modules/homepage/components/typography";

/** The problem and what it costs, in the owner's own words: one situation, then one bold sentence naming the three losses. */
export function Problem() {
  return (
    <section aria-labelledby="masalah-judul" className="bg-muted py-16 md:py-24">
      <Container>
        <div className="max-w-[960px]">
          <h2 id="masalah-judul" className={TYPE.statement}>
            Kontrak di berkas, bukti bayar di chat, jadwal di spreadsheet.
          </h2>
          <p className="mt-6 border-l-[3px] border-seal pl-5 text-[18px] leading-[28px] font-semibold text-seal-text md:text-[20px] md:leading-[32px]">
            Jam kerja tim habis untuk mencocokkan catatan, termin bisa telat ditagih, dan salah hitung baru ketahuan menjelang hari H.
          </p>
        </div>
      </Container>
    </section>
  );
}
