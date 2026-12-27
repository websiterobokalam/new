import type { Metadata } from "next";
import Link from "next/link";
import { PhotoGallery } from "@/components/PhotoGallery";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { SITE, OG_IMAGES } from "@/lib/site";
import { publicPhotos, photo } from "@/content/photos";
import { GallerySpotlight, type Spot } from "@/components/GallerySpotlight";

export const metadata: Metadata = {
  title: "Gallery: ECE and CSE colleges, labs and community",
  description: "Photos from Robokalam's ECE and CSE college sessions, 21C STEM & AI labs, skills drives and community meetups in Warangal and Hyderabad.",
  alternates: { canonical: "/gallery" },
  openGraph: { type: "website", url: "/gallery", title: "Robokalam gallery", images: OG_IMAGES },
};

/** Lead with engineering colleges (ECE and CSE), then labs, community and recognition. */
const LEAD = ["ece-mou-signing", "cse-aiml-lab-mentoring", "camp-lab-table", "robotics-zone", "ece-session-auditorium", "cse-aiml-session", "igniting-talk", "warangal-open-mic", "tgic-innovation-panchayat", "digital-skills-session-hanamkonda", "skills-orientation-auditorium", "camp-block-coding", "school-led-circuit", "workshop-certificates-2019", "ai-course-laptop", "intern-breadboard", "conference-student-award", "thub-visit-group", "hackathon-hall", "camp-mentor-laptop", "igniting-group", "space-zone", "skills-qr-signup", "eee-seminar-hall", "intern-mentoring", "eee-industrial-training", "igniting-launch", "kit-unboxed", "hackathon-panel", "guest-felicitation", "student-pitch", "school-hall-talk", "school-assembly-session", "workshop-prize-2019", "drone-propeller"];
const SPOTS: { tag: string; kicker: string; title: string; body: string; photo: string }[] = [
  { tag: "ece", kicker: "ECE", title: "Electronics & Communication", body: "An MoU with an ECE department, career talks, and training in electronics, IoT and embedded systems.", photo: "ece-session-auditorium" },
  { tag: "cse", kicker: "CSE · AI & ML", title: "Computer Science & AI", body: "Hands-on AI and digital-skills sessions, with mentors at the students' laptops in the lab.", photo: "cse-aiml-lab-mentoring" },
  { tag: "camps", kicker: "Summer camp", title: "Young makers", body: "Children wiring sensors, coding Arduinos and building projects of their own in our labs.", photo: "camp-lab-table" },
  { tag: "lab", kicker: "21C Labs", title: "Labs built for making", body: "Robotics, Space and Coding Zones, with humanoids, drones and kits that students actually use.", photo: "robotics-zone" },
  { tag: "community", kicker: "Community", title: "Meetups & skills drives", body: "Open mics, build days and digital-skills sessions for young people across Warangal.", photo: "warangal-open-mic" },
  { tag: "recognition", kicker: "Recognition", title: "Partnerships & milestones", body: "Moments with innovation councils, colleges and partners who back the work.", photo: "tgic-innovation-panchayat" },
];

export default function GalleryPage() {
  const photos = publicPhotos();
  const ids = [...LEAD.filter((id) => photo(id)), ...photos.map((p) => p.id).filter((id) => !LEAD.includes(id))];
  const spots: Spot[] = SPOTS.flatMap((s) => {
    const ph = photo(s.photo);
    const count = photos.filter((p) => (p.tags as string[]).includes(s.tag)).length;
    return ph && count >= 2 ? [{ tag: s.tag, kicker: s.kicker, title: s.title, body: s.body, count, src: ph.src, alt: ph.alt }] : [];
  });
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Robokalam gallery",
          url: `${SITE.url}/gallery`,
          image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: `${SITE.url}${p.src}.webp`, caption: p.caption, width: p.width, height: p.height })),
        }}
      />
      <section className="relative overflow-hidden pb-6 pt-12 sm:pt-16">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(45% 60% at 90% 0%, rgba(107,191,186,.16), transparent 70%), radial-gradient(35% 50% at 0% 30%, rgba(47,127,158,.10), transparent 70%)" }} />
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="eyebrow">Gallery</p>
              <h1 className="display-xl mt-3">From <span className="grad-text">ECE and CSE</span> labs to the community.</h1>
              <p className="lede mt-4">Engineering colleges, 21C Labs, skills drives and meetups across Warangal and Hyderabad. Pick a theme, or tap any photo to see it full size.</p>
            </div>
            <p className="text-sm font-semibold text-muted"><span className="text-3xl font-extrabold text-heading">{photos.length}</span> photos · updated as we go</p>
          </div>
          <div className="mt-10"><GallerySpotlight spots={spots} /></div>
        </div>
      </section>
      <div className="[&_.photo-gallery]:pt-8">
        <PhotoGallery id="photos" urlFilter pin={["ece", "cse", "camps", "colleges", "internships", "lab", "community", "events"]} ids={ids} eyebrow="All photos" title="Everything we can share." lede="Photos of children appear only with their parents' written consent." />
      </div>
      <section className="pb-20">
        <div className="wrap flex flex-wrap gap-3">
          <Link href="/work-with-us/colleges" className="btn btn-primary">Robokalam for colleges</Link>
          <Link href="/21c-lab" className="btn btn-ghost">See the 21C Lab</Link>
          <Link href="/work-with-us" className="btn btn-ghost">Who we work with</Link>
        </div>
      </section>
    </>
  );
}
