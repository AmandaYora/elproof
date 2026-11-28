import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { textLinkClass } from "@/modules/homepage/components/cta";

// The questions a WO weighing ElProof asks first. Wording follows the glossary (usaha Anda, tim, klien) and the FAQ page
// (FaqPage.tsx); change both together. No number of days after expiry: those rules live on the Langganan screen.
const QUESTIONS = [
  {
    question: "Apakah saya perlu kartu kredit untuk mencoba?",
    answer:
      "Tidak. Daftar dengan akun Google, lalu siapkan workspace usaha Anda. Workspace baru mendapat masa coba gratis 14 hari, tanpa kartu kredit dan tanpa tagihan otomatis.",
  },
  {
    question: "Apakah klien harus memasang aplikasi?",
    answer:
      "Tidak. Klien membuka Portal Klien dari tautan WhatsApp di HP. Klien hanya melihat yang Anda pilih untuk ditampilkan; selain itu mereka hanya bisa mengirim bukti transfer dan menandai selesai tugas yang Anda berikan.",
  },
  {
    question: "Siapa saja di tim saya yang bisa memakai ElProof?",
    answer:
      "Anda mengundang anggota tim dengan peran Owner, Admin, Wedding Planner, Sales, atau Keuangan. Setiap peran hanya melihat data yang menjadi haknya.",
  },
  {
    question: "Bagaimana cara membayar langganan?",
    answer:
      "Pemilik usaha membayar dari menu Langganan di WO Console: pilih paket, lalu ikuti petunjuk pembayaran di layar. Langganan aktif begitu pembayaran diterima.",
  },
  {
    question: "Bagaimana dengan data saya bila langganan berakhir?",
    answer:
      "Data yang sudah tercatat tidak dihapus otomatis. Akses ke fitur dikurangi bertahap dan pulih penuh begitu pembayaran diterima. Owner dapat meminta ekspor atau penghapusan data lewat halaman Kontak.",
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
