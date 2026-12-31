// Lalith's own résumé layout and wording, in two versions. **bold** and _italic_ mark up a line.
export type Block =
  | { head: string[]; when: string; where: string }
  | { text: string }
  | { sub: string }
  | { bullet: string }
  | { gap: true };

export interface Resume {
  slug: string;
  id: "leadership" | "people";
  title: string;
  covers: string;
  /** The PDF. Print the résumé page to A4 and save it here again after changing any words. */
  file: string;
  sections: { label: string[]; blocks: Block[] }[];
}

const bullets = (...lines: string[]): Block[] => lines.map((bullet) => ({ bullet }));
const lines = (...all: string[]): Block[] => all.map((text) => ({ text }));

const schools = (modules: string, coursework: string): Block[] => [
  { head: ["**MASTERS' UNION**", "PGP in Human Resources & Organization Strategy | Recipient of The Manoj Kohli Scholarship", `_Core Modules:_ ${modules}`], when: "2026-2027", where: "Gurugram" },
  ...lines(
    "Core Member, Consulting Club | Secured **3rd** place among **2,900+** participants in the HRAce case competition, IIM Indore",
    "Top finalist among **4,150+** in War of Wits, national flagship HR case competition, Ensemble Valhalla 2026, XLRI Jamshedpur",
  ),
  { head: ["**ICFAI BUSINESS SCHOOL**", "Bachelor of Business Administration | CGPA: 8.15/10", `_Relevant Coursework:_ ${coursework}`], when: "2020-2023", where: "Hyderabad" },
  { head: ["**FIITJEE WORLD SCHOOL & COLLEGE**", "Class XII | Awarded 100% Merit Scholarship for Intermediate Education", "Class X | CGPA: 9.2/10"], when: "2018-2020", where: "Hyderabad" },
];

const pepsico: Block = {
  head: ["**PEPSICO GLOBAL BUSINESS SERVICES INDIA LLP**", "**Senior Executive – People Experience & Operations**", "_Progression: Associate Executive → Executive → Senior Executive_"],
  when: "Jul'23-May'26", where: "Hyderabad",
};

const internships: Block[] = [
  { head: ["**B2 TECHSOFT**", "**US IT Recruitment Intern**"], when: "May'22-Jul'22", where: "Hyderabad" },
  ...bullets(
    "Closed **20+** US IT and Finance roles within **3** months by owning end-to-end hiring from sourcing to offer",
    "Screened **300+** candidates on LinkedIn Recruiter and other channels, working the most critical roles first",
    "Got stalled **IT**, **Healthcare** and **Finance** roles moving again by working closely with recruiters and hiring managers",
  ),
  { gap: true },
  { head: ["**OSMOSYS SOFTWARE SOLUTIONS**", "**Sales & Marketing Intern**"], when: "May'21-Aug'21", where: "Hyderabad" },
  ...bullets(
    "Generated **100+** qualified **B2B/B2C** prospects through cold calling and product demos for enterprise SaaS solutions",
    "Contributed to acquiring **3–5** enterprise clients through consultative selling and structured lead qualification",
  ),
];

const venture: Block[] = [
  ...lines("**THE MASTERS' UNION DROP-SHIPPING CHALLENGE**", "**0→1 Build – student-led D2C venture**"),
  ...bullets(
    "Generated **₹6.5L+** in revenue selling a range of D2C products and exclusive high-end Pokémon cards",
    "Handled the whole run: picking products, dealing with vendors, pricing, stock and selling on the ground",
  ),
];
const built: Block[] = [
  ...lines("**AI-BUILT PRODUCTS**", "**0→1 Builds – independent projects, made with AI tools**"),
  ...bullets(
    "Launched **Gobble**, a Mac app that shows what a meeting costs while it runs; sold at **$2.99** after a **7**-day free trial",
    "Built **HRX**, an automation ROI calculator that shows the hours and **FTEs** an HR process could save",
  ),
];
const channel: Block[] = [
  ...lines("**TECHNOLOGY YOUTUBE CHANNEL**", "**Founder & Content Lead – first 0→1 build**"),
  ...bullets("Started a tech YouTube channel in Grade **7** and earned my first income through Google AdSense"),
];

const closing = [
  { label: ["Certifications"], blocks: bullets(
    "Six Sigma Yellow Belt | Process improvement, waste reduction & structured problem solving for operational workflows",
    "Management Consulting | Coursera – business diagnosis, structured problem solving & client engagement frameworks",
  ) },
  { label: ["Achievements"], blocks: bullets(
    "Earned **3x** Star Performer recognition at PepsiCo for delivery and ownership across high-volume HR operating cycles",
    "Scored **319** on the GRE (~**92nd** percentile), reflecting strong quantitative and analytical reasoning",
  ) },
  { label: ["Leadership"], blocks: bullets(
    "Led Placement Cell operations at ICFAI, running recruiter engagement and placement drives for **200+** students",
    "**0→1:** Moved the student placement fair off campus to **T-Hub**, Hyderabad's startup incubator, via a personal contact",
    "**0→1:** Started a startup events series at ICFAI that brought early-stage founders and investors in front of students",
    "Coordinated on-ground operations for the Hyderabad Formula E-Prix, owning cross-functional event execution",
  ) },
  { label: ["Social Impact"], blocks: [...lines("**GLOBAL RESCUE GROUP**", "**Volunteer**"), ...bullets(
    "Supported the organisation for **1+** year in delivering essential aid to underprivileged communities",
    "Planned and executed donation drives, coordinating distribution of food and necessities to maximise reach",
  )] },
  { label: ["Extra-curricular"], blocks: bullets(
    "Bootstrap investor in an early-stage startup and an active equity investor; I enjoy digging into business models and unit economics",
    "Read a lot of psychology and behavioural science, especially on how people and teams make decisions",
  ) },
];

export const resumes: Resume[] = [
  {
    slug: "founders-office-general-management",
    id: "leadership",
    title: "Founder’s Office, Chief of Staff and General Management",
    covers: "Strategy, execution, operations and growth",
    file: "/resume/Lalith_Thota_Founders_Office_General_Management.pdf",
    sections: [
      { label: ["Professional", "Summary"], blocks: lines(
        "_Operations and strategy professional with nearly **3** years at **PepsiCo's GCC**, where I measured manual work, ranked fixes by effort and error rate, and led an automation that released **5 FTEs** of capacity. Delivered **6,210+** transactions at **100%** quality. Builder from **0 to 1**: a **paid Mac app** made with AI, and a **₹6.5L+** D2C venture._",
      ) },
      { label: ["Education"], blocks: schools("Corporate Strategy | Operations Management | Organizational Design | Decision Sciences", "Entrepreneurship | Finance | Marketing & Sales | Technology in HR Management") },
      { label: ["Experience"], blocks: [
        pepsico,
        { sub: "Strategy & Execution: 0→1 Builds" },
        ...bullets(
          "Released capacity equal to **5 FTEs** by leading the automation of a manual North America process, from plan to result",
          "Cut the input form from **62** fields to **39**; employee details now fill in from the ID and entries lock after cut-off",
          "Prioritized the automation roadmap by quantifying manual effort and error rate per cycle",
        ),
        { sub: "Operational Excellence & Decision Support" },
        ...bullets(
          "Built a **VBA** tracker so the team could see every project's status in one place, without chasing updates",
          "Found the errors that kept coming back across **6,210+** transactions and fixed the most frequent ones first",
          "Audited global employee records and closed data gaps, starting with the ones that carried the most compliance risk",
          "Cut key-person dependency across the **people operations team** by redesigning **SOPs** and mentoring new joiners",
        ),
        { sub: "Program Management & Executive Stakeholders" },
        ...bullets(
          "Resolved escalated workforce cases **globally** in partnership with HR Business Partners and Centres of Excellence",
          "Processed **1,250+** cases in the annual global promotion and pay review cycle across all levels in **3** regions",
          "Met service SLAs for **1,500+** employees, working on SAP SuccessFactors and ServiceNow",
        ),
      ] },
      { label: ["Internships"], blocks: internships },
      { label: ["Projects"], blocks: [...venture, ...built, ...channel] },
      ...closing,
      { label: ["Skills"], blocks: lines(
        "**Business Skills:** Strategic Problem Solving | Program & Project Management | Cross-functional Execution | Executive Stakeholder Management | 0→1 Process Building | Process Diagnosis & Redesign | Operational Governance | Business Analytics | Change Management",
        "**Technical Skills:** Building with AI (LLM tools, web apps, native Mac app) | Advanced Excel (VBA, Power Query, PivotTables) | Microsoft Power Automate | PowerPoint | SAP SuccessFactors | ServiceNow | Six Sigma (Yellow Belt)",
      ) },
    ],
  },
  {
    slug: "people-and-culture",
    id: "people",
    title: "People & Culture",
    covers: "HRBP, talent, total rewards and people operations",
    file: "/resume/Lalith_Thota_People_and_Culture.pdf",
    sections: [
      { label: ["Professional", "Summary"], blocks: lines(
        "_People Operations professional with nearly **3** years at **PepsiCo's GCC**, where I led the redesign of manual people processes for a **global** workforce and released capacity equal to **5 FTEs**. Delivered **6,210+** HR transactions and **1,250+** global promotion cases at **100%** quality. I also build working tools with AI, including a **paid Mac app**._",
      ) },
      { label: ["Education"], blocks: schools("People Analytics | Organizational Design | Talent Management | HR Strategy", "Technology in HR Management | Marketing & Sales | Entrepreneurship | Finance") },
      { label: ["Experience"], blocks: [
        pepsico,
        { sub: "HR Transformation & Process Redesign" },
        ...bullets(
          "Released capacity equal to **5 FTEs** by leading the automation of a manual North America people process",
          "Cut the input form from **62** fields to **39**; employee details now fill in from the ID and entries lock after cut-off",
          "Prioritized the automation roadmap by quantifying manual effort and error rate per cycle",
          "Built a **VBA** tracker so the team could see every project's status in one place, without chasing updates",
          "Cut key-person dependency across the **people operations team** by redesigning **SOPs** and mentoring new joiners",
        ),
        { sub: "Workforce Analytics, Audit & Governance" },
        ...bullets(
          "Found the errors that kept coming back across **6,210+** transactions and fixed the most frequent ones first",
          "Audited global employee records and closed data gaps, starting with the ones that carried the most compliance risk",
        ),
        { sub: "Global Stakeholder Partnership & Service Delivery" },
        ...bullets(
          "Resolved escalated workforce cases **globally** in partnership with HR Business Partners and Centres of Excellence",
          "Processed **1,250+** cases in the annual global promotion and pay review cycle across all levels in **3** regions",
          "Met HR service SLAs for **1,500+** employees, working on SAP SuccessFactors and ServiceNow",
        ),
      ] },
      { label: ["Internships"], blocks: internships },
      { label: ["Projects"], blocks: [...built, ...venture, ...channel] },
      ...closing,
      { label: ["Skills"], blocks: lines(
        "**Business Skills:** HR Operations | Employee Lifecycle Management | Performance & Promotion Cycles | Workforce Planning | HR Policy & Process Design | Workforce Analytics | Process Diagnosis & Redesign | Audit & Governance | Stakeholder Management | Change Management",
        "**Technical Skills:** SAP SuccessFactors | ServiceNow | Microsoft Power Automate | Advanced Excel (VBA, Power Query, PivotTables) | PowerPoint | LinkedIn Recruiter | Six Sigma (Yellow Belt) | Building with AI (LLM tools, web apps, native Mac app)",
      ) },
    ],
  },
];

export const resumeById = (id: Resume["id"]) => resumes.find((item) => item.id === id)!;
