import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Mail, Clock3 } from "lucide-react";
import { ROUTE_PATHS } from "@/app/routes/route-paths";
import { photos } from "@/assets/photos";
import { Container } from "@/modules/homepage/components/Container";
import { ProofSlip } from "@/modules/homepage/components/ProofSlip";
import { ClosingCta } from "@/modules/homepage/components/home/ClosingCta";
import { textLinkClass } from "@/modules/homepage/components/cta";
import { TYPE } from "@/modules/homepage/components/typography";
import { COMPANY, CONTACT } from "@/modules/homepage/data/contact";
import { SAMPLE } from "@/modules/homepage/data/sample";
import { Photo } from "@/shared/components/ui/Photo";
import { formatCurrency } from "@/shared/lib/formatters";
import { usePageMeta } from "@/shared/hooks/usePageMeta";
import { PUBLIC_PAGES } from "@/app/routes/public-pages";

// Tentang kami says who runs ElProof and how to reach them, and nothing else (ADR-0052): no founder story, no team photo,
// no number of users. Every sentence below is a fact the product, the legal pages or the contact data already state.

const DATA_POINTS = [
  "Data setiap usaha disimpan terpisah, dan anggota tim hanya melihat yang sesuai perannya. Sambungannya terenkripsi (HTTPS).",
  "Di pihak ElProof, akses ke data dibatasi pada personel berwenang, dilindungi verifikasi dua langkah, dan dicatat.",
  "Saat langganan berakhir, data tidak dihapus otomatis. Owner dapat meminta ekspor atau penghapusan lewat halaman Kontak.",
];

// The jasmine strand is a decoration: its alt text is empty so screen readers skip it.
const JASMINE_BAND = { ...photos.melati, alt: "" };

const SLIP = SAMPLE.term("dp");

const linkClass =
  "font-semibold text-foreground underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring rounded-md";

export default function AboutPage() {
  usePageMeta(PUBLIC_PAGES.about);
  const [main, second] = CONTACT.phones;

  return (
    <>
      <section className="bg-paper py-12 md:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="max-w-[40rem]">
            <h1 className={TYPE.pageTitle}>ElProof dijalankan oleh {COMPANY.name}.</h1>
            <p className={`mt-5 max-w-[46ch] ${TYPE.lead}`}>
              Kami berkantor di Bandung dan melayani lewat WhatsApp serta email.
            </p>
          </div>
          <figure className="relative mx-auto w-full max-w-[420px] pb-10 lg:max-w-none">
            <Photo
              photo={photos.tentang}
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 420px, calc(100vw - 32px)"
              className="aspect-[4/5]"
            />
            <figcaption className="absolute bottom-0 left-4 z-10 w-[calc(100%-2rem)] sm:left-6">
              <ProofSlip title={SLIP.label} value={formatCurrency(SLIP.amount)} detail={`oleh ${SLIP.verifiedLabel}`} />
            </figcaption>
          </figure>
        </Container>
      </section>

      <section aria-labelledby="pekerjaan-judul" className="bg-card py-14 md:py-20">
        <Container>
          <div className="max-w-[44rem]">
            <h2 id="pekerjaan-judul" className={TYPE.sectionTitle}>
              Apa yang kami kerjakan
            </h2>
            <p className={`mt-5 ${TYPE.lead}`}>
              ElProof membantu wedding organizer mencatat kontrak, termin, bukti bayar, vendor, dan jadwal setiap
              pernikahan, lalu membagikan ringkasannya ke klien lewat Portal Klien.
            </p>
          </div>
          <Photo
            photo={JASMINE_BAND}
            sizes="(min-width: 1160px) 1128px, calc(100vw - 32px)"
            className="mt-10 aspect-[2/1] sm:aspect-[3/1] lg:aspect-[4/1]"
          />
        </Container>
      </section>

      <section aria-labelledby="data-judul" className="bg-paper py-14 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="data-judul" className={TYPE.sectionTitle}>
            Cara kami menjaga data
          </h2>
          <div>
            <ul className="grid gap-4">
              {DATA_POINTS.map((point) => (
                <li key={point} className={`border-t border-paper-line pt-4 first:border-t-0 first:pt-0 ${TYPE.body}`}>
                  {point}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
              <li>
                <Link to={ROUTE_PATHS.homepagePrivacy} className={textLinkClass()}>
                  Kebijakan privasi
                </Link>
              </li>
              <li>
                <Link to={ROUTE_PATHS.homepageDataProcessing} className={textLinkClass()}>
                  Pemrosesan data
                </Link>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="kontak-judul" className="bg-muted py-14 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="kontak-judul" className={TYPE.sectionTitle}>
            Hubungi kami
          </h2>
          <div>
            <ul className={`grid gap-5 ${TYPE.body}`}>
              <li className="flex items-start gap-3">
                <MessageCircle aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-[14px] leading-[20px] text-muted-foreground">WhatsApp</p>
                  <p>
                    <a href={`https://wa.me/${main.number}`} className={linkClass}>
                      {main.display}
                    </a>{" "}
                    atau{" "}
                    <a href={`https://wa.me/${second.number}`} className={linkClass}>
                      {second.display}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-[14px] leading-[20px] text-muted-foreground">Email</p>
                  <p>
                    <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                      {CONTACT.email}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-[14px] leading-[20px] text-muted-foreground">Alamat</p>
                  <p>{CONTACT.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-[14px] leading-[20px] text-muted-foreground">Jam layanan</p>
                  <p>{CONTACT.hours}</p>
                </div>
              </li>
            </ul>
            <p className="mt-8 text-[14px] leading-[22px] text-muted-foreground">Foto: Pexels dan Unsplash.</p>
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
