import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { Container } from "@/modules/homepage/components/Container";
import { textLinkClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { COMPANY } from "@/modules/homepage/data/contact";

// Every line here is something the product or the company does today (knowledge/DESIGN-PUBLIC.md §10): the trial is the
// offer, the data lines come from the privacy policy and the data processing agreement. Plain words; the technical term
// only as a clause.
const POINTS = [
  "Coba gratis 14 hari, tanpa kartu kredit dan tanpa tagihan otomatis. Bila tidak cocok, Anda tidak membayar apa pun.",
  "Data setiap usaha disimpan terpisah, dan anggota tim hanya melihat yang sesuai perannya. Sambungannya terenkripsi (HTTPS).",
  "Di pihak ElProof, akses ke data dibatasi pada personel berwenang, dilindungi verifikasi dua langkah, dan dicatat.",
];

const LINKS = [
  { to: ROUTE_PATHS.homepagePrivacy, label: "Kebijakan privasi" },
  { to: ROUTE_PATHS.homepageDataProcessing, label: "Pemrosesan data" },
  { to: ROUTE_PATHS.homepageRefund, label: "Kebijakan pengembalian dana" },
];

/** What the owner is promised before paying anything: the trial, how data is kept, and who runs the service. */
export function Guarantee() {
  return (
    <section aria-labelledby="jaminan-judul" className="bg-card py-16 md:py-20">
      <Container className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="jaminan-judul" className={TYPE.bandTitle}>
          Coba tanpa biaya, harga jelas, data usaha Anda terjaga.
        </h2>
        <div>
          <ul>
            {POINTS.map((point) => (
              <li key={point} className="border-t-2 border-seal pt-4 pb-5 text-[17px] leading-[27px]">
                {point}
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={textLinkClass()}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] leading-[22px] text-muted-foreground">
            ElProof dijalankan oleh {COMPANY.name} ({COMPANY.brand}), Bandung.
          </p>
        </div>
      </Container>
    </section>
  );
}
