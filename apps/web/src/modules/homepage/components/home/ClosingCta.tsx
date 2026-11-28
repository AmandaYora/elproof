import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { Container } from "@/modules/homepage/components/Container";
import { ctaClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { WhatsAppCta } from "@/modules/homepage/components/home/WhatsAppCta";

/** The last call: one running wedding, fourteen days, and the time that comes back. No countdown, no "limited places". */
export function ClosingCta() {
  return (
    <section aria-labelledby="ajakan-judul" className="bg-primary py-16 text-primary-foreground md:py-24">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="max-w-[640px]">
          <h2 id="ajakan-judul" className={TYPE.sectionTitle}>
            Rasakan bedanya di satu pernikahan yang sedang berjalan.
          </h2>
          <p className="mt-4 text-[17px] leading-[28px] text-on-primary-muted md:text-[18px] md:leading-[30px]">
            Selama 14 hari semua fitur terbuka. Catat termin, simpan bukti bayar, dan kirim tautan Portal Klien ke klien lewat WhatsApp. Lihat sendiri berapa banyak waktu yang kembali ke tim Anda.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link to={ROUTE_PATHS.signup} className={ctaClass("inverted", "md", "w-full sm:w-auto")}>
            Coba gratis 14 hari
          </Link>
          <WhatsAppCta variant="outline-inverted" />
        </div>
      </Container>
    </section>
  );
}
