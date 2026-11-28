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
 * From 1024 px the photo runs off the right edge of the screen and the proof slip sits on its lower left corner;
 * below that the text comes first and the photo follows with the slip across its bottom edge.
 */
export function Hero() {
  const termin = SAMPLE.term("t2");
  return (
    <section className="relative overflow-x-clip pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-0 lg:pb-0">
      <Container className="lg:flex lg:min-h-[600px] lg:items-center">
        <div className="lg:max-w-[52%] lg:py-20">
          <h1 className={TYPE.display}>Tagih setiap termin tepat waktu, tanpa menggali chat WhatsApp.</h1>
          <p className={`mt-6 max-w-[34em] ${TYPE.lead}`}>
            Catat nilai kontrak sekali. ElProof menghitung termin dan menunjukkan mana yang sudah dibayar dan mana yang segera
            jatuh tempo. Klien melihat ringkasannya sendiri dari tautan WhatsApp, jadi tim Anda tidak menjawab pertanyaan yang
            sama berulang kali.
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
      </Container>
      <figure className="mx-4 mt-10 sm:mx-6 md:mt-12 lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-0 lg:w-[42vw] lg:max-w-[760px]">
        <Photo
          photo={photos.hero}
          priority
          sizes="(min-width: 1024px) 42vw, calc(100vw - 32px)"
          className="photo-bleed-right aspect-[4/3] lg:aspect-auto lg:h-full"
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
    </section>
  );
}
