import { cn } from "@/shared/lib/cn";

/** One photo as the build makes it: AVIF and WebP srcsets of the same widths, the intrinsic size, and the scene-only alt. */
export interface PhotoSource {
  avif: string;
  webp: string;
  /** Plain URL of the largest WebP, for a browser that reads neither srcset. */
  fallback: string;
  /** Intrinsic size of the source image: keeps the box from jumping while the file loads. */
  width: number;
  height: number;
  alt: string;
}

interface PhotoProps {
  photo: PhotoSource;
  /** The `sizes` attribute: how wide the photo is drawn at each breakpoint. */
  sizes: string;
  /** Above the fold (the page's one hero photo): loads at once, with high priority. Every other photo loads lazily. */
  priority?: boolean;
  /** Frame classes: the aspect ratio and any width. The photo fills the frame and is cropped to it. */
  className?: string;
}

/** A photo in the shared frame: softened and washed with navy by `.photo-frame` (theme/marketing.css). */
export function Photo({ photo, sizes, priority = false, className }: PhotoProps) {
  return (
    <div className={cn("photo-frame", className)}>
      <picture>
        <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
        <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
        <img
          src={photo.fallback}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </picture>
    </div>
  );
}
