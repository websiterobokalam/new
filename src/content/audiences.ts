/**
 * WHO WE WORK WITH
 * ----------------
 * One page per kind of partner, so each audience (and each search for it) lands
 * on a page written for them: government, CSR and corporates, private schools,
 * government schools, communities and colleges. Rendered by
 * src/app/work-with-us/[audience]/page.tsx; the hub is /work-with-us.
 *
 * Rules, as everywhere on the site: no number without the Claims Register, no
 * partner name or logo without the partner's permission, and photos only from
 * the photo register (children's photos only with parents' written consent).
 */

export type Audience = {
  slug: string;
  /** Short label for tiles and the footer. */
  label: string;
  eyebrow: string;
  title: string;
  /** The part of the title shown in the brand gradient. */
  accent: string;
  lede: string;
  /** Search title (under 58 characters; " | Robokalam" is added). */
  seoTitle: string;
  /** Meta description: who, what, where (under 170 characters). */
  description: string;
  /** One line on the hub tile. */
  tile: string;
  /** Photo register id for the hero. */
  hero: string;
  programmes: { title: string; body: string; href?: string }[];
  steps: { title: string; body: string }[];
  gets: string[];
  gallery: string[];
  faqs: { q: string; a: string }[];
  cta: { title: string; body: string; primary: { href: string; label: string }; secondary?: { href: string; label: string } };
};

const TALK = { href: "/contact", label: "Talk to our team" };

export const audiences: Audience[] = [
  {
    slug: "government",
    label: "Government",
    eyebrow: "For government departments and missions",
    title: "Technology education, delivered where",
    accent: "the state needs it.",
    lede: "Robokalam designs and runs STEM, robotics, AI and digital-skills programmes for government departments, innovation missions and public institutions in Telangana and across India.",
    seoTitle: "STEM & AI programmes for government in Telangana",
    description: "STEM, robotics, AI and digital-skills programmes for government departments and public institutions in Telangana: outreach, labs, teacher training, reports.",
    tile: "Outreach, labs, teacher training and digital-skills drives for public institutions.",
    hero: "tgic-innovation-panchayat",
    programmes: [
      { title: "Technical outreach in public institutions", body: "Hands-on robotics, coding and IoT sessions taken to government schools, colleges, polytechnics and ITIs, with every kit brought in." },
      { title: "21C STEM & AI labs", body: "Labs designed, installed and supported on campus: room plan, kits, the AADHYA platform, curriculum and a trained instructor.", href: "/21c-lab" },
      { title: "Lab on wheels", body: "Edu-Eve brings a mobile lab to institutions without a dedicated room, for two-day workshops." },
      { title: "Teacher and faculty training", body: "Practical training so teachers can run robotics, coding and AI lessons on their own, with lesson plans they keep." },
      { title: "Science days and innovation events", body: "National Science Day drives, exhibitions and student innovation showcases run with your team." },
      { title: "Digital-skills drives", body: "Sessions where young people learn, sign up for and finish verified digital-skills courses, end to end." },
    ],
    steps: [
      { title: "Scope", body: "We agree the institutions, students, outcomes and timeline with your department." },
      { title: "Plan", body: "Curriculum, kits, trainers and a session calendar, mapped to your scheme's goals." },
      { title: "Deliver", body: "Trained Robokalam staff and vetted Kalamites run the sessions on site or live." },
      { title: "Report", body: "Attendance, projects finished and photos (with consent) in a report you can file." },
    ],
    gets: ["One point of contact for the whole programme", "Curriculum mapped to the school syllabus", "Trainers trained in our child-safety rules; Kalamites pass safety checks", "Attendance and outcome reports in your format", "Photos and media only with consent"],
    gallery: ["tgic-innovation-panchayat", "science-day-warangal", "digital-skills-session-hanamkonda", "t-hub-event", "robotics-zone", "space-zone"],
    faqs: [
      { q: "Can Robokalam deliver across several districts?", a: "Yes. We plan by cluster: trained staff and vetted Kalamites deliver on site, and live online sessions reach places our trainers cannot travel to every week." },
      { q: "Do you supply the equipment?", a: "Yes. Labs, mobile labs and workshop kits are supplied, installed and maintained by us, so institutions need only a room and a timetable slot." },
      { q: "How do you report progress?", a: "Each programme has a report with sessions held, attendance, projects finished and photos where consent allows, in the format your department needs." },
      { q: "How do you keep children safe?", a: "Our trainers follow our child-safety rules, Kalamites pass safety checks before they teach, and children's photos are never published without written consent from parents." },
    ],
    cta: { title: "Planning a programme for your department?", body: "Tell us the institutions and the outcome you need. We will come back with a plan, a timeline and a budget.", primary: TALK, secondary: { href: "/child-safety", label: "Our child-safety rules" } },
  },
  {
    slug: "csr",
    label: "CSR & corporates",
    eyebrow: "For CSR teams and corporate foundations",
    title: "CSR in education that you can",
    accent: "see working.",
    lede: "Fund STEM, robotics, AI and digital-skills programmes for government schools, colleges and young people. Robokalam plans, delivers and reports, so your CSR spend turns into skills students can show.",
    seoTitle: "CSR partner for STEM and digital-skills education",
    description: "CSR partner for STEM, robotics, AI and digital skills in Telangana: labs for government schools, youth skills drives, employee volunteering, clear reports.",
    tile: "STEM labs, digital-skills drives and volunteering, with reporting you can file.",
    hero: "digital-skills-session-hanamkonda",
    programmes: [
      { title: "Labs for government schools", body: "A 21C STEM & AI lab in a school that would never otherwise have one: installed, staffed and supported.", href: "/21c-lab" },
      { title: "Digital-skills drives for youth", body: "Sessions in colleges and communities where young people sign up for, complete and earn verified badges in digital-skills courses." },
      { title: "Teacher training", body: "Train the teachers so the lab keeps running after the programme ends." },
      { title: "Student innovation fests", body: "Showcases and competitions where students present what they built, like SKOOL ENGINE, our annual student innovation fest." },
      { title: "Employee volunteering", body: "Your teams mentor students at build days and demo days, with a session plan we prepare." },
      { title: "Scholarships for learners", body: "Sponsor seats in Robokalam programmes for children and college students who could not otherwise join.", href: "/learn" },
    ],
    steps: [
      { title: "Choose a focus", body: "Schools, colleges or youth; a district or a city; the outcome you want to fund." },
      { title: "Agree the plan", body: "Beneficiaries, budget, milestones and the reporting your CSR committee needs." },
      { title: "We deliver", body: "Robokalam runs the programme on the ground with trained staff and vetted Kalamites." },
      { title: "You see it", body: "Milestone reports, consented photos and a closing report for your CSR filing." },
    ],
    gets: ["Programmes in education and skilling, planned around your CSR policy", "A named programme manager", "Milestone and closing reports with attendance and outcomes", "Consented photos and stories for your annual report", "Volunteer days for your employees"],
    gallery: ["skills-orientation-auditorium", "digital-skills-session-hanamkonda", "skills-qr-signup", "cse-aiml-session", "skillsbuild-badge-lab", "robotics-zone"],
    faqs: [
      { q: "Is Robokalam eligible to run CSR projects?", a: "We work as the implementation partner for education and skilling programmes. Share your CSR policy and we will send the registrations and documents your committee needs." },
      { q: "What does a programme cost?", a: "It depends on the number of schools or students and the format. We send a costed plan once we know the scope." },
      { q: "Can our employees take part?", a: "Yes. We plan volunteer build days and demo days where your teams mentor students, inside our child-safety rules." },
      { q: "How will we know it worked?", a: "Each programme has agreed milestones and a closing report: sessions, attendance, projects finished and verified badges or certificates where relevant." },
    ],
    cta: { title: "Let's plan your next CSR programme.", body: "Tell us where you want to make a difference. We will send a plan, a budget and a sample report.", primary: TALK, secondary: { href: "/impact", label: "How we measure impact" } },
  },
  {
    slug: "schools",
    label: "Schools",
    eyebrow: "For private and international schools",
    title: "A STEM & AI lab your school can",
    accent: "be proud of.",
    lede: "Turnkey 21C STEM & AI labs for CBSE, ICSE, state-board and international schools: the room, the kits, the platform, the curriculum, a trained instructor and showcase events for parents.",
    seoTitle: "Turnkey STEM & AI labs for private schools",
    description: "Turnkey STEM, robotics and AI labs for private and international schools in Hyderabad and Warangal: kits, AADHYA, curriculum, instructor and showcases.",
    tile: "Turnkey 21C labs, curriculum from Class 1 to 12, instructors and showcases.",
    hero: "robotics-zone",
    programmes: [
      { title: "Turnkey 21C STEM & AI lab", body: "Robotics, coding, IoT, AI and space zones, designed for your rooms and timetable.", href: "/21c-lab" },
      { title: "Curriculum, Class 1 to 12", body: "One ladder of hands-on projects, from first circuits to AI models, with lesson plans for every period." },
      { title: "AADHYA and 21cschool", body: "Our AI learning platform and school ERP to run the lab, track progress and keep parents in the loop." },
      { title: "Lab instructor and teacher training", body: "A trained instructor in the lab and practical training for your own staff." },
      { title: "Showcases and fests", body: "Science fairs, code weeks and robot challenges that parents can come and see." },
      { title: "Plan it in two minutes", body: "Tell the Lab Planner your classes and students and get a draft lab plan.", href: "/21c-lab/planner" },
    ],
    steps: [
      { title: "Turnkey demo", body: "We visit, show the kits and look at your rooms and timetable." },
      { title: "Lab plan", body: "Zones, kits, curriculum and a rollout date, in writing." },
      { title: "Set up", body: "We install the lab, train your teachers and start the timetabled periods." },
      { title: "Run and show", body: "Every class builds; parents see portfolios, certificates and showcases." },
    ],
    gets: ["A lab that is set up, staffed and maintained for you", "Curriculum for every class you choose", "Teacher training and lesson plans", "Progress reports and certificates on AADHYA", "Showcase events for parents"],
    gallery: ["camp-lab-table", "school-led-circuit", "conference-student-award", "robotics-zone", "camp-block-coding", "camp-mentor-laptop", "workshop-certificates-2019", "school-assembly-session", "coding-zone", "iot-sensor-project"],
    faqs: [
      { q: "Which boards do you support?", a: "CBSE, ICSE, state boards and international curricula. The curriculum map follows your board's syllabus." },
      { q: "How much space do we need?", a: "A single classroom is enough for most schools. The Lab Planner suggests the zones for the room you have." },
      { q: "Who teaches in the lab?", a: "A trained Robokalam instructor, working alongside your teachers, whom we also train." },
      { q: "Can parents see what their children build?", a: "Yes, through portfolios and certificates on AADHYA and showcase events at school." },
    ],
    cta: { title: "See the lab before you decide.", body: "Book a Turnkey Demo and we will bring the kits to your school.", primary: { href: "/21c-lab#demo", label: "Book Turnkey Demo" }, secondary: { href: "/21c-lab/planner", label: "Plan your lab in 2 minutes" } },
  },
  {
    slug: "government-schools",
    label: "Government schools",
    eyebrow: "For government, model and residential schools",
    title: "Every child deserves to",
    accent: "build a robot.",
    lede: "Robokalam brings hands-on robotics, coding and AI to government, model and residential schools in Telangana: workshops, labs and teacher training, funded by government schemes or CSR partners.",
    seoTitle: "Robotics and coding for government schools",
    description: "Robotics, coding and AI for government, model and residential schools in Telangana: workshops, labs, lab on wheels and teacher training, funded or CSR-backed.",
    tile: "Workshops, labs and teacher training for government and model schools.",
    hero: "space-zone",
    programmes: [
      { title: "Hands-on workshops", body: "Our trainers bring the kits and run robotics, coding and IoT workshops in the classroom, in Telugu or English." },
      { title: "STEM & AI lab", body: "A 21C lab set up in the school with kits, curriculum and support, often funded by a CSR partner.", href: "/21c-lab" },
      { title: "Lab on wheels", body: "Edu-Eve visits schools without a spare room for two-day workshops." },
      { title: "Teacher training", body: "Science and maths teachers learn to run the activities themselves, so learning continues between visits." },
      { title: "Science days and fairs", body: "National Science Day drives and science fairs where students show what they made." },
      { title: "A path for the curious", body: "Students who love building can continue in Robokalam programmes, with scholarships where a sponsor funds them.", href: "/learn" },
    ],
    steps: [
      { title: "Request", body: "A school, a mandal or a district office tells us which schools and classes." },
      { title: "Fund", body: "Through your scheme, or we match the schools with a CSR partner." },
      { title: "Teach", body: "Workshops, a lab or a lab on wheels, with teacher training alongside." },
      { title: "Share", body: "Attendance, projects and consented photos for the school and the funder." },
    ],
    gets: ["Every kit brought to the school", "Lessons in Telugu or English", "Teacher training that stays with the school", "Reports for the headmaster, the district and the funder", "Children's photos only with parents' written consent"],
    gallery: ["atl-lab-class", "space-zone", "robotics-zone", "science-day-warangal", "camp-ultrasonic-build", "iot-sensor-project"],
    faqs: [
      { q: "Is there a cost to the school?", a: "Programmes are funded through government schemes or by CSR partners, so most government schools pay nothing. We help find the funding." },
      { q: "Do you teach in Telugu?", a: "Yes. Sessions run in Telugu, English or both, whichever the class understands best." },
      { q: "We have no computer lab. Can we still take part?", a: "Yes. Robotics and electronics workshops need only tables and power, and Edu-Eve brings a mobile lab with it." },
      { q: "Can you work with a whole district?", a: "Yes. We plan by cluster and train teachers so the programme reaches more schools than our trainers visit." },
    ],
    cta: { title: "Bring robotics to your school.", body: "Headmasters, district officers and funders: tell us about your schools and we will plan the rest.", primary: TALK, secondary: { href: "/work-with-us/csr", label: "Fund a school as a CSR partner" } },
  },
  {
    slug: "communities",
    label: "Communities",
    eyebrow: "For NGOs, youth groups and local communities",
    title: "Learning that happens",
    accent: "together.",
    lede: "Meetups, open mics, build days and digital-skills sessions for young people, NGOs and neighbourhood groups in Warangal, Hyderabad and beyond. Bring your community; we bring the kits and the trainers.",
    seoTitle: "Tech meetups and skills sessions for communities",
    description: "Community tech meetups, open mics, build days and digital-skills sessions for young people, NGOs and local groups in Warangal and Hyderabad.",
    tile: "Meetups, open mics, build days and digital-skills sessions for young people.",
    hero: "warangal-open-mic",
    programmes: [
      { title: "Open mics and meetups", body: "Evenings where students, founders and builders share ideas and projects, like the Warangal Open Mic." },
      { title: "Build days", body: "Half-day sessions where anyone can wire a circuit, program a robot or build an IoT gadget." },
      { title: "Digital-skills sessions", body: "Guided sessions where young people sign up for and finish verified digital-skills courses." },
      { title: "With NGOs", body: "Programmes designed with NGOs for the children and youth they serve, like SKOOL ENGINE with Samaritans Stand Up Organization." },
      { title: "Events and fests", body: "Science days, showcases and innovation fests in your neighbourhood.", href: "/events" },
      { title: "Newsletter", body: "Hear about the next meetup, build day or event first.", href: "/newsletter" },
    ],
    steps: [
      { title: "Tell us", body: "Who your community is, how many people and what they want to learn." },
      { title: "Shape it", body: "A meetup, a build day or a series of sessions, at your venue or ours." },
      { title: "Run it", body: "Robokalam trainers and Kalamites host it, kits included." },
      { title: "Keep going", body: "Next steps for everyone who wants more: courses, internships or teaching as a Kalamite." },
    ],
    gets: ["Kits and trainers for every session", "Sessions in Telugu or English", "Certificates for participants where a course is completed", "Safe sessions for children, with our child-safety rules", "A path to courses, internships and Kalamite roles"],
    gallery: ["igniting-group", "warangal-open-mic", "thub-visit-group", "digital-skills-session-hanamkonda", "science-day-warangal", "t-hub-event", "igniting-launch"],
    faqs: [
      { q: "Who can come to a meetup?", a: "Students, young professionals, founders and anyone curious about technology. Children's sessions are separate and follow our child-safety rules." },
      { q: "Can you run a session at our NGO?", a: "Yes. We design sessions with you for the children or young people you serve, and bring the kits." },
      { q: "Do participants get a certificate?", a: "Where a session completes a course or a programme, participants get a certificate they can verify online." },
      { q: "How do we hear about the next event?", a: "Upcoming events are listed on our events page and in the newsletter." },
    ],
    cta: { title: "Host a session for your community.", body: "Tell us about your group. We will bring the kits, the trainers and the plan.", primary: TALK, secondary: { href: "/events", label: "See upcoming events" } },
  },
  {
    slug: "colleges",
    label: "Colleges",
    eyebrow: "For engineering colleges, polytechnics and universities",
    title: "From campus to",
    accent: "career-ready.",
    lede: "Industrial training, internships, digital-skills certification, faculty development and paid teaching roles for college students in Warangal, Hyderabad and across India.",
    seoTitle: "Industrial training and internships for colleges",
    description: "Industrial training, internships, digital-skills certification, faculty development and paid Kalamite roles for colleges in Warangal, Hyderabad and India.",
    tile: "Industrial training, internships, certification and paid teaching roles.",
    hero: "cse-aiml-lab-mentoring",
    programmes: [
      { title: "Industrial training", body: "Hands-on training in electronics, IoT, robotics and embedded systems for EEE, ECE, CSE and mechanical students." },
      { title: "Internships", body: "Project-based internships where students build real products with our engineering team.", href: "/internships" },
      { title: "Digital-skills certification", body: "Campus drives where students sign up for, finish and claim verified digital badges in AI, cloud and data courses." },
      { title: "Faculty development", body: "Workshops for faculty on robotics, IoT and AI, with ready-to-use lab exercises." },
      { title: "Kalamites: paid teaching", body: "Students aged 18+ teach robotics and coding to children, trained and paid by Robokalam.", href: "/kalamites" },
      { title: "Campus Ambassadors", body: "Student leaders who run clubs, events and drives on their campus.", href: "/campus-ambassadors" },
    ],
    steps: [
      { title: "Meet", body: "We meet your principal, training and placement officer or head of department." },
      { title: "Choose", body: "Training, internships, certification drives, faculty workshops or all of them." },
      { title: "Run", body: "On campus or at our centre, timed around your academic calendar." },
      { title: "Certify", body: "Certificates students can verify online, and a report for your NAAC and NBA files." },
    ],
    gets: ["Training timed to your academic calendar", "Certificates students can verify online", "Reports for your NAAC and NBA documentation", "Internship and teaching opportunities for your students", "Faculty workshops with lab exercises to keep"],
    gallery: ["ece-mou-signing", "cse-aiml-lab-mentoring", "skills-orientation-auditorium", "intern-breadboard", "cse-aiml-session", "thub-visit-group", "ece-session-auditorium", "eee-seminar-hall", "igniting-talk", "hackathon-hall"],
    faqs: [
      { q: "Which branches is industrial training for?", a: "EEE, ECE, CSE, IT and mechanical students, with projects chosen for each branch." },
      { q: "Do students get certificates?", a: "Yes. Every certificate has a code that anyone can verify online." },
      { q: "Can students earn while they study?", a: "Yes. Students aged 18 and over can apply to teach as Kalamites, part-time and paid, after training and safety checks." },
      { q: "Can we sign an MoU?", a: "Yes. We sign MoUs with colleges for training, internships and faculty development. Talk to our team to start." },
    ],
    cta: { title: "Bring Robokalam to your campus.", body: "Training and placement officers and heads of department: tell us what your students need.", primary: TALK, secondary: { href: "/kalamites", label: "Students: become a Kalamite" } },
  },
];

export const audience = (slug: string) => audiences.find((a) => a.slug === slug) ?? null;
