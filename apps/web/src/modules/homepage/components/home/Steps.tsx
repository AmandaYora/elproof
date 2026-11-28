import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { Container } from "@/modules/homepage/components/Container";
import { ctaClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { PreviewFallback } from "@/modules/homepage/components/home/PreviewWindow";

// The try-it preview is interactive and below the fold: its own chunk; the fallback already carries the frame.
const AppPreview = lazy(() => import("@/modules/homepage/components/home/AppPreview"));

// A real sequence, so the numbers stay. Each step names a feature that exists in the app.
const STEPS = [
  {
    title: "Catat kontrak dan termin.",
    body: "Masukkan nilai kontrak; ElProof menghitung Termin untuk Anda.",
  },
  {
    title: "Kumpulkan bukti bayar.",
    body: "Catat pembayaran dan lampirkan buktinya. Salah catat? Anda bisa mengurungkannya sesaat setelah dihapus.",
  },
  {
    title: "Susun jadwal dan vendor.",
    body: "Pakai jadwal bawaan H- dan H+, simpan Vendor dan Venue, lalu catat Tagihan vendor sampai lunas.",
  },
  {
    title: "Bagikan ke klien.",
    body: "Kirim tautan Portal Klien lewat WhatsApp. Pengantin melihat semuanya; Keluarga melihat semuanya kecuali yang berkaitan dengan uang.",
  },
];

/** "Cara kerja": four steps from contract to wedding day, and the interactive preview with sample data. */
export function Steps() {
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-judul" className="scroll-mt-20 bg-card py-16 md:py-24">
      <Container>
        <div className="max-w-[680px]">
          <h2 id="cara-kerja-judul" className={TYPE.sectionTitle}>
            Dari kontrak sampai hari H, satu alur.
          </h2>
          <p className={`mt-4 ${TYPE.lead}`}>Empat langkah, dipakai tim Anda setiap hari.</p>
        </div>
        <ol className="mt-10 border-t border-paper-line md:mt-14">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-paper-line py-6 md:grid-cols-[96px_minmax(0,5fr)_minmax(0,7fr)] md:items-baseline md:gap-x-8 md:py-8"
            >
              <span aria-hidden className="font-heading row-span-2 text-[40px] leading-[1] font-semibold text-seal-text tabular-nums md:row-span-1 md:text-[56px]">
                {i + 1}
              </span>
              <h3 className={TYPE.subTitle}>{step.title}</h3>
              <p className={`text-muted-foreground md:col-start-3 ${TYPE.body}`}>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 md:mt-10">
          <Link to={ROUTE_PATHS.signup} className={ctaClass("primary", "md", "w-full sm:w-auto")}>
            Coba gratis 14 hari
          </Link>
        </div>

        <div className="mt-16 rounded-lg bg-muted p-4 md:mt-24 md:p-10">
          <h2 className={TYPE.sectionTitle}>Coba layarnya sendiri.</h2>
          <p className={`mt-3 ${TYPE.lead}`}>Pratinjau memakai contoh data, tidak menyimpan apa pun.</p>
          <div className="mt-8">
            <Suspense fallback={<PreviewFallback />}>
              <AppPreview />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
