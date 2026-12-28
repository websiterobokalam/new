import { photo } from "@/content/photos";
import { mediaPhoto, type MediaPhoto } from "@/content/mediaPhotos";
import type { PostImage } from "@/content/blog";
import { RealPhoto } from "@/components/RealPhoto";

/** The credit line for a photo by someone else: author, licence and where it came from. */
export function MediaCredit({ m }: { m: MediaPhoto }) {
  return (
    <span className="text-xs">
      Photo: <a className="underline" href={m.sourceUrl} rel="noopener noreferrer" target="_blank">{m.author}</a>,{" "}
      <a className="underline" href={m.licenseUrl} rel="license noopener noreferrer" target="_blank">{m.license}</a>, via {m.sourceName}
    </span>
  );
}

/**
 * A blog photo with its caption and credit. Our own photos come from the photo register, so a photo
 * that needs parents' consent and doesn't have it is simply not shown. Photos by others come from
 * the media register and always carry their author, licence and source.
 */
export function PostFigure({ img, priority = false, sizes = "(min-width: 1024px) 880px, 94vw", className = "" }: { img: PostImage; priority?: boolean; sizes?: string; className?: string }) {
  const ours = photo(img.photo);
  const media = ours ? null : mediaPhoto(img.photo);
  const ph = ours ?? media;
  if (!ph) return null;
  return (
    <figure className={`blog-figure ${className}`}>
      <RealPhoto ph={ph} sizes={sizes} priority={priority} className="h-auto w-full rounded-2xl object-cover" />
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span>{img.caption ?? ph.caption}</span>
        {media ? <MediaCredit m={media} /> : <span className="text-xs">Photo: Robokalam</span>}
      </figcaption>
    </figure>
  );
}

/** Just the image, for cards. Only our own photos, because a card has no room for a credit. */
export function PostThumb({ img, className = "" }: { img?: PostImage; className?: string }) {
  const ph = img ? photo(img.photo) : null;
  if (!ph) return null;
  return <RealPhoto ph={ph} sizes="(min-width: 1024px) 400px, 92vw" className={`w-full object-cover ${className}`} />;
}
