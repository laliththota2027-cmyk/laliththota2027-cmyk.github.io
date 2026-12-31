export const story = {
  line: "I spent nearly three years inside the machinery of a global company, learning exactly where work gets stuck. Now I want to fix the system, not just the task.",
  bio: [
    "I’m Lalith, originally from Hyderabad. My professional journey began at PepsiCo’s Global Capability Centre in July 2023, where I spent close to three years working across global HR operations.",
    "What made it rewarding was the growth. I progressed through three roles, from Assistant Associate to Executive to Senior Executive, taking on broader responsibility and exposure to global workforce processes each time.",
    "I handled over 6,200 HR transactions, spanning promotions, compensation reviews, transfers, position management and the employee lifecycle. Along the way I became curious about how technology, process design and better decisions could transform the way organisations manage their people.",
    "That curiosity brought me to Masters’ Union, where I’m pursuing HR and Organisation Strategy. I’m most interested in where people, business strategy and technology meet, and how AI, automation and strategic HR can build more effective organisations.",
    "Beyond the classroom, I enjoy experimenting with ideas, entering competitions, exploring entrepreneurship and understanding how businesses and people evolve together.",
  ],
};

interface Stage { title: string; when: string; points: string[] }
interface Entry { when: string; place: string; note?: string; stages: Stage[] }

/** Every point is written to fit one line on a computer screen. */
export const record: Entry[] = [
  {
    when: "2026 – 2027",
    place: "Masters’ Union, Gurugram",
    stages: [
      {
        title: "PGP in Human Resources & Organisation Strategy", when: "",
        points: [
          "Recipient of the Manoj Kohli Scholarship and core member of the Consulting Club",
          "Core modules: People Analytics, Organisational Design, Talent Management, HR Strategy",
          "Top finalist among 4,150+ in War of Wits, the national HR case competition at XLRI Jamshedpur",
          "Placed 3rd among 2,900+ participants in the HRAce case competition, IIM Indore",
          "Generated ₹6.5L+ revenue in a student-led D2C venture, from vendors and pricing to selling",
          "Launched Gobble, a Mac app that shows live meeting cost, sold at $2.99 after a free trial",
        ],
      },
    ],
  },
  {
    when: "Jul 2023 – May 2026",
    place: "PepsiCo Global Business Services, Hyderabad",
    note: "Promoted twice in three years",
    stages: [
      {
        title: "Senior Executive, HR Operations", when: "Jan 2026 – May 2026",
        points: [
          "Led HR operations for a global team of 11 on a project basis, owning SLAs and escalations",
          "Drove a process automation from requirements and UAT to rollout with a third-party IT team",
          "Released capacity equal to 5 FTEs, redeployed to higher-value work",
          "Used quality, volume and error trends to give leaders data-backed recommendations",
          "Mapped re-engineered HR processes in Visio, with procedures and audit-ready controls",
        ],
      },
      {
        title: "Executive (HR Ops Associate Coordinator)", when: "Jul 2024 – Dec 2025",
        points: [
          "Owned hires, transfers, compensation changes and exits for North America in SuccessFactors",
          "Managed 1,250+ performance and promotion cases at 100% quality, on time for payroll",
          "Protected pay accuracy and data integrity across 6,210+ transactions at 100% quality",
          "Partnered with HRBPs and Centres of Excellence on escalated cases",
          "Tracked SLA, quality and volume in Excel and Power BI to find process improvements",
        ],
      },
      {
        title: "Assistant Associate", when: "Jul 2023 – Jul 2024",
        points: [
          "Met SLA targets on manager and employee queries across regions",
          "Validated data before every payroll cut-off and kept HRIS records audit-ready",
          "Took on performance and promotion work early, leading to promotion within a year",
        ],
      },
    ],
  },
  {
    when: "May – Jul 2022",
    place: "B2 Techsoft, Hyderabad",
    stages: [
      {
        title: "US IT Recruitment Intern", when: "",
        points: [
          "Helped fill 20+ US IT, healthcare and finance positions in 3 months",
          "Sourced and screened 300+ candidates, prioritising the most critical roles",
        ],
      },
    ],
  },
  {
    when: "May – Aug 2021",
    place: "Osmosys Software Solutions, Hyderabad",
    stages: [
      {
        title: "Sales & Marketing Intern", when: "",
        points: [
          "Generated 100+ qualified B2B and B2C prospects through calls and product demos",
          "Contributed to winning 3–5 enterprise clients",
        ],
      },
    ],
  },
  {
    when: "2020 – 2023",
    place: "ICFAI Business School, Hyderabad",
    stages: [
      {
        title: "Bachelor of Business Administration", when: "",
        points: [
          "Graduated with a CGPA of 8.15/10",
          "Led Placement Cell operations and recruiter engagement for 200+ students",
        ],
      },
    ],
  },
];

export const awards = [
  { value: "3×", text: "Star Performer", detail: "PepsiCo" },
  { value: "Finalist", text: "of 4,150+", detail: "War of Wits, XLRI Jamshedpur, 2026" },
  { value: "3rd", text: "of 2,900+", detail: "HRAce case competition, IIM Indore" },
  { value: "Scholar", text: "Manoj Kohli", detail: "Masters’ Union" },
  { value: "319", text: "GRE", detail: "About the 92nd percentile" },
  { value: "Yellow", text: "Six Sigma Belt", detail: "Process improvement and waste reduction" },
];

export const alsoMe = [
  { title: "First income, Grade 7", text: "I started a technology YouTube channel and earned my first money through AdSense." },
  { title: "Bringing people together", text: "Startup events at ICFAI, a placement fair at T-Hub, and ground operations at the Hyderabad E-Prix." },
  { title: "Giving time", text: "Over a year of volunteering with Global Rescue Group on food and essentials drives." },
];
