import { photos } from "@/assets/photos";
import { Container } from "@/modules/homepage/components/Container";
import { useWeddingOrganizerCount } from "@/modules/homepage/hooks/usePublicStats";
import { Photo } from "@/shared/components/ui/Photo";

/**
 * The one number the Beranda claims about its users (ADR-0052): how many wedding organizers have a workspace, read from
 * GET /api/v1/public/stats. The API already rounds it down to a multiple of 10 and answers null below 20; this component
 * only prints what it is given, followed by "+". It shows nothing while the number loads, when it cannot be read, and
 * when there is nothing honest to say (no placeholder, no fallback figure). No quote, logo or name goes with it.
 */
export function TrustBand() {
  const count = useWeddingOrganizerCount();
  if (count === null) return null;

  return (
    <section aria-label="Pengguna ElProof" className="bg-primary py-16 text-primary-foreground md:py-24">
      <Container>
        <Photo
          photo={photos.procession}
          sizes="(min-width: 1160px) 1112px, calc(100vw - 32px)"
          className="aspect-[16/9] md:aspect-[21/9]"
        />
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-[auto_minmax(0,1fr)] md:items-end md:gap-12">
          <p className="font-heading text-[80px] leading-[1] font-semibold tracking-[-0.02em] tabular-nums md:text-[112px]">{count}+</p>
          <div className="pb-1 md:pb-3">
            <p className="text-[22px] leading-[30px] font-semibold text-balance md:text-[28px] md:leading-[36px]">
              wedding organizer terdaftar di ElProof
            </p>
            <p className="mt-2 text-[14px] leading-[22px] text-on-primary-muted">
              Dihitung dari workspace wedding organizer yang terdaftar, dibulatkan ke bawah ke kelipatan 10.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
