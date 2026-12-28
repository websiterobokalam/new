/**
 * Photos by other people, used in blog posts under an open licence (for example Creative Commons
 * on Wikimedia Commons). Each one must be credited with its author, licence and source wherever it
 * is shown, which PostFigure does. Only openly licensed photos go here: a news outlet's photo
 * needs their written permission, not just a credit. No photos of identifiable children.
 * Files are resized copies in public/images/media: <src>.webp (1600 wide) and <src>-800.webp.
 */
export type MediaPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** The file's page, where its licence is stated. */
  sourceUrl: string;
  sourceName: string;
};

export const mediaPhotos: MediaPhoto[] = [];

export const mediaPhoto = (id: string) => mediaPhotos.find((m) => m.id === id) ?? null;
