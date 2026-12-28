/** The first-visit guided tour for each console: what each part is for, and why. Plain data. */
import type { ConsoleKind } from "./nav";

export type TourStep = { icon: string; accent: string; title: string; body: string; where?: string };

export const TOURS: Record<ConsoleKind, TourStep[]> = {
  kalamite: [
    { icon: "sparkles", accent: "k-orange", title: "Welcome to Kalamites",
      body: "This is your Kalamite portal. Here you get ready to teach, pick up teaching work and get paid. This short tour shows you around. It takes under a minute." },
    { icon: "home", accent: "k-orange", title: "Home: your path to teaching", where: "Menu › Today › Home",
      body: "Before you teach children, you finish nine steps: a subject test, a recorded demo, checks, Kalam Academy and a shadow class. They keep children safe and show you can teach. Home shows which steps are done and what to do next." },
    { icon: "briefcase", accent: "k-blue", title: "Teach and earn", where: "Menu › Teach and earn",
      body: "Once you're live, the Gig board lists teaching work that fits you, with the pay shown before you accept. Earnings shows every rupee, line by line, and when your weekly payout arrives." },
    { icon: "trending", accent: "k-purple", title: "Grow", where: "Menu › Grow",
      body: "Growth explains your tier and how ratings work. My course lets you design and run your own course. Ambassador lets you bring classmates who'd teach well." },
    { icon: "lifebuoy", accent: "k-teal", title: "Inbox and help", where: "Menu › Inbox and help",
      body: "Messages is where parents and our team reach you. Support has help, disputes and your rights. Email lets you choose what we send you." },
    { icon: "checkCircle", accent: "k-green", title: "You're all set",
      body: "Every page has a short line under each section saying what it's for. You can open this tour again any time with \"Take the tour\" in the menu." },
  ],
  ops: [
    { icon: "gauge", accent: "k-orange", title: "Welcome to the Ops console",
      body: "This is where the Robokalam team runs everything behind the website: schools, Kalamites, quality and safety, outreach and settings. Here's a quick tour." },
    { icon: "inbox", accent: "k-orange", title: "Start on the Overview", where: "Menu › Today › Overview",
      body: "The Overview lists what's waiting for a person today, such as tickets, applications and refunds, with a count for each. Start here every day." },
    { icon: "users", accent: "k-blue", title: "Pages grouped by job", where: "The menu on the left",
      body: "Pages are grouped by the job they're for. Each has a one-line note saying what it does. A number next to a page means something is waiting there." },
    { icon: "search", accent: "k-purple", title: "Find any page fast", where: "\"Find a page\" at the top of the menu",
      body: "Type a word like \"payout\" or \"ticket\" to filter the menu and jump straight there." },
    { icon: "checkCircle", accent: "k-green", title: "You're all set",
      body: "You can open this tour again any time with \"Take the tour\" in the menu." },
  ],
};
