export type LensId = "founder" | "gm" | "hrbp";

interface Skill { name: string; value: string; proof: string }
interface Ask { ask: string; answer: string; value: string; label: string }
interface Stop { when: string; title: string; points: string[] }

export interface Role {
  id: LensId;
  slug: string;
  /** The full name of the role, and the short one for buttons. */
  label: string;
  short: string;
  /** What sits under the name on the shelf. */
  covers: string;
  /** Two lines, for the can and the top of the profile. */
  lines: [string, string];
  color: string;
  deep: string;
  headline: string;
  intro: string;
  stats: { value: string; label: string }[];
  /** Named the way hiring teams name them in current postings, each tied to something Lalith has done. */
  skills: Skill[];
  asks: Ask[];
  path: Stop[];
  /** What the employer gets, and by when. */
  plan: { when: string; title: string; text: string; gives: string }[];
  resume: "leadership" | "people";
}

/** Where the site lives. Change this one line if it ever moves to its own domain. */
export const site = "https://laliththota2027-cmyk.github.io";

export const person = {
  name: "Lalith Thota",
  headline: "I turn strategy into systems people actually use.",
  email: "tvslalith02@gmail.com",
  phone: "+91 79811 43953",
  phoneLink: "tel:+917981143953",
  linkedin: "https://www.linkedin.com/in/lalith-thota-a8b609216/",
  status: "Open to new opportunities",
  available: "Available to join from January 2027",
};

export const roles: Role[] = [
  {
    id: "founder",
    slug: "founders-office",
    label: "Founder’s Office\u00a0/ Chief of Staff",
    short: "Founder’s Office",
    covers: "Strategy and execution",
    lines: ["Founder’s Office", "Chief of Staff"],
    color: "#1d35e0",
    deep: "#0a1257",
    headline: "I take the founder’s priorities from a conversation to a result.",
    intro:
      "I work out what is slowing the business down, size it, bring the right teams together and see the fix through until people rely on it.",
    stats: [
      { value: "5 FTEs", label: "of capacity released through one automation" },
      { value: "4", label: "stakeholder groups aligned on one rollout" },
      { value: "11", label: "people led globally, on a project basis" },
      { value: "₹6.5L+", label: "revenue from a student-led D2C venture" },
    ],
    skills: [
      { name: "Strategic initiatives", value: "5 FTEs", proof: "Led the implementation of a process automation at PepsiCo, from business requirements to daily use." },
      { name: "Cross-functional execution", value: "4 groups", proof: "Kept HRBPs, line managers, Centres of Excellence and a third-party IT team aligned on one rollout." },
      { name: "Process automation", value: "62 → 39", proof: "Simplified a 62-field manual sheet to 39 fields before automating it in Power Automate." },
      { name: "Stakeholder management", value: "3 regions", proof: "Acted as the escalation point for HR Business Partners and function heads on complex cases." },
      { name: "Business problem solving", value: "−₹10.25L", proof: "Showed a case-competition board that a popular productivity score was costing it money every month." },
      { name: "Zero-to-one building", value: "₹6.5L+", proof: "Helped take a D2C venture from an idea to revenue, from sourcing to selling." },
      { name: "AI and product building", value: "On sale", proof: "Designed, built and launched Gobble, a paid Mac app, using AI tools." },
      { name: "Reporting and governance", value: "One view", proof: "Built an Excel VBA tracker that gave the team the status of every project in one place." },
    ],
    asks: [
      { ask: "Own an unclear problem from start to finish", answer: "A North America process ran on one 62-field sheet with no clear owner. I measured the manual effort, wrote the requirements, ran user testing and led the rollout.", value: "5 FTEs", label: "of capacity released" },
      { ask: "Get several teams working to one plan", answer: "I led a global team of 11 on a project basis, and kept HR, line managers and an external IT team in step from the first requirement to launch.", value: "11", label: "people, on a project basis" },
      { ask: "Move quickly from idea to launch", answer: "I noticed that nobody sees what a meeting costs, so I designed and shipped a product that shows it live.", value: "$2.99", label: "a paid app, live on the Mac" },
    ],
    path: [
      { when: "2026 – 2027", title: "PGP in HR & Organisation Strategy, Masters’ Union", points: ["Core member of the Consulting Club", "Top finalist among 4,150+ in War of Wits, XLRI Jamshedpur", "Launched two AI projects and a D2C venture"] },
      { when: "2023 – 2026", title: "Senior Executive, PepsiCo Global Business Services", points: ["Led a process automation that released 5 FTEs of capacity", "Led a global team of 11 on a project basis", "Built a live project tracker and redesigned SOPs"] },
      { when: "2021", title: "Sales & Marketing Intern, Osmosys", points: ["Generated 100+ qualified prospects through calls and demos"] },
    ],
    plan: [
      { when: "First 30 days", title: "Clarity", text: "I sit with every function, map the decisions waiting on you, and size what each delay costs the business.", gives: "A ranked list of priorities, each with a number" },
      { when: "By day 60", title: "One visible win", text: "I take the costliest priority, agree the success metric with you, and deliver a working fix with the teams involved.", gives: "One problem solved and in use" },
      { when: "By day 90", title: "An operating rhythm", text: "I set up owners, a simple dashboard and a weekly review, so progress no longer depends on you chasing it.", gives: "Time back in your week" },
    ],
    resume: "leadership",
  },
  {
    id: "hrbp",
    slug: "people-and-culture",
    label: "People & Culture",
    short: "People & Culture",
    covers: "HRBP, talent, rewards, people ops",
    lines: ["People", "& Culture"],
    color: "#cf3118",
    deep: "#4a0d05",
    headline: "I help leaders make better people decisions, and make sure those decisions land.",
    intro:
      "HR today is partnering, talent, rewards, operations and technology working as one. I have run the operations side at scale, and I bring the data and the business case to the rest.",
    stats: [
      { value: "6,210+", label: "employee transactions at 100% quality" },
      { value: "1,250+", label: "promotion and pay review cases, 3 regions" },
      { value: "5 FTEs", label: "of capacity released through HR automation" },
      { value: "20+", label: "US roles supported to closure in 3 months" },
    ],
    skills: [
      { name: "HR business partnering", value: "3 regions", proof: "Resolved escalated cases with HR Business Partners, function heads and Centres of Excellence." },
      { name: "Talent and performance management", value: "1,250+", proof: "Managed the performance and promotion cycle workload, covering every level across 3 regions." },
      { name: "Total rewards and pay reviews", value: "100%", proof: "Held quality through the annual pay review, so approved decisions reached payroll correctly and on time." },
      { name: "People operations", value: "6,210+", proof: "Handled hires, transfers, compensation changes and exits in SAP SuccessFactors and ServiceNow." },
      { name: "HR transformation and automation", value: "5 FTEs", proof: "Led the implementation of an automated workflow, with requirements, UAT, SOPs and rollout." },
      { name: "People analytics", value: "8 factors", proof: "Built HRX, which scores HR processes and ranks what to automate first." },
      { name: "Employee retention", value: "64%", proof: "In a case competition, traced most of the additional attrition to employees in their first weeks." },
      { name: "Talent acquisition", value: "300+", proof: "Screened candidates and helped fill 20+ US IT, healthcare and finance roles." },
    ],
    asks: [
      { ask: "Connect people decisions to business results", answer: "In War of Wits, my team priced the errors, complaints and attrition behind a productivity score, and advised the board to redesign it before scaling.", value: "−₹10.25L", label: "a month, the score’s true impact" },
      { ask: "Run critical HR cycles that employees can trust", answer: "I processed promotion and pay review cases across every level, and worked through the complex ones with HRBPs and Centres of Excellence.", value: "1,250+", label: "cases at 100% quality" },
      { ask: "Bring AI into HR responsibly", answer: "I built HRX to show which HR work suits automation, so people keep the conversations that need judgement.", value: "HRX", label: "my AI project, try it below" },
    ],
    path: [
      { when: "2026 – 2027", title: "PGP in HR & Organisation Strategy, Masters’ Union", points: ["Recipient of the Manoj Kohli Scholarship", "Top finalist among 4,150+ in War of Wits, XLRI Jamshedpur", "3rd among 2,900+ in HRAce, IIM Indore"] },
      { when: "2023 – 2026", title: "Senior Executive, HR Operations, PepsiCo", points: ["1,250+ promotion and pay review cases across 3 regions", "Escalation point for HR Business Partners and function heads", "Led an HR automation that released 5 FTEs of capacity"] },
      { when: "2022", title: "US IT Recruitment Intern, B2 Techsoft", points: ["Helped fill 20+ roles in 3 months", "Screened 300+ candidates, most critical roles first"] },
    ],
    plan: [
      { when: "First 30 days", title: "Listen and diagnose", text: "I learn how the business earns, meet its leaders, and review attrition, hiring, performance and employee feedback together.", gives: "A clear view of your top people risks" },
      { when: "By day 60", title: "Fix what matters most", text: "I bring the costliest people problem to its business owner with the data, a recommendation and a plan we both sign up to.", gives: "One people priority with a business case" },
      { when: "By day 90", title: "Prove and scale", text: "I pilot the change with agreed success measures, then recommend whether to scale it, adjust it or stop.", gives: "A tested solution and the evidence behind it" },
    ],
    resume: "people",
  },
  {
    id: "gm",
    slug: "general-management",
    label: "General Management",
    short: "General Management",
    covers: "Operations and growth",
    lines: ["General", "Management"],
    color: "#007a4d",
    deep: "#00291a",
    headline: "I keep operations reliable and look for the next source of growth.",
    intro:
      "I have delivered high-volume global operations with consistent quality, and sold products to customers face to face. I am comfortable in the detail of a process and in front of a customer.",
    stats: [
      { value: "₹6.5L+", label: "revenue from a student-led D2C venture" },
      { value: "6,210+", label: "transactions at 100% quality" },
      { value: "5 FTEs", label: "of capacity released through one automation" },
      { value: "3", label: "product lines sourced, priced and sold" },
    ],
    skills: [
      { name: "Operations management", value: "6,210+", proof: "Delivered transactions across 3 regions at 100% quality, within agreed service levels." },
      { name: "Process improvement", value: "62 → 39", proof: "Six Sigma Yellow Belt. Removed more than a third of a form before automating it." },
      { name: "Revenue and pricing", value: "₹6.5L+", proof: "Priced home décor, collectible cards and antiques for three different types of customer." },
      { name: "Vendor and inventory management", value: "3 lines", proof: "Sourced vendors, agreed prices and managed stock for a D2C venture." },
      { name: "Team leadership", value: "11", proof: "Led a global team on a project basis, and coached analysts and new joiners." },
      { name: "Business analysis", value: "Excel to BI", proof: "Tracked SLA, quality and volume using Excel, VBA, Power Query and Power BI." },
      { name: "Sales and customer engagement", value: "100+", proof: "Generated qualified prospects through calls and demos, contributing to 3–5 enterprise clients." },
      { name: "Governance and controls", value: "Audit-ready", proof: "Documented procedures, controls and handoffs for re-engineered processes." },
    ],
    asks: [
      { ask: "Deliver consistently at scale", answer: "Promotions, compensation reviews, transfers and exits all affect someone’s salary, so I built my work around accuracy and service levels.", value: "100%", label: "quality across 6,210+ transactions" },
      { ask: "Bring in revenue", answer: "In the Drop-Shipping Challenge, I worked across product selection, vendors, pricing, stock and on-ground selling.", value: "₹6.5L+", label: "in revenue" },
      { ask: "Improve productivity with the same team", answer: "We removed the fields nobody needed and automated the rest, so the team could move to higher-value work.", value: "5 FTEs", label: "of capacity released" },
    ],
    path: [
      { when: "2026", title: "Drop-Shipping Challenge, Masters’ Union", points: ["₹6.5L+ in revenue across three product lines", "Products, vendors, pricing, stock and selling"] },
      { when: "2023 – 2026", title: "Senior Executive, PepsiCo Global Business Services", points: ["6,210+ transactions across 3 regions at 100% quality", "Led a process automation that released 5 FTEs of capacity", "Led a global team of 11 on a project basis"] },
      { when: "2021", title: "Sales & Marketing Intern, Osmosys", points: ["100+ qualified prospects for enterprise software", "Contributed to winning 3–5 enterprise clients"] },
    ],
    plan: [
      { when: "First 30 days", title: "Learn the business", text: "I work alongside the frontline, understand customers, costs and constraints, and find the few numbers that decide performance.", gives: "A one-page view of what drives results" },
      { when: "By day 60", title: "Improve one lever", text: "I target the biggest leak in time, stock or rework, and fix it with the people who run it every day.", gives: "A measurable gain in cost, speed or quality" },
      { when: "By day 90", title: "Set up growth", text: "I put clear owners and a weekly business review in place, then bring you the next growth option with evidence.", gives: "A steady operation and a growth plan" },
    ],
    resume: "leadership",
  },
];

export const roleById = (id: LensId) => roles.find((role) => role.id === id)!;
export const roleBySlug = (slug: string) => roles.find((role) => role.slug === slug);
