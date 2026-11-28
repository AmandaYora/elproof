import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { photos } from "@/assets/photos";
import { Container } from "@/modules/homepage/components/Container";
import { ProofSlip } from "@/modules/homepage/components/ProofSlip";
import { ctaClass, textLinkClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { SAMPLE } from "@/modules/homepage/data/sample";
import { Photo } from "@/shared/components/ui/Photo";
import { formatCurrency } from "@/shared/lib/formatters";

/**
 * The first screen (DESIGN-PUBLIC.md §5): the headline is the LCP element, the photo is the page's one eager image.
 * From 1024 px the text and the photo sit side by side inside the content width (the photo ends where the header's
 * right edge ends, rounded on every corner) and the proof slip rests on the photo's lower left corner; below that the
 * text comes first and the photo follows with the slip across its bottom edge.
 */
export function Hero() {
  const termin = SAMPLE.term("t2");
  return (
    <section className="pt-10 pb-12 md:pt-14 md:pb-16 lg:py-16">
      <Container className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
        <div>
          <h1 className={TYPE.display}>Kelola proyek wedding lebih rapi, dan buat klien makin percaya lewat portal.</h1>
          <p className={`mt-6 max-w-[34em] ${TYPE.lead}`}>
            Jadwal, termin, dan bukti bayar tersimpan di satu tempat. Klien memantau sendiri lewat Portal Klien dari tautan
            WhatsApp, jadi tim Anda hemat waktu dan klien merasa yakin.
          </p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <Link to={ROUTE_PATHS.signup} className={ctaClass("primary", "md", "w-full sm:w-auto")}>
              Coba gratis 14 hari
            </Link>
            <a href="#cara-kerja" className={textLinkClass("justify-center sm:justify-start")}>
              Lihat cara kerja
            </a>
          </div>
          <p className="mt-3 text-[14px] leading-[22px] text-muted-foreground">Tanpa kartu kredit. Daftar dengan akun Google.</p>
        </div>
        <figure className="mt-10 md:mt-12 lg:relative lg:mt-0">
          <Photo
            photo={photos.hero}
            priority
            sizes="(min-width: 1280px) 470px, (min-width: 1024px) 40vw, calc(100vw - 32px)"
            className="aspect-[4/3] lg:aspect-[4/5]"
          />
          <figcaption className="relative z-10 mx-3 -mt-14 lg:absolute lg:bottom-10 lg:-left-10 lg:mx-0 lg:mt-0">
            <ProofSlip
              pressSeal
              title={termin.label}
              value={formatCurrency(termin.amount)}
              detail={`oleh ${termin.verifiedLabel}`}
            />
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
