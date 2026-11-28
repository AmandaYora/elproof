import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { Container } from "@/modules/homepage/components/Container";
import { ctaClass, textLinkClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { PreviewFallback } from "@/modules/homepage/components/home/PreviewWindow";

// The try-it preview is interactive and below the fold: its own chunk, fetched only when the visitor asks for it.
const AppPreview = lazy(() => import("@/modules/homepage/components/home/AppPreview"));

// A real sequence, so the numbers stay. Each step names a feature that exists in the app and what it saves the owner.
const STEPS = [
  {
    title: "Catat kontrak sekali.",
    body: "Masukkan nilai kontrak; ElProof menghitung termin untuk Anda, tanpa kalkulator.",
  },
  {
    title: "Simpan bukti di tempatnya.",
    body: "Setiap pembayaran tersimpan bersama buktinya. Terlanjur menghapus pembayaran? Bisa dipulihkan dalam 24 jam.",
  },
  {
    title: "Pantau vendor sampai lunas.",
    body: "Jadwal H- dan H+ sudah tersedia. Vendor, venue, dan tagihan vendor tercatat, jadi tim tahu mana yang belum lunas.",
  },
  {
    title: "Biarkan klien melihat sendiri.",
    body: "Kirim tautan Portal Klien lewat WhatsApp. Pengantin melihat semuanya; keluarga melihat semuanya kecuali urusan uang.",
  },
];

/** "Cara kerja": four numbered rings joined by a gold line, then the call to act and the sample screen on request. */
export function Steps() {
  const [showPreview, setShowPreview] = useState(false);
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-judul" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="max-w-[760px]">
          <h2 id="cara-kerja-judul" className="text-[28px] leading-[34px] text-balance md:text-[40px] md:leading-[48px]">
            Dari kontrak sampai lunas, satu alur.
          </h2>
          <p className={`mt-3 ${TYPE.lead}`}>Empat langkah yang mengurangi kerja bolak-balik tim Anda.</p>
        </div>
        <ol className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-x-5 lg:block
                not-last:before:absolute not-last:before:top-14 not-last:before:-bottom-8 not-last:before:left-[27px] not-last:before:w-0.5 not-last:before:bg-seal
                lg:not-last:before:top-[27px] lg:not-last:before:right-[-24px] lg:not-last:before:bottom-auto lg:not-last:before:left-16 lg:not-last:before:h-0.5 lg:not-last:before:w-auto"
            >
              <span
                aria-hidden
                className="font-heading relative z-[1] grid size-14 place-items-center rounded-full border-2 border-seal bg-background text-[28px] leading-none font-semibold text-seal-text"
              >
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="font-sans text-[18px] leading-[26px] font-semibold md:text-[19px]">{step.title}</h3>
                <p className="mt-1.5 text-[16px] leading-[26px] text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-7 md:mt-12">
          <Link to={ROUTE_PATHS.signup} className={ctaClass("primary", "md", "w-full sm:w-auto")}>
            Coba gratis 14 hari
          </Link>
          <button
            type="button"
            aria-expanded={showPreview}
            aria-controls="layar-contoh"
            onClick={() => setShowPreview((open) => !open)}
            className={textLinkClass("justify-center sm:justify-start")}
          >
            {showPreview ? "Tutup layar contoh" : "Coba layar contoh"}
          </button>
        </div>

        {showPreview && (
          <div id="layar-contoh" className="mt-10 rounded-lg bg-muted p-4 md:p-10">
            <h3 className={TYPE.sectionTitle}>Coba layarnya sendiri.</h3>
            <p className={`mt-3 ${TYPE.lead}`}>Pratinjau memakai contoh data, tidak menyimpan apa pun.</p>
            <div className="mt-8">
              <Suspense fallback={<PreviewFallback />}>
                <AppPreview />
              </Suspense>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
