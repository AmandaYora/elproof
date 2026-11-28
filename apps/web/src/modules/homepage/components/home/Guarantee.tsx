import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { Container } from "@/modules/homepage/components/Container";
import { textLinkClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { COMPANY } from "@/modules/homepage/data/contact";

// Every line here is something the product or the company does today (knowledge/DESIGN-PUBLIC.md §10): the trial and the
// open prices are the offer, the data lines come from the privacy policy and the data processing agreement.
const POINTS = [
  "Coba gratis 14 hari, tanpa kartu kredit dan tanpa tagihan otomatis.",
  "Harga ditulis terbuka di halaman ini.",
  "Data dipisahkan per workspace dan per peran, dan koneksi dienkripsi dengan HTTPS.",
  "Akses internal ElProof dibatasi pada personel berwenang, dilindungi verifikasi dua langkah, dan dicatat.",
  "Saat langganan berakhir, data tidak dihapus otomatis. Owner dapat meminta ekspor atau penghapusan lewat halaman Kontak.",
  `ElProof dijalankan oleh ${COMPANY.name} (${COMPANY.brand}), Bandung.`,
];

const LINKS = [
  { to: ROUTE_PATHS.homepagePrivacy, label: "Kebijakan privasi" },
  { to: ROUTE_PATHS.homepageDataProcessing, label: "Pemrosesan data" },
  { to: ROUTE_PATHS.homepageRefund, label: "Kebijakan pengembalian dana" },
];

/** What the owner is promised before paying anything: the trial, open prices, how data is kept, and who runs the service. */
export function Guarantee() {
  return (
    <section aria-labelledby="jaminan-judul" className="bg-muted py-16 md:py-24">
      <Container className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="jaminan-judul" className={TYPE.sectionTitle}>
          Coba dulu, harga terbuka, data usaha Anda terlindungi.
        </h2>
        <div>
          <ul className="grid gap-4">
            {POINTS.map((point) => (
              <li key={point} className={`flex items-start gap-3 ${TYPE.body}`}>
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-seal-text" strokeWidth={2.6} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={textLinkClass()}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
