/**
 * PHOTO REGISTER
 * --------------
 * Every real photo on the site, with what it shows and who is in it.
 *
 * Child-safety rule (our child-safety page, and India's DPDP Act): a photo in
 * which a child can be recognised appears ONLY once Robokalam holds written
 * consent from each child's parent or guardian for this use. Until then
 * `consentConfirmed` stays false and the photo never reaches the HTML;
 * galleries simply show the other photos. To publish one, get the written
 * consent, file it, then set consentConfirmed to true with the date and who
 * holds the forms (`consentRecord`).
 *
 * Personal data visible in a photo is removed before it is added (for example,
 * the student details on the Coding Zone screen are blurred).
 */

export type Photo = {
  id: string;
  /** Base path without extension: /images/real/<id> has .webp (1600w) and -800.webp. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Who can be recognised in it. */
  people: "none" | "adults" | "children";
  consentConfirmed?: boolean;
  consentRecord?: string;
  tags: ("lab" | "robotics" | "coding" | "space" | "iot" | "events" | "schools" | "warangal" | "hyderabad" | "recognition" | "classes" | "colleges" | "csr" | "community" | "ece" | "cse" | "eee" | "internships" | "camps")[];
};

const CONSENT_2026_12 = "Parents' written consent held by Robokalam; publication confirmed by the site owner on 27 Dec 2026.";

const p = (id: string, w: number, h: number, rest: Omit<Photo, "id" | "src" | "width" | "height">): Photo => ({ id, src: `/images/real/${id}`, width: w, height: h, ...rest });

export const photos: Photo[] = [
  /* ---------- No recognisable people: always shown ---------- */
  p("robotics-zone", 1600, 900, {
    alt: "The Robotics Zone at a 21C Lab: a humanoid robot, a robot dog, drones, ASHAER L2 robotics kits and 3D-printed parts on a table, with computers behind.",
    caption: "Robotics Zone in a 21C Lab: a humanoid, a robot dog, drones and ASHAER kits.", people: "none", tags: ["lab", "robotics", "schools"],
  }),
  p("space-zone", 1600, 900, {
    alt: "The Space Zone at a 21C Lab: a model lunar lander with solar panels, a rocket, a moon lamp and a rover on a white table.",
    caption: "Space Zone: students' lander, rocket and rover models.", people: "none", tags: ["lab", "space", "schools"],
  }),
  p("coding-zone", 1600, 900, {
    alt: "The Coding Zone at a 21C Lab: an interactive display, a printer and a Coding Zone poster with Python, Java and C++.",
    caption: "Coding Zone: from Scratch to Python, Java and C++.", people: "none", tags: ["lab", "coding", "schools"],
  }),
  p("robot-soccer", 1600, 900, {
    alt: "A robot soccer pitch printed with the Robokalam logo, with three small student-built robot cars and a ball at the centre spot.",
    caption: "Robot soccer: students build, wire and drive their own cars.", people: "none", tags: ["robotics", "events", "classes"],
  }),
  p("iot-sensor-project", 1200, 1600, {
    alt: "An IoT project on a breadboard: temperature, humidity, gas, IR and light sensors wired to a blue LCD showing T:32C H:60% NORMAL.",
    caption: "An IoT weather and air-quality station, wired by hand.", people: "none", tags: ["iot", "classes"],
  }),

  /* ---------- Adults: shown ---------- */
  p("science-day-warangal", 2016, 1512, {
    alt: "The Robokalam team and college volunteers on National Science Day in Warangal, around a space-exploration display with a glowing rocket model, a lander, rovers and a moon lamp.",
    caption: "National Science Day space-STEM drive in Warangal.", people: "adults", tags: ["events", "space", "warangal"],
  }),
  p("tgic-innovation-panchayat", 1449, 2576, {
    alt: "A Robokalam founder receiving a memento at the Telangana Innovation Cell's Innovation Panchayat event.",
    caption: "At the Telangana Innovation Cell's Innovation Panchayat.", people: "adults", tags: ["recognition", "events", "hyderabad"],
  }),
  p("t-hub-event", 1024, 1280, {
    alt: "A collage from a Robokalam event at T-Hub, Hyderabad: registration desks, a robotics and 3D-printing showcase, the 21CSchool software stand and a speaker at the podium.",
    caption: "Robokalam at T-Hub, Hyderabad.", people: "adults", tags: ["events", "hyderabad"],
  }),

  /* ---------- From the team's Drive, 2025-26 (GPS-camera overlays cropped off) ---------- */
  p("ece-mou-signing", 1280, 960, {
    alt: "Robokalam's team and the Electronics and Communication Engineering faculty of an engineering college in Warangal hold up a signed memorandum of understanding in the dean's office.",
    caption: "Signing an MoU with an ECE department in Warangal.", people: "adults", tags: ["colleges", "ece", "recognition", "warangal"],
  }),
  p("cse-aiml-lab-mentoring", 1440, 740, {
    alt: "A Robokalam mentor leans over a CSE (AI and ML) student's laptop in a college computer lab while classmates follow along on their phones.",
    caption: "CSE (AI & ML): hands-on mentoring in the college lab.", people: "adults", tags: ["colleges", "cse", "coding", "warangal"],
  }),
  p("ece-session-auditorium", 1600, 1200, {
    alt: "A Robokalam trainer with a microphone talks to rows of engineering students in red auditorium seats during an ECE career and skills session.",
    caption: "An ECE session: careers in electronics, IoT and AI.", people: "adults", tags: ["colleges", "ece", "classes", "warangal"],
  }),
  p("cse-aiml-session", 1600, 672, {
    alt: "CSE (AI and ML) engineering students fill a college auditorium for a digital-skills and artificial-intelligence session run by Robokalam.",
    caption: "A full house of CSE (AI & ML) students for the AI session.", people: "adults", tags: ["colleges", "cse", "classes", "warangal"],
  }),
  p("ai-course-laptop", 1600, 828, {
    alt: "A college student, seen from behind, works through an Introduction to Artificial Intelligence course on a laptop at a classroom desk.",
    caption: "Introduction to AI, one module at a time.", people: "none", tags: ["colleges", "cse", "coding"],
  }),
  p("skills-orientation-auditorium", 1280, 960, {
    alt: "A Robokalam coordinator stands beside a digital-skills programme banner in front of a vast auditorium filled with engineering students at a women's engineering college in Hyderabad.",
    caption: "A packed auditorium for a digital-skills orientation in Hyderabad.", people: "adults", tags: ["colleges", "csr", "events", "hyderabad"],
  }),
  p("skills-qr-signup", 1280, 960, {
    alt: "Engineering students crowd around a Robokalam coordinator holding up a phone with a QR code, scanning it to sign up for a digital-skills course.",
    caption: "Scan, sign up, start: students joining the programme on the spot.", people: "adults", tags: ["colleges", "csr", "cse", "hyderabad"],
  }),
  p("skills-orientation-entrance", 960, 1126, {
    alt: "Faculty, a guest speaker and Robokalam's team stand at a college entrance beside a welcome board and a banner for a digital-skills orientation programme.",
    caption: "Orientation day at a women's engineering college.", people: "adults", tags: ["colleges", "csr", "recognition", "hyderabad"],
  }),
  p("thub-visit-group", 1600, 529, {
    alt: "A group of engineering students with their faculty give a thumbs-up inside T-Hub in Hyderabad during an industry visit.",
    caption: "Engineering students on an industry visit to T-Hub, Hyderabad.", people: "adults", tags: ["colleges", "events", "community", "hyderabad"],
  }),
  p("intern-breadboard", 1600, 2133, {
    alt: "A Robokalam summer intern concentrates on wiring an LED circuit on a breadboard, with handwritten electronics notes underneath.",
    caption: "Summer internship: first circuits on a breadboard.", people: "adults", tags: ["internships", "iot", "colleges", "warangal"],
  }),
  p("intern-mentoring", 1600, 1707, {
    alt: "A Robokalam engineer sketches a circuit for two interns at a desk next to a trainer kit in the Robokalam office.",
    caption: "Interns and an engineer working through a circuit at the trainer kit.", people: "adults", tags: ["internships", "colleges", "classes", "warangal"],
  }),
  p("eee-seminar-hall", 1600, 1056, {
    alt: "A Robokalam speaker addresses a full hall of EEE engineering students sitting at long wooden desks.",
    caption: "A full hall of EEE students for an expert talk on AI and energy.", people: "adults", tags: ["colleges", "eee", "events", "warangal"],
  }),
  p("eee-classroom-qa", 1600, 1664, {
    alt: "A Robokalam speaker answers a standing student's question in an engineering classroom while classmates turn to listen.",
    caption: "Questions from the floor, answered one by one.", people: "adults", tags: ["colleges", "eee", "classes", "warangal"],
  }),
  p("igniting-talk", 1600, 898, {
    alt: "A Robokalam speaker in a white shirt points to a packed amphitheatre of college students at an Igniting Innovation session, with the event title on the screen.",
    caption: "Igniting Innovation: a full house of college students in Hyderabad.", people: "adults", tags: ["events", "colleges", "community", "hyderabad"],
  }),
  p("igniting-launch", 1600, 1067, {
    alt: "Three Robokalam team members on stage unveil an Igniting Innovation banner in front of a screen reading Workshops and Hackathons.",
    caption: "Launching Igniting Innovation: workshops, hackathons, meetups and yatras.", people: "adults", tags: ["events", "community", "colleges"],
  }),
  p("igniting-group", 1600, 900, {
    alt: "A large group of smiling college students and Robokalam mentors pose together on a stage after an Igniting Innovation session.",
    caption: "Together after an Igniting Innovation session.", people: "adults", tags: ["events", "community", "colleges"],
  }),
  p("hackathon-hall", 1600, 981, {
    alt: "An open-air college hall full of student teams working at tables with laptops during a hackathon, with the event title on a screen.",
    caption: "Hackathon day: student teams building in an open college hall.", people: "adults", tags: ["events", "colleges", "cse", "hyderabad"],
  }),
  p("hackathon-panel", 1600, 747, {
    alt: "A speaker with a microphone addresses students from the stage while a panel of guests listens at a college hackathon.",
    caption: "The jury panel at a college hackathon.", people: "adults", tags: ["events", "colleges", "cse"],
  }),
  p("student-pitch", 1600, 1055, {
    alt: "A college student in a black dress holds a microphone and her phone as she presents her idea on stage beside a podium.",
    caption: "A student pitches her idea on stage.", people: "adults", tags: ["events", "colleges"],
  }),
  p("guest-felicitation", 1600, 708, {
    alt: "A row of guests and Robokalam team members on a stage with a blue digital backdrop, as one guest is felicitated with a shawl and a bouquet.",
    caption: "Felicitating a guest on stage at a tech community event.", people: "adults", tags: ["events", "community", "recognition"],
  }),
  p("kit-unboxed", 1600, 1147, {
    alt: "A Robokalam robotics kit unpacked on a white desk: the kit box, an Arduino board, a breadboard, sensors and jumper wires, each in its own labelled pouch.",
    caption: "Everything in the box: board, sensors and wires, ready to build.", people: "none", tags: ["robotics", "iot"],
  }),
  p("drone-propeller", 1600, 1067, {
    alt: "Close-up of a drone arm with a red propeller and a white propeller guard, resting on a Robokalam kit card on a lab desk.",
    caption: "Drone parts up close, from the Robokalam kit range.", people: "none", tags: ["robotics", "lab"],
  }),
  p("eee-industrial-training", 1600, 1201, {
    alt: "Engineering students sit in a circle on the floor with a Robokalam trainer during EEE industrial training, with a soldering station, a laptop and wired sensor boards between them.",
    caption: "EEE industrial training: soldering and sensors, sitting on the lab floor.", people: "adults", tags: ["colleges", "eee", "iot", "classes", "warangal"],
  }),
  p("skillsbuild-signup-lab", 1600, 900, {
    alt: "A college student, seen from behind, signs up for an IBM SkillsBuild account on a computer in a college lab during a digital-skills drive.",
    caption: "Signing up for the digital-skills programme in a college computer lab.", people: "none", tags: ["colleges", "csr"],
  }),
  p("skillsbuild-badge-lab", 1600, 900, {
    alt: "A Credly digital-badge dashboard open on a lab computer while a student nearby photographs a verification QR code with a phone.",
    caption: "Claiming a verified digital badge at the end of a session.", people: "none", tags: ["colleges", "csr"],
  }),
  p("digital-skills-session-hanamkonda", 1599, 828, {
    alt: "A trainer speaks to young adults seated in rows, seen from behind, under a banner reading Empowering India's youth for a digital future through the IBM SkillsBuild program, in Hanamkonda.",
    caption: "A digital-skills session for young people in Hanamkonda.", people: "adults", tags: ["csr", "community", "warangal"],
  }),
  p("warangal-open-mic", 1600, 576, {
    alt: "About forty young founders, students and Robokalam team members pose together at night on a rooftop after the Warangal Open Mic meetup, in front of the event screen.",
    caption: "Warangal Open Mic: founders, students and builders after the meetup.", people: "adults", tags: ["community", "events", "warangal"],
  }),

  /* ---------- Children: shown only with parents' written consent ---------- */
  p("school-led-circuit", 1080, 1516, {
    alt: "Schoolgirls in headscarves hold up the LED and coin-cell circuits they have just built, looking up at their instructor during a hands-on electronics session.",
    caption: "First light: each student's own LED circuit.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "iot", "classes"],
  }),
  p("camp-mentor-laptop", 1600, 716, {
    alt: "A Robokalam mentor points at a laptop screen as a student in glasses follows along, with a box of electronics parts on the desk in a creative lab.",
    caption: "One-on-one with a mentor at the Dasara camp.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "coding", "lab"],
  }),
  p("school-hall-talk", 1600, 1877, {
    alt: "Children sitting on mats in a hall decorated with tricolour flags watch a Robokalam instructor walk them through a robotics session, with a robot on the table behind.",
    caption: "A robotics session in a school hall dressed for Independence Day.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "robotics", "events"],
  }),
  p("workshop-certificates-2019", 1600, 900, {
    alt: "A crowd of children hold up their Robokalam certificates of completion after a summer workshop, with parents and mentors standing behind them in the lab.",
    caption: "Summer workshop 2019: every maker goes home with a certificate.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "recognition", "community"],
  }),
  p("workshop-prize-2019", 1600, 864, {
    alt: "A girl receives a wrapped prize from a guest in an orange shirt as Robokalam mentors look on, in front of a whiteboard in the lab.",
    caption: "A prize for one of the summer workshop's top makers.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "recognition"],
  }),
  p("school-assembly-session", 1600, 900, {
    alt: "A Robokalam instructor speaks to rows of uniformed school students sitting on the floor of a school veranda, with two teachers seated at a table beside him.",
    caption: "Talking robotics and careers with a full school assembly.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "classes"],
  }),
  p("camp-lab-table", 1600, 1201, {
    alt: "Children at a summer camp work around a big table in a Robokalam lab, wiring Arduino circuits next to Robokalam kit boxes, with a laser engraver and robots on the shelves behind them.",
    caption: "Summer camp: a table full of makers in the lab.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "lab", "robotics", "iot"],
  }),
  p("camp-block-coding", 1600, 1747, {
    alt: "A girl at a summer camp programs an Arduino with a distance sensor and an LCD screen, using block code on the computer in front of her.",
    caption: "Block code on screen, a real sensor in her hands.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "coding", "iot"],
  }),
  p("camp-pir-alarm", 1600, 1769, {
    alt: "A young girl wires a motion-sensor alarm with an Arduino and a buzzer on top of her handwritten project notes, with kit shelves behind her.",
    caption: "Building a motion alarm, step by step from her own notes.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "iot", "classes"],
  }),
  p("camp-ultrasonic-build", 1600, 1449, {
    alt: "A boy wires an ultrasonic sensor on a breadboard connected to an Arduino and a laptop at a desk in the Robokalam lab.",
    caption: "Wiring an ultrasonic sensor to an Arduino.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["camps", "iot", "coding"],
  }),
  p("conference-student-award", 1600, 992, {
    alt: "School students in uniform stand on stage with Robokalam's team and education leaders, receiving a certificate and award at an education conference in Hyderabad.",
    caption: "School students recognised on stage at an education conference in Hyderabad.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "recognition", "events", "hyderabad"],
  }),
  p("atl-lab-class", 1600, 984, {
    alt: "Students in uniform sit with notebooks in a brightly painted school innovation lab during a Robokalam session at a residential school near Warangal.",
    caption: "A Robokalam session in a school innovation lab near Warangal.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "classes", "lab", "warangal"],
  }),
  p("kids-building-1", 1280, 854, {
    alt: "Young students in school uniform sitting on the floor, building a robot car chassis together.",
    caption: "Building a robot car together.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["classes", "robotics", "schools"],
  }),
  p("kids-building-2", 1280, 854, {
    alt: "Students fixing two yellow motors onto a robot chassis while a classmate holds it steady.",
    caption: "Two motors, one team.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["classes", "robotics"],
  }),
  p("classroom-ldr", 960, 1280, {
    alt: "A student drawing a light-dependent resistor (LDR) circuit on an interactive classroom display while classmates watch.",
    caption: "A student explains an LDR circuit to the class.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["classes", "schools"],
  }),
  p("robot-demo-kids", 2576, 1718, {
    alt: "A Robokalam trainer shows a group of young girls a humanoid robot in the Robotics Zone.",
    caption: "Meeting the humanoid in the Robotics Zone.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["lab", "robotics", "events"],
  }),
  p("kid-robodog", 2576, 1718, {
    alt: "A young girl kneels on a robot arena mat, guiding a robot dog.",
    caption: "Guiding the robot dog across the arena.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["robotics", "events"],
  }),
  p("assembly-talk", 2576, 1718, {
    alt: "A Robokalam founder speaks to a hall full of school students in uniform, sitting on the floor.",
    caption: "A talk on technology careers for senior students.", people: "children", consentConfirmed: true, consentRecord: CONSENT_2026_12, tags: ["schools", "events"],
  }),
];

/** Shown only if no child can be recognised, or the parents' written consent is on file. */
export const isPublishable = (ph: Photo) => ph.people !== "children" || ph.consentConfirmed === true;

export function publicPhotos(tag?: Photo["tags"][number]) {
  return photos.filter((ph) => isPublishable(ph) && (!tag || ph.tags.includes(tag)));
}

export function photo(id: string) {
  const ph = photos.find((x) => x.id === id);
  return ph && isPublishable(ph) ? ph : null;
}
