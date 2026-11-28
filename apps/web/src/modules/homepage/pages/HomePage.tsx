import { PUBLIC_PAGES } from "@/app/routes/public-pages";
import { Container } from "@/modules/homepage/components/Container";
import { TYPE } from "@/modules/homepage/components/typography";
import { ClosingCta } from "@/modules/homepage/components/home/ClosingCta";
import { Guarantee } from "@/modules/homepage/components/home/Guarantee";
import { Hero } from "@/modules/homepage/components/home/Hero";
import { HomeFaq } from "@/modules/homepage/components/home/HomeFaq";
import { Pricing } from "@/modules/homepage/components/home/Pricing";
import { Problem } from "@/modules/homepage/components/home/Problem";
import { ProductScreens } from "@/modules/homepage/components/home/ProductScreens";
import { Steps } from "@/modules/homepage/components/home/Steps";
import { TrustBand } from "@/modules/homepage/components/home/TrustBand";
import { usePageMeta } from "@/shared/hooks/usePageMeta";

/**
 * Beranda, in the order a wedding organizer decides: the problem named in the headline, the product shown, the one proof
 * we can state (how many organizers use it), the problem's cost, how it works, the promise, the price, the questions,
 * and one last invitation. Copy and reasons: knowledge/DESIGN-PUBLIC.md §5 and §10.
 */
export default function HomePage() {
  usePageMeta(PUBLIC_PAGES.home);

  return (
    <>
      <Hero />
      <ProductScreens />
      <TrustBand />
      <Problem />
      <Steps />
      <Guarantee />

      <section id="harga" aria-label="Harga" className="scroll-mt-20 py-16 md:py-24">
        <Container>
          <Pricing headingClassName={TYPE.sectionTitle} leadClassName={`mt-4 ${TYPE.lead}`} />
        </Container>
      </section>

      <section aria-labelledby="faq-judul" className="pb-16 md:pb-24">
        <Container className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 id="faq-judul" className={TYPE.sectionTitle}>
              Pertanyaan umum
            </h2>
            <p className={`mt-4 ${TYPE.lead}`}>Jawaban singkat untuk pertanyaan yang paling sering kami terima.</p>
          </div>
          <HomeFaq />
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
