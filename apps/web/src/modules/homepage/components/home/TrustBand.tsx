import { useWeddingOrganizerCount } from "@/modules/homepage/hooks/usePublicStats";

/**
 * The one number the Beranda claims about its users (ADR-0052): how many wedding organizers have an account, read from
 * GET /api/v1/public/stats. The API already rounds it down to a multiple of 10 and answers null below 20; this component
 * only prints what it is given, followed by "+". It shows nothing while the number loads, when it cannot be read, and
 * when there is nothing honest to say (no placeholder, no fallback figure). No quote, logo or name goes with it. It sits
 * under the product screens as a plain row, not a band of its own.
 */
export function TrustBand() {
  const count = useWeddingOrganizerCount();
  if (count === null) return null;

  return (
    <section aria-label="Pengguna ElProof" className="mt-10 flex flex-col gap-2 border-t border-paper-line pt-8 sm:flex-row sm:items-center sm:gap-7 md:mt-14">
      <p className="font-heading text-[56px] leading-[1] font-semibold tracking-[-0.01em] text-primary tabular-nums md:text-[72px]">{count}+</p>
      <div>
        <p className="text-[20px] leading-[28px] font-medium text-balance md:text-[22px] md:leading-[30px]">wedding organizer menggunakan ElProof</p>
        <p className="mt-0.5 text-[14px] leading-[22px] text-muted-foreground">Dihitung dari usaha wedding organizer yang terdaftar di ElProof.</p>
      </div>
    </section>
  );
}
