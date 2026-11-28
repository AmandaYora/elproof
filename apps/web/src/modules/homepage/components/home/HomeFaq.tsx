import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { textLinkClass } from "@/modules/homepage/components/cta";

// The three questions a WO weighing ElProof asks first; the rest are on the FAQ page (FaqPage.tsx). Wording follows the
// glossary (usaha Anda, tim, klien). No number of days after expiry: those rules live on the Langganan screen.
const QUESTIONS = [
  {
    question: "Apakah perlu kartu kredit untuk mencoba?",
    answer:
      "Tidak. Usaha baru mendapat masa coba gratis 14 hari, tanpa kartu kredit dan tanpa tagihan otomatis. Anda baru membayar bila memutuskan lanjut.",
  },
  {
    question: "Apakah klien harus memasang aplikasi?",
    answer: "Tidak. Klien membuka Portal Klien dari tautan WhatsApp, jadi bisa langsung melihat tanpa perlu diajari.",
  },
  {
    question: "Siapa saja di tim yang bisa memakainya?",
    answer:
      "Owner, Admin, Wedding Planner, Sales, dan Keuangan, masing-masing dengan akses sesuai peran, jadi angka margin hanya dilihat orang yang Anda izinkan. Anggota tim bergabung lewat akun Google masing-masing.",
  },
];

/** A short FAQ on the Beranda: native disclosure, works without JavaScript. */
export function HomeFaq() {
  return (
    <div>
      <div className="border-t border-foreground">
        {QUESTIONS.map((item) => (
          <details key={item.question} className="group border-b border-border">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-[17px] leading-[26px] font-semibold focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown aria-hidden className="size-5 shrink-0 text-muted-foreground motion-safe:transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-[68ch] pb-5 text-[16px] leading-[26px] text-muted-foreground md:text-[17px] md:leading-[28px]">{item.answer}</p>
          </details>
        ))}
      </div>
      <Link to={ROUTE_PATHS.homepageFaq} className={`mt-4 ${textLinkClass()}`}>
        Lihat semua pertanyaan
      </Link>
    </div>
  );
}
