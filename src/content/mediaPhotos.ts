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

export const mediaPhotos: MediaPhoto[] = [
  { id: "ramappa-temple-tower", src: "/images/media/ramappa-temple-tower", width: 1600, height: 1200, alt: "The Ramappa temple at Palampet: carved stone pillars and platform, with the brick tower over the shrine behind.", caption: "The Ramappa temple at Palampet near Warangal. The tower over the shrine is the part said to be built of light bricks.", author: "Ms Sarah Welch", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:13th_century_Ramappa_temple,_Rudresvara,_Palampet_Telangana_India_-_02.jpg", sourceName: "Wikimedia Commons" },
  { id: "golconda-arcade", src: "/images/media/golconda-arcade", width: 1600, height: 1069, alt: "A long stone arcade with tall pointed arches and lattice windows at Golconda Fort, with the hilltop beyond.", caption: "Stone arches at Golconda Fort, Hyderabad. Hard, curved stone reflects sound well.", author: "Rajeshodayanchal", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:00-Golconda-Fort-Hyderabad_04.jpg", sourceName: "Wikimedia Commons" },
  { id: "hyderabad-metro-secunderabad-west", src: "/images/media/hyderabad-metro-secunderabad-west", width: 1600, height: 1200, alt: "A Hyderabad Metro train arriving at an elevated station platform, with passengers waiting behind the yellow line.", caption: "A Hyderabad Metro train arriving at Secunderabad West. CBTC decides how close it may get to the train in front.", author: "Ravi Dwivedi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Metro_train_arriving_at_Secunderabad_West_metro_station.jpg", sourceName: "Wikimedia Commons" },
  { id: "t-hub-interior", src: "/images/media/t-hub-interior", width: 1600, height: 1067, alt: "A bright meeting nook inside T-Hub, Hyderabad, with a yellow wall reading Imagine, Believe, Achieve and colourful seats.", caption: "Inside T-Hub, Hyderabad: open spaces where startup teams meet and build.", author: "Pranayraj1985", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:T-Hub_Space_8.jpg", sourceName: "Wikimedia Commons" },
  { id: "bhadrakali-lake-warangal", src: "/images/media/bhadrakali-lake-warangal", width: 1600, height: 1200, alt: "Calm grey water of Bhadrakali Lake in Warangal, with tall grass on the bank in the foreground.", caption: "Bhadrakali Lake, one of Warangal's tanks (cheruvus), holding the monsoon's rain.", author: "Adityamadhav83", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Serene_waters_of_Bhadrakali_lake_at_Warangal.jpg", sourceName: "Wikimedia Commons" },
  { id: "line-follower-robot", src: "/images/media/line-follower-robot", width: 1600, height: 1200, alt: "A small tracked robot built from a wooden frame, an Arduino-compatible board, a motor shield and wires.", caption: "A home-built line-following robot on tank treads, with a motor shield on an Arduino-compatible board.", author: "Marcmccomb", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Line_follower.jpg", sourceName: "Wikimedia Commons" },
];

export const mediaPhoto = (id: string) => mediaPhotos.find((m) => m.id === id) ?? null;
