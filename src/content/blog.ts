/**
 * The Robokalam blog. Posts are data (mirrors the CMS "posts" collection).
 * Rules: no unverified numbers or results (Claims Register), no children's names
 * or photos without written parent consent, no earnings promises.
 */

/** A photo from the photo register (src/content/photos.ts), so consent and credit are checked in one place. */
export type PostImage = { photo: string; caption?: string };

export type PostSection = {
  h2: string;
  paras?: string[];
  bullets?: string[];
  steps?: string[];
  code?: { lang: string; text: string };
  after?: string[];
  figure?: PostImage;
  /** A boxed note: something to try, a safety rule, or a fact worth pausing on. */
  callout?: { kind: "try" | "safety" | "note"; title: string; body: string };
};

export type Post = {
  slug: string;
  title: string;
  /** A shorter title for search results (60 characters or less) when the heading is long. */
  seoTitle?: string;
  /** Meta description: 140-160 characters, says what the reader gets. */
  description: string;
  excerpt: string;
  tag: "Parents" | "Schools" | "Projects" | "Electronics" | "AI & ML" | "Kalamites" | "Safety";
  /** Local pages this post supports. */
  cities?: ("hyderabad" | "warangal")[];
  keywords: string[];
  published: string; // ISO date
  updated?: string;
  author: string;
  sections: PostSection[];
  cta: { href: string; label: string };
  cover?: PostImage;
  /** Three or four lines a busy reader can take away. */
  takeaways?: string[];
  /** Where outside facts come from, so readers can check them. */
  sources?: { label: string; href: string }[];
};

const team = "Robokalam curriculum team";

export const posts: Post[] = [
  {
    slug: "ramappa-floating-bricks-engineering-for-kids",
    title: "Ramappa's floating bricks: an 800-year-old engineering lesson from Warangal",
    seoTitle: "Ramappa's floating bricks: engineering for kids",
    description: "Why the Ramappa temple near Warangal is famous for bricks said to float, what density means, and a kitchen experiment your child can try this weekend.",
    excerpt: "Near Warangal stands a temple whose builders were said to use bricks light enough to float. It is the best way we know to explain density to a ten-year-old.",
    tag: "Projects",
    cities: ["warangal"],
    keywords: ["Ramappa temple floating bricks", "density experiment for kids", "Warangal science activity", "Kakatiya engineering", "STEM activities Warangal"],
    published: "2026-12-28",
    author: team,
    cover: { photo: "science-day-warangal", caption: "A space and STEM drive on National Science Day in Warangal. Local wonders make the best science lessons." },
    takeaways: [
      "The Ramappa temple, about 70 km from Warangal, became a UNESCO World Heritage Site in July 2021.",
      "Its roof tower is described as built from light, porous bricks, which put less weight on the structure.",
      "Whether something floats depends on density: how heavy it is for its size.",
      "Your child can test this at home with clay, sawdust, a scale and a jug of water.",
    ],
    sections: [
      { h2: "A temple that teaches physics", paras: [
        "The Ramappa temple at Palampet, also called the Kakatiya Rudreshwara temple, was built in the 13th century under the Kakatiya kings who ruled from Warangal. In July 2021 UNESCO added it to the World Heritage List.",
        "Guides and newspapers often talk about one detail: the tower over the shrine is said to be made of bricks so light that they float on water. Researchers who promoted the temple's nomination reported a density of roughly 0.85 to 0.9 grams per cubic centimetre for these bricks. Water is 1. A modern clay brick is more than twice as dense as water.",
        "We can't test the temple's bricks ourselves, and figures vary between reports. But the idea behind them is solid science, and it is a wonderful way into one of the most useful ideas in engineering.",
      ], figure: { photo: "ramappa-temple-tower" } },
      { h2: "Density, in one sentence", paras: [
        "Density is how heavy something is for its size. A cricket ball and an orange are about the same size, but the cricket ball is heavier, so it is denser. Anything less dense than water floats; anything denser sinks.",
        "That is why a huge steel ship floats and a small pebble sinks. The ship is mostly air inside, so on average it is lighter for its size than the water it pushes aside.",
      ], callout: { kind: "note", title: "Why light bricks matter", body: "A tall tower presses down on everything below it. Lighter bricks mean less weight on the walls and the ground. UNESCO's decision also credits the temple's sandbox foundation for helping the structure cope with earthquakes." } },
      { h2: "The kitchen experiment: make a lighter brick", paras: ["You need two fistfuls of clay (craft clay or garden clay), a handful of sawdust or fine rice husk, a kitchen scale, a measuring jug and water. Allow two days for drying."],
        steps: [
          "Make brick A from plain clay. Make brick B from clay mixed well with sawdust. Shape both to roughly the same size, like a matchbox.",
          "Leave both in the sun for two days until fully dry.",
          "Weigh each brick and write the number down in grams.",
          "Fill the jug to a marked line. Lower brick A in (hold it under with a toothpick if it floats) and note how far the water rises. That rise in millilitres is its volume. Repeat for brick B.",
          "Divide weight by volume for each brick. The answer is its density in grams per millilitre.",
          "Compare. Brick B should be lighter for its size. Is it under 1? Does it float?",
        ],
        after: ["Don't worry if brick B still sinks. Kakatiya builders had generations of practice. The point is that your child sees, with their own numbers, that adding air pockets makes a material lighter for its size."],
        callout: { kind: "try", title: "Make it a challenge", body: "Ask: what else could make a brick lighter? Rice husk, paper pulp, tiny pebbles of pumice? Change one thing at a time and record every result. That habit is what real engineers do." } },
      { h2: "From bricks to robots", paras: [
        "Density is everywhere in what children build with us. Drones need light frames to lift off. Robot cars need their battery low and central so they don't tip. Space models need light materials to fly.",
        "When your child later learns why a drone frame is plastic and not steel, they'll already know the answer. Weight for size. The same question the Kakatiya builders were answering.",
      ], figure: { photo: "drone-propeller" } },
      { h2: "If you visit", paras: [
        "The temple is at Palampet in Mulugu district, around 70 km from Warangal. Before you go, ask your child to predict which parts of the temple are stone and which are brick, and why. On site, look up at the tower and talk about what makes it light.",
      ] },
    ],
    sources: [
      { label: "UNESCO World Heritage List: Kakatiya Rudreshwara (Ramappa) Temple, Telangana", href: "https://whc.unesco.org/en/list/1570" },
      { label: "UNESCO: decision inscribing the temple (2021)", href: "https://whc.unesco.org/en/decisions/7931" },
      { label: "The Print: floating bricks and sandbox technology behind the UNESCO tag", href: "https://theprint.in/india/floating-bricks-sandbox-tech-engineering-skill-behind-13th-c-telangana-temples-unesco-tag/706524" },
      { label: "Telangana Today: floating bricks and sandbox technology", href: "https://telanganatoday.com/floating-bricks-sandbox-technology-bag-unesco-tag-for-ramappa-temple" },
    ],
    cta: { href: "/learn/build-session?interest=robotics", label: "Book a free build session" },
  },
  {
    slug: "golconda-clap-science-of-sound-arduino",
    title: "The Golconda clap: the science of sound, and a clap switch your child can build",
    seoTitle: "The Golconda clap: sound science and a clap switch",
    description: "Why a clap at Golconda Fort's gate is said to carry to the hilltop, how sound travels, and a step-by-step Arduino clap switch for kids in Hyderabad and beyond.",
    excerpt: "Every child who visits Golconda claps at the gate. Here's the science of why that works, and how to build a lamp that turns on when you clap.",
    tag: "Electronics",
    cities: ["hyderabad"],
    keywords: ["Golconda fort clap science", "sound science for kids", "Arduino clap switch", "sound sensor project for kids", "electronics classes Hyderabad"],
    published: "2026-12-28",
    author: team,
    cover: { photo: "camp-ultrasonic-build", caption: "Wiring an ultrasonic sensor at a Robokalam camp. Ultrasonic sensors work with sound too: sound too high for us to hear." },
    takeaways: [
      "Guides at Golconda Fort say a clap under the entrance dome can be heard at the Bala Hissar pavilion at the top.",
      "Sound is a vibration that travels through air. Domes and walls can reflect and focus it.",
      "A sound sensor turns that vibration into a signal an Arduino can read.",
      "A clap switch is a great first electronics project: one sensor, one LED, ten lines of code.",
    ],
    sections: [
      { h2: "Clap at the gate, heard at the top", paras: [
        "Golconda Fort in Hyderabad is famous for a trick every visitor tries. Stand under the dome near the main entrance and clap. Guides say the sound carries all the way to the Bala Hissar pavilion at the top of the hill, and it is often described as an old warning system.",
        "Accounts differ on the exact distance and on which arches do the work, so treat the details as a story worth checking. The science behind it is real, though, and easy to explore with a child.",
      ], figure: { photo: "golconda-arcade" } },
      { h2: "What sound actually is", paras: [
        "A clap squeezes the air between your hands. That squeeze pushes on the air next to it, which pushes on the next bit, and a wave of pressure races outwards at about 340 metres every second.",
        "When the wave hits a hard, curved surface like a dome, it bounces. A curved surface can gather the bounces and send them in one direction, the way a torch's reflector gathers light. That is why some domes and arches make sounds carry surprisingly far.",
      ], callout: { kind: "try", title: "Hear it at home", body: "Stand in a stairwell or an empty room and clap, then do the same in a room full of cushions and curtains. Ask your child why the empty room echoes. Hard surfaces reflect sound; soft ones soak it up." } },
      { h2: "Build it: a clap switch", paras: ["You need an Arduino Uno, a sound sensor module (the common kind with a small microphone and a blue screw on top), an LED with a 220 Ω resistor, and a few jumper wires."],
        steps: [
          "Connect the sensor's VCC to 5V, GND to GND and its digital output (D0 or DO) to pin 2.",
          "Connect the LED's long leg to pin 13 through the 220 Ω resistor, and its short leg to GND.",
          "Upload the code below.",
          "Clap. The LED should switch on. Clap again to switch it off.",
          "If the LED flickers by itself, turn the blue screw slowly until it only reacts to claps. That screw sets how loud a sound has to be.",
        ],
        code: { lang: "cpp", text: `const int MIC = 2;    // sound sensor digital output
const int LED = 13;
bool on = false;
unsigned long last = 0;

void setup() {
  pinMode(MIC, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  // A clap makes the sensor's output go HIGH for a moment.
  // Ignore anything within 300 ms so one clap counts once.
  if (digitalRead(MIC) == HIGH && millis() - last > 300) {
    on = !on;
    digitalWrite(LED, on);
    last = millis();
  }
}` },
        after: ["Next step: make it need two claps, close together, before it switches. Now your child is writing rules about time, which is exactly how real devices avoid false alarms."],
        figure: { photo: "kit-unboxed", caption: "A board, sensors and wires: everything a first sound project needs." } },
      { h2: "Where this leads", paras: [
        "Sound sensors lead to ultrasonic distance sensors, which send out a chirp too high for us to hear and time the echo. Robot cars use them to stop before they hit a wall. Bats and dolphins have done the same for millions of years.",
        "A trip to Golconda, a clap, and ten lines of code: that's a lesson your child won't forget.",
      ] },
    ],
    sources: [
      { label: "Incredible India: Golconda Fort", href: "https://www.incredibleindia.gov.in/en/telangana/hyderabad/golconda-fort" },
      { label: "Telangana Tourism: Golconda, centuries-old fortress of the Deccan", href: "https://telanganatourism.gov.in/blog/20-09-tourism.html" },
      { label: "Siasat: Golconda and Gol Gumbaz, marvels of acoustics", href: "https://www.siasat.com/golconda-gol-gumbaz-marvels-of-acoustics-and-architecture-2194467/" },
    ],
    cta: { href: "/learn/build-session?interest=iot", label: "Book a free build session" },
  },
  {
    slug: "hyderabad-metro-cbtc-self-stopping-robot-car",
    title: "How does a Hyderabad Metro train know when to stop? Build a robot car that does the same",
    seoTitle: "How Hyderabad Metro trains stop, and a robot car that does",
    description: "Hyderabad Metro runs on CBTC: trains report where they are and keep a safe gap. Learn the idea, then build a self-stopping Arduino robot car.",
    excerpt: "Hyderabad Metro trains constantly tell a computer where they are, and that computer keeps them a safe distance apart. A child can build the same idea into a robot car.",
    tag: "Projects",
    cities: ["hyderabad"],
    keywords: ["Hyderabad Metro CBTC explained", "robot car Arduino ultrasonic", "obstacle stopping robot", "robotics project for kids Hyderabad", "how metro trains work"],
    published: "2026-12-28",
    author: team,
    cover: { photo: "robot-soccer", caption: "Robot cars built, wired and driven by students. Add a sensor and they can stop themselves." },
    takeaways: [
      "Hyderabad Metro uses CBTC (communication-based train control), supplied by Thales.",
      "Trains keep reporting their position, and the system works out a safe distance between them.",
      "An ultrasonic sensor lets a robot car measure the gap ahead and stop by itself.",
      "The same sense-decide-act loop is behind every robot your child will ever build.",
    ],
    sections: [
      { h2: "The problem: trains can't stop quickly", paras: [
        "A loaded metro train is heavy and moving fast. It needs a long distance to stop safely, so trains must never get too close to the one in front.",
        "Older railways solved this with fixed blocks: the track is cut into sections, and only one train may be in a section at a time. Simple and safe, but it leaves a lot of empty track.",
      ] },
      { h2: "What CBTC does differently", paras: [
        "Hyderabad Metro uses communication-based train control, or CBTC. The operator, L&T Metro Rail, describes it as the first metro in India to use CBTC for full train control. The system was supplied by Thales.",
        "Each train keeps working out exactly where it is and how fast it's going, and sends that by radio to computers beside the track. Those computers tell every train how far it may safely go. The safe gap moves with the train instead of being fixed to the track, so trains can run closer together without being any less safe.",
      ], callout: { kind: "note", title: "Sense, decide, act", body: "Strip CBTC down and it's the loop every robot uses: sense where you are, decide what's safe, act on it. Then do it again, many times a second." }, figure: { photo: "hyderabad-metro-secunderabad-west" } },
      { h2: "Build it: a robot car that stops by itself", paras: ["You need a two-motor robot car chassis, an Arduino Uno, an L298N motor driver, an HC-SR04 ultrasonic sensor, a battery pack for the motors and jumper wires. Leave the jumpers on the L298N's ENA and ENB pins so both motors run at full speed."],
        steps: [
          "Mount the ultrasonic sensor at the front of the car, facing forwards.",
          "Wire the sensor: VCC to 5V, GND to GND, TRIG to pin 9, ECHO to pin 10.",
          "Wire the L298N inputs IN1 to IN4 to pins 5, 6, 7 and 8, the motors to its outputs, and the battery pack to its power input. Connect the L298N's GND to the Arduino's GND.",
          "Upload the code below, put the car on the floor and walk in front of it with a book.",
          "If a wheel turns backwards, swap that motor's two wires.",
        ],
        code: { lang: "cpp", text: `const int TRIG = 9, ECHO = 10;
const int IN1 = 5, IN2 = 6, IN3 = 7, IN4 = 8;   // L298N inputs

long distanceCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, HIGH, 30000);   // give up after 30 ms
  return t == 0 ? 999 : t / 58;          // no echo means nothing close
}

void drive(bool go) {
  digitalWrite(IN1, go); digitalWrite(IN2, LOW);
  digitalWrite(IN3, go); digitalWrite(IN4, LOW);
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  for (int p = 5; p <= 8; p++) pinMode(p, OUTPUT);
}

void loop() {
  drive(distanceCm() > 20);   // keep a 20 cm safe gap
  delay(50);
}` },
        after: ["Now ask the metro question: what if the car is going faster? It needs a bigger gap. Let your child change the 20 and test how close the car stops at different battery levels."],
        figure: { photo: "kids-building-1" } },
      { h2: "Take it further", bullets: [
        "Slow down before stopping: drive slower between 20 and 40 cm, using the ENA and ENB pins with analogWrite.",
        "Two cars, one track: put a second car in front and watch the first one follow at a safe distance.",
        "Add a buzzer that beeps faster as the gap shrinks, just like a car's parking sensor.",
      ] },
    ],
    sources: [
      { label: "L&T Metro Rail (Hyderabad): signalling and train control system", href: "https://www.ltmetro.in/about-us/project-highlights/signalling-and-train-control-system" },
      { label: "Thales: Hyderabad Metro Rail operational with Thales signalling system", href: "https://www.thalesgroup.com/en/news-centre/press-releases/hyderabad-metro-rail-operational-thales-signalling-system" },
    ],
    cta: { href: "/programs/robo-ashaers", label: "See the Robo Ashaers track" },
  },
  {
    slug: "mission-kakatiya-water-level-sensor-project",
    title: "Lessons from Warangal's tanks: build a water-level sensor with your child",
    seoTitle: "Warangal's tanks and a DIY water-level sensor",
    description: "Warangal's Kakatiya kings built tanks to store rain; Mission Kakatiya restored them. Build an Arduino sensor that measures water without touching it.",
    excerpt: "Telangana's lakes and tanks go back to the Kakatiya kings of Warangal. Measuring water is still a real engineering job, and a child can do it with one sensor.",
    tag: "Electronics",
    cities: ["warangal"],
    keywords: ["Mission Kakatiya for kids", "water level sensor Arduino", "IoT project for kids", "Warangal STEM project", "ultrasonic water level"],
    published: "2026-12-28",
    author: team,
    cover: { photo: "iot-sensor-project", caption: "A hand-wired IoT weather and air-quality station: sensors that measure the world around us." },
    takeaways: [
      "The Kakatiya kings, who ruled from Warangal, are known for building tanks to store rainwater.",
      "Telangana's Mission Kakatiya, launched in 2015, set out to restore the state's minor irrigation tanks.",
      "Knowing how much water is stored is a real engineering problem.",
      "An ultrasonic sensor can measure a water level from above, without touching the water.",
    ],
    sections: [
      { h2: "Tanks that store the rain", paras: [
        "Across Telangana you'll find cheruvus: tanks and small lakes that catch rain in the monsoon and hold it for the dry months. Many trace their idea back to the Kakatiya kings of Warangal.",
        "Over the years many tanks silted up. In 2015 the Telangana government launched Mission Kakatiya to restore minor irrigation tanks across the state, removing silt and repairing bunds and channels so they could hold more water again.",
      ], figure: { photo: "bhadrakali-lake-warangal" } },
      { h2: "Why measuring water matters", paras: [
        "To share water fairly between farms, towns and the next dry season, people need to know how much is stored. Engineers measure water levels in tanks, dams and overhead tanks on buildings, more and more often with sensors that send readings to a phone.",
        "Your child can build the core of that system on a table.",
      ], figure: { photo: "intern-breadboard", caption: "First circuits on a breadboard during a summer internship in Warangal." } },
      { h2: "Build it: a no-touch water-level sensor", paras: ["You need an Arduino Uno, an HC-SR04 ultrasonic sensor, an LED with a 220 Ω resistor, a bucket, a ruler and a stick or board to hold the sensor above the bucket."],
        steps: [
          "Fix the sensor above the empty bucket, facing straight down. Measure the distance from the sensor to the bottom of the bucket in centimetres.",
          "Wire the sensor: VCC to 5V, GND to GND, TRIG to pin 9, ECHO to pin 10. Connect the LED to pin 13 through the resistor.",
          "Put your measurement in place of 30 on the EMPTY_CM line, then upload the code.",
          "Open the Serial Monitor at 9600 baud. Pour water in slowly and watch the level rise.",
          "The LED lights when the bucket is nearly full, an overflow alarm.",
        ],
        code: { lang: "cpp", text: `const int TRIG = 9, ECHO = 10, LED = 13;
const int EMPTY_CM = 30;   // sensor to the bottom of the empty bucket
const int FULL_CM = 20;    // light the LED above this water level

long distanceCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  long level = EMPTY_CM - distanceCm();
  Serial.print("Water level: ");
  Serial.print(level);
  Serial.println(" cm");
  digitalWrite(LED, level >= FULL_CM);
  delay(1000);
}` },
        callout: { kind: "safety", title: "Keep electronics dry", body: "The sensor stays above the water and never goes in it. Keep the Arduino and wires well away from the bucket, use USB or battery power only (never mains), and do this with an adult nearby." } },
      { h2: "Take it further", bullets: [
        "Turn centimetres into litres: measure the bucket's width and work out its volume.",
        "Log a reading every hour and draw a graph of how fast water evaporates on a hot day.",
        "Swap the Arduino for an ESP8266 board and send the level to a phone. That is the Internet of Things.",
      ] },
    ],
    sources: [
      { label: "Government of Telangana: Mission Kakatiya", href: "https://missionkakatiya.cgg.gov.in/homemission" },
      { label: "National Portal of India: information on Mission Kakatiya", href: "https://www.india.gov.in/information-mission-kakatiya-telangana" },
    ],
    cta: { href: "/learn/build-session?interest=iot", label: "Book a free IoT build session" },
  },
  {
    slug: "hyderabad-maker-trail-t-hub-t-works",
    title: "A maker's trail in Hyderabad: what T-Hub and T-Works can show young builders",
    seoTitle: "A maker's trail in Hyderabad: T-Hub and T-Works",
    description: "Hyderabad is home to T-Hub for startups and T-Works, a government prototyping centre that lists students among its users. What young makers can learn from both.",
    excerpt: "Hyderabad has two places where ideas become things: T-Hub, where startups grow, and T-Works, where prototypes get made. Here's why they matter to a child who likes to build.",
    tag: "Parents",
    cities: ["hyderabad"],
    keywords: ["T-Works Hyderabad students", "T-Hub Hyderabad", "makerspace Hyderabad kids", "prototyping centre Hyderabad", "young innovators Telangana"],
    published: "2026-12-28",
    author: team,
    cover: { photo: "thub-visit-group", caption: "Engineering students on an industry visit to T-Hub, Hyderabad." },
    takeaways: [
      "T-Hub is Hyderabad's startup hub. T-Works, nearby in Raidurg, is a Telangana government prototyping centre.",
      "T-Works lists students, hobbyists, tinkerers and children among the people it's for.",
      "Its labs include 3D printing, laser cutting, electronics, PCB making, metal and wood shops.",
      "The best preparation for a place like this is a child who has already built things at home or in class.",
    ],
    sections: [
      { h2: "Two buildings, one idea", paras: [
        "In Hyderabad's tech district, two places sit close together. T-Hub is where startups get space, mentors and investors. T-Works, in Raidurg near T-Hub, is a prototyping centre set up by the Government of Telangana, where an idea can be turned into a working model.",
        "For a child who loves building, they tell a powerful story: ideas from your own city become real products, and there are people and machines here to help.",
      ], figure: { photo: "t-hub-event", caption: "Robokalam at T-Hub, Hyderabad." } },
      { h2: "What's inside T-Works", paras: ["T-Works describes its facilities as including:"],
        bullets: ["3D printing and advanced rapid prototyping", "Laser cutting and engraving", "An electronics lab and PCB fabrication", "Metal, wood and ceramic workshops", "A testing lab"],
        after: ["Its own website lists students, hobbyists, tinkerers and children among its intended users. It is meant for prototypes, not mass manufacturing."],
        callout: { kind: "note", title: "Check before you go", body: "Visiting rules, bookings and any costs can change. Check T-Works' official website or contact them before planning a visit with children." } },
      { h2: "What a young maker learns from a visit", bullets: [
        "Real products start as rough prototypes. Lots of them. Ugly first versions are normal.",
        "Different machines solve different problems: a 3D printer for shapes, a laser cutter for flat parts, a PCB for neat circuits.",
        "Builders work in teams: designers, electronics people, coders and people who test.",
        "Hyderabad is a place where things get invented, not just used.",
      ], figure: { photo: "t-hub-interior" } },
      { h2: "How to get ready", paras: [
        "Machines like these make the most sense to a child who has already built something with their own hands: a circuit that lights up, a robot that moves, a program that makes a decision. That's the first step, and it can happen at home or in a weekend class.",
        "Start small, finish things, and keep a notebook of what worked and what didn't. That's how every prototype at T-Works began too.",
      ], figure: { photo: "hackathon-hall", caption: "Hackathon day: student teams building in an open college hall in Hyderabad." } },
    ],
    sources: [
      { label: "T-Works: about T-Works (Government of Telangana)", href: "https://tworks.telangana.gov.in/about-us" },
      { label: "Business Today: Telangana launches T-Works prototyping centre", href: "https://businesstoday.in/entrepreneurship/story/telangana-govt-launches-prototyping-facility-center-t-works-in-hyderabad-372128-2023-03-03" },
    ],
    cta: { href: "/learn", label: "Find a course in Hyderabad" },
  },
  {
    slug: "what-age-should-a-child-start-robotics",
    title: "What age should a child start robotics? A guide for parents",
    seoTitle: "What age should a child start robotics?",
    description: "When children are ready for circuits, robots, coding and AI, what each age can really build, and how to pick a first robotics class in Hyderabad or Warangal.",
    excerpt: "Six is not too young, and fourteen is not too late. What matters is matching the first build to what your child can hold, read and imagine.",
    tag: "Parents",
    cities: ["hyderabad", "warangal"],
    keywords: ["what age to start robotics", "robotics for kids age 6", "robotics classes for kids Hyderabad", "robotics classes Warangal", "best age for coding classes"],
    published: "2026-11-11",
    author: team,
    cover: { photo: "robot-demo-kids" },
    sections: [
      { h2: "The short answer", paras: ["Most children are ready for hands-on electronics around age 6, simple robots around 7, real code around 8, and sensor, IoT and AI projects from about 9. Those are starting points, not deadlines. A curious 12-year-old starting from zero catches up quickly, because the first steps are the same at any age: make something light up, then make it move, then make it decide."] },
      {
        h2: "What each age can really build",
        bullets: [
          "Ages 6 to 7: circuits you can touch. LEDs, buzzers, switches and motors on a breadboard. The goal is cause and effect: I connect this, that happens.",
          "Ages 7 to 8: first robots. A car that drives, turns and stops, controlled by switches and then by simple chips. Children learn that a robot is just parts that sense, decide and move.",
          "Ages 8 to 9: blocks to code. Block-based programs first, then a first look at text code, so the robot follows the rules your child writes.",
          "Ages 9 and up: sensors, IoT and AI. Line followers, obstacle avoiders, devices that report to a phone, and simple AI models that recognise images or sounds.",
        ],
      },
      { h2: "Signs your child is ready", bullets: ["They take toys apart to see what's inside.", "They ask how things work, and aren't satisfied with \"it just does\".", "They can follow a three-step instruction and sit with one task for 30 to 40 minutes.", "They enjoy Lego, puzzles or building games."], after: ["Reading fluently is not required for the youngest groups. Good teachers show, then let children copy and change."] },
      { h2: "Mistakes to avoid", bullets: ["Starting with screens only. Young children learn faster when they hold the parts.", "Kits that are too advanced. A frustrated first month can put a child off for a year.", "Classes where children watch a demo instead of building.", "Paying for a long course before your child has tried one class."] },
      { h2: "How Robokalam matches age to track", paras: ["Our Ashaer tracks follow this path: Electro Ashaers from age 6, Robo Ashaers from 7, CODO Ashaers from 8 and Advance Ashaers from 9. Every class ends with a build, groups are small, and online classes are recorded. Classes run live online, and in schools across Hyderabad and Warangal that run our 21C lab."] },
    ],
    cta: { href: "/learn#book", label: "Book a Free Build Session" },
  },
  {
    slug: "atal-tinkering-lab-vs-stem-ai-lab-telangana",
    title: "Atal Tinkering Lab or a full STEM & AI lab? What Telangana schools should know",
    seoTitle: "Atal Tinkering Lab vs STEM & AI lab: a guide for schools",
    description: "How an Atal Tinkering Lab compares with a full STEM & AI lab for schools in Telangana: funding, curriculum, teacher training, timetable and how they fit together.",
    excerpt: "An Atal Tinkering Lab gives a school the room and the tools. What decides whether students use it every week is curriculum, teachers and a timetable.",
    tag: "Schools",
    cities: ["hyderabad", "warangal"],
    keywords: ["Atal Tinkering Lab Telangana", "ATL lab setup", "STEM lab for schools Telangana", "AI lab for schools", "robotics lab for schools Hyderabad"],
    published: "2026-11-11",
    author: team,
    cover: { photo: "atl-lab-class" },
    sections: [
      { h2: "What an Atal Tinkering Lab is", paras: ["Atal Tinkering Labs (ATLs) are a programme of the Atal Innovation Mission, NITI Aayog. Selected schools receive grant support to set up a tinkering space with electronics, robotics, 3D printing and tools, so students can build and test their own ideas. Grant amounts, eligibility and application windows are set by the Mission and change over time, so check the current guidelines on the AIM website before you plan around them."] },
      { h2: "Where schools get stuck", paras: ["Many labs end up opening mainly for visitors. The kit arrives, but there is no weekly lab period, no lesson plan for each class, and the one trained teacher moves on. The equipment is rarely the problem. Using it every week is."] },
      {
        h2: "What a full STEM & AI lab adds",
        bullets: [
          "A curriculum mapped class by class, so every section knows what it builds this term.",
          "A lab period in the timetable, with lesson plans for each period.",
          "Teacher training before students arrive, and support when something stops working.",
          "A learning platform where students follow missions and teachers track progress.",
          "Coding, IoT and AI on top of electronics and robotics, so older students keep growing.",
        ],
      },
      { h2: "They work together", paras: ["An ATL and a full STEM & AI programme are not either-or. A school with an ATL can use its existing equipment and add a curriculum, training and a platform. A school without one can start a lab now and apply for ATL support when a window opens. Either way, start from the timetable: which classes get a weekly period, and who teaches it."] },
      { h2: "Questions to ask any lab provider", steps: ["What does each class build this term, and next term?", "Who trains our teachers, and what happens when a teacher leaves?", "What support do we get after installation, and how fast?", "Can you work with the equipment we already have?", "What does the full package cost, including kits, training and the platform?"] },
    ],
    cta: { href: "/21c-lab#demo", label: "Book a Turnkey Demo" },
  },
  {
    slug: "arduino-projects-for-kids-at-home",
    title: "5 Arduino projects kids can build at home (safely, on USB power)",
    seoTitle: "5 Arduino projects kids can build at home",
    description: "Five beginner Arduino projects for kids aged 9 and up: a traffic light, reaction game, night light, distance alarm and servo dial, with parts lists and code.",
    excerpt: "An Arduino, a breadboard and a handful of parts are enough for weeks of projects. Here are five that build on each other.",
    tag: "Projects",
    keywords: ["Arduino projects for kids", "Arduino projects at home", "beginner Arduino projects", "electronics projects for kids", "robotics projects for kids"],
    published: "2026-11-10",
    author: team,
    cover: { photo: "camp-pir-alarm" },
    sections: [
      { h2: "Before you start", bullets: ["Power everything from the computer's USB port or a small battery pack. Never connect anything to mains power.", "No soldering needed: every project here uses a breadboard and jumper wires.", "Younger children should build with an adult nearby. LEDs need a resistor (220 Ω is fine) or they burn out.", "You need an Arduino Uno or compatible board, a breadboard, jumper wires, LEDs, 220 Ω resistors, a push button, a buzzer, a light sensor (LDR) with a 10 kΩ resistor, an ultrasonic sensor (HC-SR04), a small servo and a potentiometer."] },
      {
        h2: "1. Traffic light",
        paras: ["Three LEDs (red, yellow, green) on pins 8, 9 and 10, each through a 220 Ω resistor to ground. It teaches outputs, timing and sequence."],
        code: { lang: "cpp", text: "const int RED = 8, YELLOW = 9, GREEN = 10;\n\nvoid setup() {\n  pinMode(RED, OUTPUT);\n  pinMode(YELLOW, OUTPUT);\n  pinMode(GREEN, OUTPUT);\n}\n\nvoid light(int pin, int ms) {\n  digitalWrite(pin, HIGH);\n  delay(ms);\n  digitalWrite(pin, LOW);\n}\n\nvoid loop() {\n  light(GREEN, 4000);\n  light(YELLOW, 1500);\n  light(RED, 4000);\n}" },
        after: ["Challenge: add a push button for a pedestrian crossing that turns the light red sooner."],
      },
      { h2: "2. Reaction game", paras: ["One LED, one button and a buzzer. The LED turns on after a random wait, and the player presses the button as fast as they can. The Arduino prints the reaction time in milliseconds to the Serial Monitor. It teaches inputs, random numbers and measuring time with millis()."] },
      { h2: "3. Automatic night light", paras: ["A light sensor (LDR) and a 10 kΩ resistor make a voltage divider on pin A0. When the reading drops below a level you choose, an LED turns on. It teaches analog inputs and thresholds, the same idea behind street lights that switch on at dusk."] },
      { h2: "4. Parking distance alarm", paras: ["An HC-SR04 ultrasonic sensor measures distance. The closer an object gets, the faster the buzzer beeps. It teaches sensors, maths with the speed of sound, and mapping one range of numbers onto another, which is exactly how car parking sensors work."] },
      { h2: "5. Servo dial", paras: ["Turn a potentiometer and a servo motor follows it, from 0 to 180 degrees. Add a paper arrow and a printed scale and it becomes a dial that can show anything: the light level from project 3 or the distance from project 4. It teaches PWM, motors and connecting projects together."] },
      { h2: "Where to go next", paras: ["Put projects 4 and 5 on wheels with two motors and a motor driver and you have the start of an obstacle-avoiding robot. Our step-by-step line-following robot guide on this blog is the natural next build."] },
    ],
    cta: { href: "/courses?world=robotics", label: "Find a robotics course" },
  },
  {
    slug: "coding-classes-for-kids-in-warangal",
    title: "Coding for kids in Warangal: blocks, Python and what comes next",
    seoTitle: "Coding classes for kids in Warangal: a parent's guide",
    description: "A parent's guide to coding classes for kids in Warangal, Hanamkonda and Kazipet: blocks or Python, the right age, online or at school, and what to ask first.",
    excerpt: "Coding is the shared skill under robotics, IoT and AI. Here's how children in Warangal can learn it step by step, without memorising syntax they don't understand.",
    tag: "Parents",
    cities: ["warangal"],
    keywords: ["coding classes for kids Warangal", "coding for kids Hanamkonda", "Python for kids Warangal", "online coding classes Telangana", "Scratch classes Warangal"],
    published: "2026-11-10",
    author: team,
    cover: { photo: "camp-block-coding" },
    sections: [
      { h2: "Blocks first, then text", paras: ["Most children start with block-based coding, where commands snap together like puzzle pieces. It removes typing errors so children can focus on logic: sequences, loops, conditions and variables. Once those ideas click, usually around age 9 or 10, moving to text code such as Python is a small step instead of a wall."] },
      { h2: "Code that does something real", paras: ["Children stay with coding when their code moves something. A loop that makes a robot drive in a square, or a condition that turns on a light when it gets dark, teaches more than a page of exercises. That is why our coding track runs alongside robotics and electronics: the code always has a job to do."] },
      {
        h2: "What to ask before you enrol",
        bullets: [
          "Does every class end with a working program or build?",
          "How big are the groups, and are online classes recorded?",
          "Can my child learn in Telugu or English?",
          "What's the path after the first course: Python, IoT, AI?",
          "What is the full fee, including any kit, before I pay?",
        ],
      },
      { h2: "Online or at school", paras: ["Families across Warangal, Hanamkonda and Kazipet can join live online classes from home. Schools in the district that run a 21C STEM & AI lab teach the same curriculum in lab periods, so children who do both never learn the same thing twice. Classes are available in English and Telugu."] },
      { h2: "A good first step", paras: ["Our CODO Ashaers track starts from age 8, from blocks to real code, one working project at a time. If you're not sure your child is ready, a Free Build Session shows you in one class."] },
    ],
    cta: { href: "/programs/codo-ashaers", label: "See CODO Ashaers" },
  },
  {
    slug: "robotics-classes-for-kids-in-hyderabad",
    title: "Robotics classes for kids in Hyderabad: a parent's checklist",
    description: "What to look for in robotics, coding and AI classes for children in Hyderabad: age fit, real builds, vetted teachers, safety, fees and kits.",
    excerpt: "Hyderabad has no shortage of robotics classes. Here is how to tell the ones where your child builds something real from the ones that only look good in a brochure.",
    tag: "Parents",
    cities: ["hyderabad"],
    keywords: ["robotics classes for kids in Hyderabad", "coding classes Hyderabad", "STEM classes Hyderabad", "AI classes for kids Hyderabad"],
    published: "2026-11-02",
    author: team,
    cover: { photo: "kids-building-2" },
    sections: [
      { h2: "Start with your child, not the brochure", paras: ["A good robotics class matches your child's age and what they already enjoy. A six-year-old who loves taking toys apart needs circuits they can touch. A twelve-year-old who plays games all day may be ready to make one. Ask the provider which track fits your child's age and why."] },
      {
        h2: "The checklist",
        bullets: [
          "Every class ends with a build. Ask what your child will have made at the end of the first class, and at the end of the month.",
          "Small groups. Your child should get hands-on time, not watch a demo.",
          "Vetted teachers. Ask how teachers are checked: identity, background, references and a child-safety course should all be part of it.",
          "Recorded online classes, and no private chats. Contact should stay on the provider's platform.",
          "The full fee before you pay, including the kit and GST. Walk away from loans, financing or multi-year lock-ins.",
          "A published refund policy you can use yourself.",
          "A clear path forward: from circuits to robots to code to AI, not the same course repackaged.",
        ],
      },
      { h2: "Online, at school, or both?", paras: ["Across Hyderabad, from Hitec City and Gachibowli to Secunderabad, Kukatpally and LB Nagar, traffic makes online classes the easiest option for most families. Live online classes work well for robotics when the kit is at home and the group is small. If your child's school runs a 21C STEM & AI lab, in-school periods and online classes can follow the same curriculum, so nothing is learnt twice."] },
      { h2: "Try before you commit", paras: ["The best test is one real class. Robokalam's Free Build Session puts your child in a small live session with a vetted educator, and they finish one build. You get plain feedback and a suggested next step with the full fee shown. If it's not right, you've lost nothing."] },
    ],
    cta: { href: "/learn#book", label: "Book a Free Build Session" },
  },
  {
    slug: "stem-ai-lab-for-schools-in-warangal",
    title: "Setting up a STEM & AI lab in a Warangal school: a practical plan",
    description: "A step-by-step plan for schools in Warangal, Hanamkonda and Kazipet setting up a robotics, STEM and AI lab: room, kits, curriculum, teachers and timetable.",
    excerpt: "A lab is more than a room of kits. This is the plan we walk schools through, from the first conversation to the first lab period.",
    tag: "Schools",
    cities: ["warangal"],
    keywords: ["STEM lab for schools in Warangal", "robotics lab Warangal", "AI lab for schools Telangana", "ATL lab Warangal"],
    published: "2026-10-28",
    author: team,
    cover: { photo: "robotics-zone" },
    sections: [
      { h2: "Begin with the timetable", paras: ["Most labs that fail do so because there is no lab period. Before choosing kits, decide which classes get a weekly period and who teaches it. A lab that is used every week by every section is worth far more than an impressive one that opens for visitors."] },
      {
        h2: "The plan, step by step",
        steps: [
          "Share your board, classes, student numbers and the room you have. Our Lab Planner suggests a package in a few minutes.",
          "Agree the curriculum by class: electronics and robotics for younger students, code, IoT and AI as they grow.",
          "Prepare the room: power points at every table, storage, a projector and stable internet for the AADHYA platform.",
          "Install kits and devices, then train your teachers on the first term's lessons before students arrive.",
          "Run the first lab periods with support, and review after the first month.",
        ],
      },
      { h2: "Teachers come first", paras: ["Teachers who feel unsure about new kit quietly stop using it. Training, lesson plans for every period, and someone to call when a sensor stops working keep the lab running. Ask any provider exactly what support looks like after installation, in writing."] },
      { h2: "Schools across Warangal district", paras: ["We work with schools in Warangal, Hanamkonda, Kazipet and the surrounding district. Planning, teacher training and the AADHYA platform work fully online, and installation and in-school sessions are arranged with each school. Classes are available in English and Telugu."] },
    ],
    cta: { href: "/21c-lab#demo", label: "Book a Turnkey Demo" },
  },
  {
    slug: "build-a-line-following-robot",
    title: "Build a line-following robot: parts, wiring and code",
    description: "A beginner's guide to building a line-following robot with an Arduino, two IR sensors and a motor driver. Parts list, wiring and complete code.",
    excerpt: "The line follower is the classic first autonomous robot. Two sensors, two motors and about thirty lines of code.",
    tag: "Projects",
    keywords: ["line following robot", "Arduino line follower code", "robotics project for students"],
    published: "2026-10-20",
    author: team,
    cover: { photo: "camp-lab-table" },
    sections: [
      { h2: "How it works", paras: ["Two infrared sensors look down at the floor. A black line reflects less infrared light than the white floor around it. If the left sensor sees the line, the robot is drifting right, so it turns left. If the right sensor sees it, it turns right. If neither does, it drives straight."], figure: { photo: "line-follower-robot" } },
      { h2: "Parts", bullets: ["An Arduino Uno or RK Brain board", "2 IR sensor modules", "L298N motor driver", "2 geared DC motors with wheels, plus a caster wheel", "A chassis, a battery pack (7.4V) and jumper wires", "Black electrical tape for the track"] },
      { h2: "Wiring", bullets: ["Left sensor OUT to pin 2, right sensor OUT to pin 3. Sensor VCC to 5V, GND to GND.", "Motor driver IN1 to IN4 to pins 5, 6, 9 and 10.", "Battery to the driver's 12V input; driver 5V out to the Arduino's 5V; join all grounds."], after: ["Always connect grounds together, and check the polarity before switching on."] },
      {
        h2: "Code",
        code: {
          lang: "cpp",
          text: `const int L = 2, R = 3;          // IR sensors: LOW = line seen (most modules)
const int M[] = {5, 6, 9, 10};   // motor driver IN1..IN4

void drive(int a, int b, int c, int d) {
  digitalWrite(M[0], a); digitalWrite(M[1], b);
  digitalWrite(M[2], c); digitalWrite(M[3], d);
}

void setup() {
  pinMode(L, INPUT); pinMode(R, INPUT);
  for (int p : M) pinMode(p, OUTPUT);
}

void loop() {
  bool left = digitalRead(L) == LOW, right = digitalRead(R) == LOW;
  if (left && !right)      drive(0, 0, 1, 0);  // turn left
  else if (right && !left) drive(1, 0, 0, 0);  // turn right
  else if (!left && !right) drive(1, 0, 1, 0); // straight
  else                     drive(0, 0, 0, 0);  // both on line: stop
}`,
        },
      },
      { h2: "When it doesn't work", bullets: ["It spins in circles: swap the wires of one motor.", "It ignores the line: turn the sensor's potentiometer until its LED changes over the tape.", "It overshoots corners: slow it down with PWM (analogWrite) or make the curves gentler."], after: ["Debugging is the real lesson. Every fix teaches something about sensors, motors or logic."] },
    ],
    cta: { href: "/programs/robo-ashaers", label: "Explore Robo Ashaers" },
  },
  {
    slug: "arduino-vs-raspberry-pi",
    title: "Arduino or Raspberry Pi: choosing your first board",
    description: "A plain comparison of Arduino and Raspberry Pi for students: what each is good at, which to start with, and when to use both.",
    excerpt: "One is a microcontroller, the other is a small computer. Here's which one to pick for your first project.",
    tag: "Electronics",
    keywords: ["Arduino vs Raspberry Pi", "first electronics board for students", "microcontroller for beginners"],
    published: "2026-10-12",
    author: team,
    cover: { photo: "school-led-circuit" },
    sections: [
      { h2: "The short answer", paras: ["Start with an Arduino-style microcontroller if you want to make things move, light up or sense the world. Choose a Raspberry Pi when your project needs a screen, a camera, the internet or AI."] },
      { h2: "Arduino: a microcontroller", bullets: ["Runs one program, starts instantly, and can't be broken by a bad shutdown.", "Excellent at reading sensors and driving motors in real time.", "Programmed in a simple version of C++, or with blocks in Scratch-style tools.", "Cheap, tough and forgiving: ideal for a first robot."] },
      { h2: "Raspberry Pi: a small computer", bullets: ["Runs a full operating system, so it can browse, run Python, use a camera and connect to Wi-Fi.", "Good for computer vision, web dashboards and machine-learning projects.", "Needs a proper shutdown and more care with power."] },
      { h2: "Use both", paras: ["Many advanced projects pair them: the microcontroller handles motors and sensors, the Pi handles vision and decisions. Our Ashaer tracks follow that path: circuits and microcontrollers first, then code, IoT and AI."] },
    ],
    cta: { href: "/programs", label: "See the Ashaer tracks" },
  },
  {
    slug: "teaching-ai-to-kids-safely",
    title: "Teaching AI to kids, safely: what parents and schools should know",
    description: "How to introduce children to artificial intelligence safely: what to teach at each age, how to handle chatbots, and how to protect children's data.",
    excerpt: "Children are already using AI. The question is whether they understand it, and whether the tools they use respect them.",
    tag: "AI & ML",
    keywords: ["AI for kids", "teaching AI in schools", "AI classes for children India"],
    published: "2026-10-05",
    author: team,
    cover: { photo: "ai-course-laptop" },
    sections: [
      { h2: "Teach how it works, not just how to use it", paras: ["A child who has trained a simple model to tell apples from bananas understands something no amount of chatbot use will teach: AI learns from examples, and it is only as good, and as fair, as those examples."] },
      { h2: "By age", bullets: ["6 to 8: sorting, patterns and rules. Unplugged games that show how a machine follows instructions.", "9 to 12: train simple image and sound models, and see where they go wrong.", "13+: Python, datasets, and building small AI projects that solve a real problem."] },
      { h2: "Chatbots and generative AI", bullets: ["Use them together at first, and talk about answers that are confidently wrong.", "Never share full names, school, address or photos with a chatbot.", "Treat AI output as a draft to check, not an answer to copy."] },
      { h2: "Protect children's data", paras: ["Under India's Digital Personal Data Protection Act, platforms need a parent's verifiable consent to process a child's data, and must not track children or target them with ads. Ask any AI tool or class provider how they meet that. At Robokalam, AADHYA is built so children's work stays private by default."] },
    ],
    cta: { href: "/learn", label: "See AI classes for learners" },
  },
  {
    slug: "earn-while-you-study-teaching-tech-hyderabad-warangal",
    title: "Earn while you study: teaching tech as a college student in Hyderabad and Warangal",
    seoTitle: "Teach tech part-time as a college student in Hyderabad & Warangal",
    description: "How college students in Hyderabad and Warangal can teach robotics, coding and AI part-time as Kalamites: who can apply, training, safety rules and pay.",
    excerpt: "If you're an engineering, degree or master's student who loves building, teaching it is the fastest way to get better, and you get paid for it.",
    tag: "Kalamites",
    cities: ["hyderabad", "warangal"],
    keywords: ["part time teaching jobs for college students Hyderabad", "robotics trainer jobs Warangal", "Kalamite Robokalam"],
    published: "2026-09-29",
    author: team,
    cover: { photo: "intern-mentoring" },
    sections: [
      { h2: "Who can apply", paras: ["College students aged 18 and over in engineering, degree and master's programmes, from Hyderabad, Warangal, anywhere in India or abroad. If you can build it and explain it, you can teach it."] },
      { h2: "How it works", steps: ["Apply with your phone and college email or ID.", "Take a subject test and record a short demo lesson.", "Pass identity and background checks and give references.", "Complete Kalam Academy, including a mandatory child-safety and POCSO course. Training hours are paid.", "Shadow a class, co-teach a class (both paid), then accept the gigs you want."] },
      { h2: "Pay, plainly", paras: ["Every gig shows the pay, duration and subject before you accept, and declining costs you nothing. Payouts are weekly with every deduction listed. Earnings examples on our site are estimates, not promises."] },
      { h2: "The rules that protect children, and you", bullets: ["All contact stays on Robokalam. No personal numbers or social media.", "Every online class is recorded. No home visits, ever.", "In-person gigs only at a partner school or centre with a responsible adult present."] },
    ],
    cta: { href: "/kalamites/apply", label: "Become a Kalamite" },
  },
  {
    slug: "childrens-data-dpdp-act-parents-guide",
    title: "Your child's data and the DPDP Act: a parent's guide to EdTech",
    description: "What India's Digital Personal Data Protection Act means for parents choosing online classes and learning apps for their children, and the questions to ask.",
    excerpt: "Five questions to ask any learning app or online class before you hand over your child's details.",
    tag: "Safety",
    keywords: ["DPDP Act children's data", "EdTech privacy India", "parental consent online classes"],
    published: "2026-09-20",
    author: team,
    cover: { photo: "coding-zone" },
    sections: [
      { h2: "What the law says", paras: ["India's Digital Personal Data Protection Act, 2023 treats anyone under 18 as a child. Platforms must get a parent's verifiable consent before processing a child's personal data, and must not track children, monitor their behaviour, or target ads at them."] },
      { h2: "Five questions to ask", steps: ["What do you collect about my child, and why?", "How do I give, and withdraw, consent?", "Are classes recorded, and who can see the recordings?", "Can my child be contacted privately by a teacher? (The answer should be no.)", "How do I download or delete my child's data?"] },
      { h2: "How Robokalam answers them", paras: ["Our privacy notice lists what we collect and why. Parents give consent per purpose and can withdraw it in their account. Classes are recorded and stay on the platform. Parents can download everything we hold, or delete it, at any time."] },
    ],
    cta: { href: "/privacy", label: "Read our privacy notice" },
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const sortedPosts = () => [...posts].sort((a, b) => b.published.localeCompare(a.published));

export function readingMinutes(p: Post) {
  const words = p.sections.flatMap((s) => [s.h2, ...(s.paras ?? []), ...(s.bullets ?? []), ...(s.steps ?? []), ...(s.after ?? []), s.code?.text ?? "", s.callout?.body ?? ""]).join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const fmtDate = (iso: string) => new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
