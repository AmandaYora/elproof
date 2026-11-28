import type { ReactNode } from "react";
import { photos } from "@/assets/photos";
import { BrandMark } from "@/modules/homepage/components/BrandMark";
import { Photo, type PhotoSource } from "@/shared/components/ui/Photo";
import { useDocumentSurface } from "@/shared/hooks/useDocumentSurface";
import { cn } from "@/shared/lib/cn";
import "@/theme/heading-font";

interface AuthSplitLayoutProps {
  /** The quiet text of the navy block: an `AuthAside`. Decorative (not a heading); each page puts its own h1 in the form. */
  aside: ReactNode;
  /** The licensed photo of the block (assets/photos). Masuk and Daftar pick their own. */
  photo?: PhotoSource;
  /** An optional `ProofSlip` stuck to the photo's lower left corner (sample data only). */
  slip?: ReactNode;
  children: ReactNode;
}

/**
 * Two-panel frame for every screen before sign-in (Masuk, Daftar, Siapkan workspace, Undangan) on the public site's
 * surface (ADR-0038, ADR-0052): paper page, white form card, navy block with a licensed photo.
 *
 * Large screens: the navy block is the left 46 % and stays in view while the form scrolls. Phones: the form comes first,
 * so the keyboard never covers it, and the photo with its text follows underneath. No text sits on a photo.
 */
export function AuthSplitLayout({ aside, photo = photos.masuk, slip, children }: AuthSplitLayoutProps) {
  useDocumentSurface("marketing");
  return (
    <div className="flex min-h-screen flex-col bg-paper text-foreground lg:flex-row lg:items-start">
      <aside className="hidden bg-primary text-primary-foreground lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:flex-col lg:p-12">
        <BrandMark inverted className="self-start" />
        <figure className="relative mt-10 min-h-[240px] flex-1">
          <div className="absolute inset-0">
            <Photo photo={photo} sizes="(min-width: 1024px) 46vw, 100vw" className="h-full" />
          </div>
          {slip && <figcaption className="absolute bottom-0 left-6 z-10 translate-y-1/3">{slip}</figcaption>}
        </figure>
        <div className={cn("max-w-md", slip ? "mt-16" : "mt-10")}>{aside}</div>
      </aside>

      <main className="flex w-full flex-1 flex-col items-center px-4 py-8 sm:px-6 lg:min-h-screen lg:w-[54%] lg:flex-none lg:justify-center lg:py-12">
        <BrandMark className="mb-8 self-start sm:self-center lg:hidden" />
        <div className="w-full max-w-[440px]">{children}</div>
      </main>

      <aside className="bg-primary px-4 pt-8 pb-12 text-primary-foreground sm:px-6 lg:hidden">
        <figure className="mx-auto max-w-[560px]">
          <Photo photo={photo} sizes="(min-width: 640px) 560px, calc(100vw - 32px)" className="aspect-[16/10]" />
          {slip && <figcaption className="relative z-10 mx-3 -mt-10">{slip}</figcaption>}
        </figure>
        <div className={cn("mx-auto max-w-[560px]", slip ? "mt-8" : "mt-10")}>{aside}</div>
      </aside>
    </div>
  );
}

/** The quiet panel text: a statement in the heading face and one sentence under it. */
export function AuthAside({ title, body }: { title: string; body: string }) {
  return (
    <>
      <p className="font-heading text-[28px] leading-[34px] font-semibold text-balance lg:text-[32px] lg:leading-[38px]">{title}</p>
      <div className="mt-5 h-px w-12 bg-seal-on-primary" aria-hidden />
      <p className="mt-5 text-[16px] leading-[26px] text-on-primary-muted">{body}</p>
    </>
  );
}

/** The form surface on the right. */
export function AuthCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-paper-line bg-card p-6 sm:p-9 ${className}`}>{children}</div>;
}
