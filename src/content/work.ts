import type { LensId } from "./profile";

export interface Case {
  slug: string;
  lens: LensId;
  where: string;
  title: string;
  subject: string;
  summary: string;
  metric: { value: string; label: string };
  meta: [string, string][];
  situation: string;
  question: string;
  steps: string[];
  choicesTitle: string;
  choices: { title: string; why: string }[];
  results: { value: string; label: string }[];
  lesson: string;
  next: string;
  quote: { text: string; by: string; from: string };
  image: { src: string; width: number; height: number; alt: string; caption: string };
  video?: string;
  note?: string;
}

export const cases: Case[] = [
  {
    slug: "route-re-engineering",
    lens: "founder",
    where: "PepsiCo Global Business Services, 2026",
    title: "Route Re-engineering Process Automation",
    subject: "Replacing a 62-field spreadsheet with one automated workflow",
    summary: "Several teams entered the same details into one manual sheet. I led the implementation of the workflow that replaced it.",
    metric: { value: "5 FTEs", label: "of capacity released" },
    meta: [
      ["My role", "Led implementation: requirements, testing and rollout"],
      ["Built by", "A third-party IT team, in Power Automate"],
      ["Used by", "HR, managers and pay teams in a North America process"],
    ],
    situation:
      "When a North America field team was reorganised, each person's job, schedule, manager and pay details had to be entered again. It all ran through one Excel sheet, 62 fields wide. Several stakeholders filled it in, and much of what they typed was already held somewhere else.",
    question: "What should a person still have to type, and what should the system already know?",
    steps: [
      "Measured the manual effort and the error rate in each cycle, so the case for change rested on numbers.",
      "Set out the requirements: what the system could look up, what needed a person, and which rules always had to hold.",
      "Worked with the IT team through the build, turning day-to-day exceptions into rules the form could apply.",
      "Tested it with the people who would use it, before anyone had to depend on it.",
      "Took it live across the process, with new operating procedures so it didn't rely on a few experienced people.",
    ],
    choicesTitle: "What the design does, and why it matters",
    choices: [
      { title: "Start with the ID", why: "Enter an employee ID and the name, job title, status and contact details arrive on their own. Nobody retypes what HR already holds." },
      { title: "Catch mistakes at the door", why: "The form checks entries against the rules for that job. A wrong combination gets flagged while the person who made it is still there." },
      { title: "Let the calendar say no", why: "Each period has a cut-off. After it, submitting switches off, so nobody has to police late changes." },
      { title: "Show one status", why: "Everyone on a request can see where it stands, which takes away a reason to chase." },
    ],
    results: [
      { value: "62 → 39", label: "fields on the form, and some of the 39 fill themselves" },
      { value: "5 FTEs", label: "of capacity released for other work" },
      { value: "1", label: "place to submit, correct and track a request" },
    ],
    lesson: "More than a third of that form didn't need to exist. Asking what each field is for costs far less than automating all of them.",
    next: "Track which of the 39 fields still get corrected most, and take the next ones out on evidence.",
    quote: {
      text: "There is surely nothing quite so useless as doing with great efficiency what should not be done at all.",
      by: "Peter Drucker",
      from: "Harvard Business Review, 1963",
    },
    image: { src: "/photo/team-room.webp", width: 1600, height: 802, alt: "Four colleagues working on laptops around a meeting table at PepsiCo", caption: "The team room at PepsiCo. Screen blurred on purpose." },
    note: "Described in general terms. Internal names, screens and rules are left out.",
  },
  {
    slug: "war-of-wits-case-competition",
    lens: "hrbp",
    where: "Case competition, XLRI Jamshedpur, 2026",
    title: "War of Wits, HR Case Competition",
    subject: "Why a score that made people faster was making the company poorer",
    summary: "A productivity score made warehouse pickers 21% faster. We showed the board it was losing money, and why new joiners were leaving.",
    metric: { value: "−₹10.25L", label: "a month, the score's real effect" },
    meta: [
      ["My role", "One of a team of four"],
      ["Format", "National HR case competition, on a fictional company"],
      ["Finish", "Top finalist among 4,150+"],
    ],
    situation:
      "A quick-commerce company ranked its pickers with a live speed score. Picks per hour rose from 38 to 46, and leaders wanted it in 12 more stores. Over the same period order accuracy fell from 97% to 94%, complaints rose by two-thirds, and monthly leavers went from 60 to 110.",
    question: "Should the board scale the score, redesign it or drop it?",
    steps: [
      "Put a rupee value on every effect: the extra orders, the bigger incentives, the complaints and the leavers.",
      "Split attrition by tenure. New joiners were 40% of pickers but 64% of the extra leavers.",
      "Traced the loop: raw speed set the rank, a low rank cost shifts, and new people left before they had learned the job.",
      "Redesigned the score so speed only counts once accuracy and safety are met.",
      "Set a 90-day pilot in two stores, with the numbers that would earn a rollout agreed up front.",
    ],
    choicesTitle: "What we recommended, and why",
    choices: [
      { title: "Don't scale it", why: "At 17 stores the same design would lose about ₹4.2 crore a year." },
      { title: "Don't scrap it either", why: "The 21% speed gain was real. Throwing it away would waste the one part that worked." },
      { title: "Protect the first 60 days", why: "New joiners get a learning period and private scores, because they were the ones the ranking pushed out." },
      { title: "Coach, don't cut shifts", why: "Losing shifts meant less practice and less pay, which made slow pickers slower." },
    ],
    results: [
      { value: "−₹10.25L", label: "a month: what the score really did to the business" },
      { value: "64%", label: "of the extra leavers were new joiners" },
      { value: "90 days", label: "to prove the redesign, or stop" },
    ],
    lesson: "The dashboard showed the one number that improved. The business was in the numbers nobody had put next to it.",
    next: "Run the same test on any people metric tied to pay: what will someone stop doing to hit it?",
    quote: {
      text: "When a measure becomes a target, it ceases to be a good measure.",
      by: "Marilyn Strathern",
      from: "European Review, 1997, on Goodhart's law",
    },
    image: { src: "", width: 0, height: 0, alt: "", caption: "" },
  },
  {
    slug: "drop-shipping-project",
    lens: "gm",
    where: "D2C venture, Masters' Union, 2026",
    title: "Drop-Shipping Project",
    subject: "KabhicartKabhicash: décor, antiques and rare Pokémon cards from one stall",
    summary: "Three kinds of product, three kinds of buyer, one table. We sourced it, priced it, stocked it and sold it face to face.",
    metric: { value: "₹6.5L+", label: "in revenue" },
    meta: [
      ["My role", "Products, vendors, pricing, stock and selling"],
      ["Team", "Student-led, at Masters' Union"],
      ["Sold", "Home décor, high-end Pokémon cards, antique pieces"],
    ],
    situation:
      "The challenge was to start a consumer business and make strangers pay for something. We called ours KabhicartKabhicash: sometimes a cart, sometimes cash. Behind the name was a real shop, with vendors to deal with, stock to carry and people walking past who owed us nothing.",
    question: "What do you put on one table so that a passer-by, a collector and a gift-hunter all stop?",
    steps: [
      "Picked the range: home décor, high-end Pokémon cards and antique pieces.",
      "Found the vendors and worked out what we could buy, at what price.",
      "Priced each kind of product on its own terms.",
      "Managed the stock, so money wasn't sitting on the table in the wrong things.",
      "Stood at the stall and sold, which is where you find out if the first four were right.",
    ],
    choicesTitle: "Why that mix",
    choices: [
      { title: "Décor for the passer-by", why: "You understand it at a glance, so it gives someone a reason to stop." },
      { title: "Cards for the collector", why: "They know exactly what they want and what it's worth. You need the right card and a fair price." },
      { title: "Antiques for the curious", why: "Each piece is one of a kind, so the story behind it does the selling." },
    ],
    results: [
      { value: "₹6.5L+", label: "in revenue (sales, not profit)" },
      { value: "3", label: "product lines, each with its own buyer" },
      { value: "End to end", label: "from choosing the product to handing it over" },
    ],
    lesson: "A stall tells you the truth quickly. If the price or the product is wrong, people simply keep walking.",
    next: "Track margin and days in stock for each line, then put the next rupee into the one that turns fastest.",
    quote: { text: "Do things that don't scale.", by: "Paul Graham", from: "essay of the same name, 2013" },
    image: { src: "/photo/stall.webp", width: 720, height: 690, alt: "The student team around their KabhicartKabhicash stall at night", caption: "The team at our stall, Masters' Union × KabhicartKabhicash." },
    video: "/video/stall.mp4",
  },
];
