import { ProofSeal } from "@/modules/homepage/components/ProofSeal";
import { cn } from "@/shared/lib/cn";

interface ProofSlipProps {
  /** What the slip records, e.g. "Termin 2". */
  title: string;
  /** The amount or the one fact it is about, e.g. "Rp18.000.000". */
  value: string;
  /** Who checked it and when, read after "Terverifikasi": e.g. "oleh Rina, 2 Nov 2026". */
  detail: string;
  /** Always says it is sample data: the slip is an illustration of the product, never a claim about a person. */
  note?: string;
  /** Presses the seal once on load (the Beranda hero only; DESIGN-PUBLIC.md §8). */
  pressSeal?: boolean;
  className?: string;
}

/**
 * A small proof slip stuck to a photo (DESIGN-PUBLIC.md §5): one real piece of the sample wedding, with the gold top edge
 * and the "Terverifikasi" seal. The text carries the whole meaning, the seal and the tilt only dress it. Tilted a little
 * from 768 px up; on phones it sits straight inside the page gutter.
 */
export function ProofSlip({ title, value, detail, note = "Contoh data", pressSeal = false, className }: ProofSlipProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[340px] rounded-lg border border-t-[3px] border-paper-line border-t-seal bg-card p-4 pr-[76px] shadow-sm md:-rotate-[1.5deg]",
        className,
      )}
    >
      <p className="text-[14px] leading-[20px] text-muted-foreground">{title}</p>
      <p className="mt-0.5 font-heading text-[26px] leading-[32px] font-semibold text-foreground tabular-nums">{value}</p>
      <p className="mt-1 text-[14px] leading-[20px] text-seal-text">
        <span className="font-semibold">Terverifikasi</span> {detail}
      </p>
      <p className="mt-2 text-[13px] leading-[18px] text-subtle-foreground">{note}</p>
      {/* The text above already says "Terverifikasi": the seal is the picture of it, hidden from screen readers. */}
      <span aria-hidden className={cn("absolute top-1/2 right-4 -mt-[26px] -rotate-[8deg] text-seal", pressSeal && "seal-press")}>
        <ProofSeal size={52} />
      </span>
    </div>
  );
}
