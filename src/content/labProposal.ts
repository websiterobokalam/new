/**
 * 21C Lab for schools: content from the founders' "21C Lab" school proposal
 * (December 2026). Per-student prices are left out on purpose until the
 * founders confirm they can be published.
 */

export const labBenefits = [
  { t: "Train the Trainer", d: "Your faculty are trained on every module so they can run all programmes." },
  { t: "Train the Students", d: "Robokalam faculty also teach your students directly, module by module." },
  { t: "Project manuals", d: "Level-based project manuals that help your own teachers guide students." },
  { t: "Study materials", d: "Complete Robokalam content for every level." },
  { t: "Equipment and kits", d: "The latest components and instruments, with an advanced kit for each student to build their own projects." },
  { t: "International competition prep", d: "Training and guidance to represent your school at international robotics competitions." },
  { t: "Certification", d: "Progressive certification from Robokalam Technologies and associated organisations, based on annual tests." },
];

export const deliveryModes = [
  { t: "Monthly, 4 full days", d: "A certified trainer visits your campus four full days a month, November to March, on a schedule agreed with you." },
  { t: "Lab in school", d: "Our team sets up the lab on your campus and trains your students for full days." },
  { t: "24×7 support", d: "Online and phone support all year for teachers who have completed the Train the Trainer programme." },
];

export const labModules = [
  { t: "Basic electronics", d: "Circuits with LEDs, switches, batteries, resistors and photodiodes, turned into crafts and miniatures of real-world uses.", outcomes: ["Basic circuits", "Foundations of electricity", "Application circuits", "Circuit diagrams", "Creativity through crafts"], hours: 25 },
  { t: "Robotics", d: "The parts that drive manual robots and end effectors, with switches and speed control using a potentiometer.", outcomes: ["Assembling manual robots", "Controlling robots with switches", "End effectors and their uses", "Dynamics of robot motion"], hours: 25 },
  { t: "Game making with Scratch", d: "Programming with drag-and-drop blocks, the base for text coding and robotics in higher classes.", outcomes: ["Algorithmic thinking", "Coding basics like loops", "Game mechanics", "Geometry", "Flowcharts and analytical skills"], hours: 25 },
  { t: "Engineering", d: "Simple machines and how they work in real life, by building miniature machines.", outcomes: ["Simple machines", "Levers, pulleys, wheels and axles", "Basic mechanics", "Uses of simple machines"], hours: 25 },
];

export const classroomWay = [
  { t: "Student-driven", d: "Students lead the activity. The teacher facilitates." },
  { t: "Teams of three", d: "Each team shares collecting materials, planning who does what, and building, and members swap roles from project to project." },
  { t: "Appreciation tree", d: "The best teams earn stars on a class appreciation tree. Top teams get first preference to represent the school at events." },
  { t: "Design thinking", d: "After each book activity, students take a real-world problem through the design thinking cycle." },
  { t: "IDEA box", d: "Students drop their own invention ideas into the IDEA box kept in the lab." },
];

export const sessionPlan = [
  { min: 10, t: "Settle in", d: "A short activity or game to grab attention" },
  { min: 5, t: "Objective", d: "What we will learn today" },
  { min: 25, t: "Activity", d: "Teams build and test" },
  { min: 15, t: "Discussion", d: "What happened, and why" },
  { min: 15, t: "Application", d: "Find it in the world around you, can extend as homework" },
];

export const labRoom = {
  area: "300 to 1,000 sq ft of furnished space",
  capacity: "30 to 75 students at a time",
  items: [
    ["Desktops or laptops (Core i3, 4 GB RAM or better)", "At least 8"],
    ["Computer desks", "8"],
    ["Chairs", "28 to 30"],
    ["Power points (single- and three-phase)", "At least 25"],
    ["Internet connection", "At least 30 Mbps"],
    ["Projector screens", "2"],
    ["Storage cupboards with lockers", "6 ft × 4 ft"],
    ["Whiteboard or digital board", "1"],
    ["Bookshelves", "6 ft × 6 ft"],
    ["Display table", "6 ft × 4 ft"],
  ] as [string, string][],
};

export const supportTeam = {
  top: { t: "Strategic planning", d: "Steering group, expert input, challenges and support" },
  spoc: { t: "Institute SPOC + Robokalam SPOC", d: "One point of contact on each side, for direction, challenges and sign-off" },
  lead: { t: "Project in-charge", d: "Shapes the project approach, technical and project input" },
  roles: [
    { t: "Technical support manager", d: ["Training and guidance", "Faculty and student queries"] },
    { t: "Delivery manager", d: ["Hardware and software support", "Inventory supply"] },
    { t: "Activity in-charge", d: ["Scheduled classes and seminars", "Guest lectures"] },
  ],
};

export const labPlans = [
  { t: "Explorer", d: "Core robotics curriculum and lab access." },
  { t: "Innovator", d: "Everything in Explorer, plus ASHAER Science Boxes and competition preparation." },
  { t: "Visionary", d: "Everything in Innovator, plus year-round access and extended mentorship." },
];
