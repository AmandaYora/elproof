/**
 * Heading scale of the public site (knowledge/DESIGN-PUBLIC.md › Huruf). One place, so the pages do not drift apart.
 * Headings are Lora semibold (the family and weight come from theme/marketing.css for h1–h3; sizes and line heights are
 * here), balanced so a heading never ends on a lonely word. Body text is Plus Jakarta Sans, never heavier than semibold.
 */
export const TYPE = {
  /** The Beranda hero h1 only. 56/62 from 1280 px, 48/54 on desktop, 44/50 on tablets, 34/40 on phones. */
  display:
    "text-[34px] leading-[40px] text-balance text-foreground md:text-[44px] md:leading-[50px] lg:text-[48px] lg:leading-[54px] xl:text-[56px] xl:leading-[62px]",
  /** h1 of every other public page (Tentang kami, Kontak, FAQ, legal documents). */
  pageTitle: "text-[34px] leading-[40px] text-balance text-foreground md:text-[40px] md:leading-[46px]",
  /** h2 that opens a section of a page: 36/42 on desktop, 28/34 below. */
  sectionTitle: "text-[28px] leading-[34px] text-balance md:text-[36px] md:leading-[42px]",
  /** h2 of the Beranda sections that sit on a band or carry a sequence (Layar produk, Cara kerja, Jaminan): 40/48 on desktop, 28/34 below. */
  bandTitle: "text-[28px] leading-[34px] text-balance md:text-[40px] md:leading-[48px]",
  /** The one sentence of the Masalah band, set as a statement rather than a heading: 44/56 on desktop, 28/36 below. */
  statement: "text-[28px] leading-[36px] text-balance md:text-[44px] md:leading-[56px]",
  /** h2/h3 inside a section (a FAQ group, a numbered legal clause, a card heading). */
  subTitle: "text-[20px] leading-[26px] text-balance text-foreground md:text-[22px] md:leading-[28px]",
  /** The paragraph under a heading: 17/28 on phones and tablets, 18/30 from 768 px. Callers add the margin. */
  lead: "text-[17px] leading-[28px] text-muted-foreground md:text-[18px] md:leading-[30px]",
  /** Running text: 16/26 on phones, 17/28 from 768 px. */
  body: "text-[16px] leading-[26px] md:text-[17px] md:leading-[28px]",
} as const;
