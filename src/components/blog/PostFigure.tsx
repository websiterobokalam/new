import { photo } from "@/content/photos";
import type { PostImage } from "@/content/blog";
import { RealPhoto } from "@/components/RealPhoto";

/**
 * A blog photo with its caption and credit. Photos come only from the photo register, so a photo
 * that needs parents' consent and doesn't have it is simply not shown.
 */
export function PostFigure({ img, priority = false, sizes = "(min-width: 1024px) 880px, 94vw", className = "" }: { img: PostImage; priority?: boolean; sizes?: string; className?: string }) {
  const ph = photo(img.photo);
  if (!ph) return null;
  return (
    <figure className={`blog-figure ${className}`}>
      <RealPhoto ph={ph} sizes={sizes} priority={priority} className="h-auto w-full rounded-2xl object-cover" />
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>{img.caption ?? ph.caption}</span>
        <span className="text-xs">Photo: Robokalam</span>
      </figcaption>
    </figure>
  );
}

/** Just the image, for cards. */
export function PostThumb({ img, className = "" }: { img?: PostImage; className?: string }) {
  const ph = img ? photo(img.photo) : null;
  if (!ph) return null;
  return <RealPhoto ph={ph} sizes="(min-width: 1024px) 400px, 92vw" className={`w-full object-cover ${className}`} />;
}
