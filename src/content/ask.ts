import { person } from "./profile";

// What interviewers ask first, answered in Lalith's voice from his résumé.
export interface Answer {
  id: string;
  q: string;
  a: string;
  proof?: { value: string; label: string };
  link?: { href: string; text: string };
  /** What someone tends to ask next. */
  next: string[];
  /** Words and phrases that point here. Longer phrases count for more; each one also matches the start of a longer word. */
  keys: string[];
  /** Words that only set the scene. They decide it when nothing better matches. */
  hints?: string[];
}

export const answers: Answer[] = [
  {
    id: "intro",
    q: "Tell me about yourself",
    a: "I’m Lalith, from Hyderabad. I spent close to three years at PepsiCo’s global capability centre and was promoted twice, ending as Senior Executive. I’m now at Masters’ Union studying HR and Organisation Strategy. The common thread is that I like finding where work gets stuck and fixing the system behind it.",
    proof: { value: "2", label: "promotions in three years" },
    link: { href: "#record", text: "See my experience" },
    next: ["hire", "achievement", "roles"],
    keys: ["about yourself", "who are you", "who you are", "introduce", "introduction", "background", "walk me through", "your story", "your journey", "summary", "your resume", "your cv", "your name", "who is lalith"],
  },
  {
    id: "hire",
    q: "Why should we hire you?",
    a: "Because I finish things. I can take an unclear problem, put a number on it, get the right teams behind one plan and stay until people are using the fix. I’ve done that inside a global company, and I’ve also built and sold things from zero.",
    proof: { value: "5 FTEs", label: "of capacity released by one automation I led" },
    link: { href: "#work", text: "See the work" },
    next: ["achievement", "strengths", "ninety"],
    keys: ["hire you", "choose you", "pick you", "right fit", "good fit", "right person", "stand out", "different from", "unique", "what do you bring", "what value", "why you", "add value"],
  },
  {
    id: "achievement",
    q: "What are you most proud of at work?",
    a: "Leading the implementation of an automation at PepsiCo. A North America process ran on one manual sheet with 62 fields. I measured the effort, wrote the requirements, ran the testing with users and took it live. A third-party IT team built it in Power Automate, and the form came down to 39 fields.",
    proof: { value: "62 → 39", label: "fields, and 5 FTEs of capacity released" },
    link: { href: "/work/route-re-engineering", text: "Read the full story" },
    next: ["challenge", "teams", "ai"],
    keys: ["proud", "achievement", "accomplishment", "biggest win", "biggest impact", "impact", "best project", "automation", "automate", "power automate", "route", "5 fte", "fte", "process improvement", "key project", "success story", "greatest success"],
  },
  {
    id: "challenge",
    q: "Tell me about a hard problem you solved",
    a: "The 62-field sheet had many people filling it in and no clear owner. The tempting answer was to automate all of it. I asked what each field was for first, and more than a third didn’t need to exist. Only then did we automate, and after that the form checked entries before a mistake could travel.",
    proof: { value: "23", label: "fields removed before automating" },
    link: { href: "/work/route-re-engineering", text: "See how it worked" },
    next: ["teams", "achievement", "strengths"],
    keys: ["challenge", "challenging", "hard problem", "difficult problem", "difficult situation", "toughest", "obstacle", "problem you solved", "problem solving", "solve a problem", "solve problems", "complex problem"],
  },
  {
    id: "teams",
    q: "How do you work with teams and stakeholders?",
    a: "I make sure everyone sees the same plan and the same numbers. On the automation I kept HR Business Partners, line managers, Centres of Excellence and an external IT team in step. I also led a global team of 11, on a project basis.",
    proof: { value: "11", label: "people led, on a project basis" },
    next: ["challenge", "pepsico", "strengths"],
    keys: ["team", "lead a team", "led a team", "leadership", "leader", "manage people", "managed people", "managing people", "stakeholder", "collaborate", "collaboration", "cross functional", "work with others", "influence", "direct reports", "reportees", "management style"],
  },
  {
    id: "pepsico",
    q: "What did you do at PepsiCo?",
    a: "I worked in global HR operations from July 2023 to May 2026: hires, transfers, promotions, pay reviews and exits across three regions. I also led the process automation, built a VBA tracker for the team’s projects and redesigned the operating procedures.",
    proof: { value: "6,210+", label: "transactions at 100% quality" },
    link: { href: "#record", text: "See all three roles" },
    next: ["leaving", "achievement", "teams"],
    keys: ["your role at", "do at pepsico", "years of experience", "how much experience", "how many years", "day to day", "responsibilities", "hr operations"],
    hints: ["pepsi", "last job", "last role", "previous job", "previous role", "previous company", "current role", "work experience", "experience"],
  },
  {
    id: "leaving",
    q: "Why did you leave PepsiCo?",
    a: "I grew a lot there, through three roles. Along the way I got curious about how technology, process design and better decisions could change the way organisations manage people. I wanted to work on that question properly, so I went to Masters’ Union.",
    next: ["roles", "study", "ninety"],
    keys: ["leave", "leaving", "left", "quit", "why did you move", "career break", "gap", "why masters", "why an mba", "why mba", "why go back", "career change", "switch"],
  },
  {
    id: "roles",
    q: "What kind of role are you looking for?",
    a: "Three kinds: Founder’s Office or Chief of Staff, People & Culture, and General Management. What I want from any of them is the same: a real problem, room to own it, and a team that cares whether it gets fixed.",
    link: { href: "#roles", text: "Open a role profile" },
    next: ["founder", "people", "join"],
    keys: ["looking for", "kind of role", "what role", "which role", "type of role", "ideal role", "dream job", "general management", "next step", "interested in", "career goal", "goals", "five years", "5 years", "future", "aspiration", "long term"],
  },
  {
    id: "founder",
    q: "Why the Founder’s Office?",
    a: "Because it’s the seat where strategy has to turn into something real. I like working out what is slowing a business down, sizing it and seeing the fix through. I’ve also built from zero myself, with a paid app and a D2C venture.",
    proof: { value: "0 → 1", label: "twice: an app and a venture" },
    link: { href: "/founders-office", text: "Founder’s Office profile" },
    next: ["ninety", "venture", "ai"],
    keys: ["founder", "founders office", "chief of staff", "startup", "start up", "strategy role", "cos role"],
  },
  {
    id: "people",
    q: "Why HR and People & Culture?",
    a: "I started on the operations side, where a mistake lands in someone’s salary. That taught me to take people processes seriously. Now I want to bring the data and the business case to the bigger decisions: who we hire, how we reward them and why they stay.",
    proof: { value: "1,250+", label: "promotion and pay review cases" },
    link: { href: "/people-and-culture", text: "People & Culture profile" },
    next: ["competitions", "pepsico", "ninety"],
    keys: ["hr", "human resources", "hrbp", "people and culture", "people culture", "business partner", "talent", "recruitment", "recruiting", "hiring experience", "attrition", "retention", "rewards", "performance management", "promotion"],
  },
  {
    id: "ninety",
    q: "What would you do in your first 90 days?",
    a: "First 30 days, I listen and size what each problem costs. By day 60, I fix one that people can see. By day 90, there’s an owner, a simple dashboard and a weekly review, so it keeps working without anyone chasing.",
    proof: { value: "Day 60", label: "one problem fixed and in use" },
    link: { href: "/founders-office", text: "See the full plan" },
    next: ["hire", "join", "strengths"],
    keys: ["90 days", "ninety days", "first 30", "30 days", "60 days", "first month", "first week", "first three months", "when you start", "how would you start", "your plan", "onboard"],
  },
  {
    id: "strengths",
    q: "What are your strengths?",
    a: "Three I can back up. I turn vague problems into numbers. I keep different teams on one plan. And I learn a tool by building something real with it, which is how I ended up selling a Mac app.",
    next: ["weakness", "tools", "achievement"],
    keys: ["strength", "strong at", "good at", "best at", "best skill", "superpower", "best quality", "qualities"],
  },
  {
    id: "weakness",
    q: "What is your weakness?",
    a: "I’d rather not give you a rehearsed line for this one. Ask me when we speak and you’ll get a straight answer, with an example.",
    link: { href: `mailto:${person.email}?subject=${encodeURIComponent("Let's set up a conversation")}`, text: "Set up a conversation" },
    next: ["strengths", "challenge", "hire"],
    keys: ["weakness", "weak at", "weak point", "bad at", "failure", "failed", "fail", "mistake", "regret", "not hire", "shouldn t we hire", "should we not", "improve about yourself", "area of improvement", "areas of improvement", "area of development", "criticism"],
  },
  {
    id: "ai",
    q: "What have you built with AI?",
    a: "Two working products. Gobble is a Mac app that shows what a meeting costs while it runs, and it’s on sale. HRX scores HR processes and shows which to automate first. I’m not a trained engineer. I built both with AI tools.",
    proof: { value: "$2.99", label: "what Gobble sells for, after a 7-day free trial" },
    link: { href: "#ai-projects", text: "Try both on this page" },
    next: ["tools", "venture", "founder"],
    keys: ["ai", "artificial intelligence", "chatgpt", "claude", "llm", "gobble", "hrx", "app", "product you built", "built", "side project", "can you code", "coding", "technical", "vibe coding"],
  },
  {
    id: "tools",
    q: "Which tools do you know?",
    a: "Advanced Excel with VBA, Power Query and PivotTables, Power BI, PowerPoint and Visio. On the HR side, SAP SuccessFactors and ServiceNow. I’ve led a Power Automate rollout and hold a Six Sigma Yellow Belt.",
    link: { href: "/resume", text: "See my résumé" },
    next: ["ai", "strengths", "pepsico"],
    keys: ["tool", "software", "excel", "vba", "power bi", "power query", "successfactors", "sap", "servicenow", "visio", "skills", "skill set", "six sigma", "certification", "certified", "data analysis", "analytics", "sql", "python"],
  },
  {
    id: "venture",
    q: "Have you ever run a business?",
    a: "Yes, a student-led one. In the Drop-Shipping Challenge at Masters’ Union we sold home décor, antiques and rare Pokémon cards. I worked on products, vendors, pricing and stock, and I stood at the stall and sold.",
    proof: { value: "₹6.5L+", label: "in revenue (sales, not profit)" },
    link: { href: "/work/drop-shipping-project", text: "See the stall" },
    next: ["founder", "ai", "competitions"],
    keys: ["business", "venture", "entrepreneur", "d2c", "drop shipping", "dropshipping", "dropship", "sell", "sold", "sales", "revenue", "pokemon", "stall", "commercial", "profit", "p l"],
  },
  {
    id: "competitions",
    q: "How did you do in case competitions?",
    a: "I was a top finalist among 4,150+ in War of Wits at XLRI Jamshedpur, and third among 2,900+ in HRAce at IIM Indore. In War of Wits my team showed that a productivity score everyone liked was losing the company money.",
    proof: { value: "3rd", label: "of 2,900+, HRAce, IIM Indore" },
    link: { href: "/work/war-of-wits-case-competition", text: "Read the War of Wits case" },
    next: ["study", "people", "awards"],
    keys: ["case competition", "competition", "war of wits", "hrace", "xlri", "iim", "finalist"],
  },
  {
    id: "awards",
    q: "Have you won any awards?",
    a: "I was named Star Performer three times at PepsiCo, and I’m studying on the Manoj Kohli Scholarship. I also scored 319 on the GRE, which is about the 92nd percentile.",
    proof: { value: "3×", label: "Star Performer, PepsiCo" },
    link: { href: "#record", text: "See the record" },
    next: ["achievement", "competitions", "study"],
    keys: ["award", "recognition", "star performer", "scholarship", "gre", "won any", "honour", "honor"],
  },
  {
    id: "study",
    q: "What are you studying?",
    a: "The PGP in Human Resources and Organisation Strategy at Masters’ Union, Gurugram, on the Manoj Kohli Scholarship. Before that I did a BBA at ICFAI Business School, Hyderabad, with a CGPA of 8.15.",
    link: { href: "#record", text: "See my education" },
    next: ["leaving", "competitions", "join"],
    keys: ["study", "studying", "education", "degree", "college", "university", "masters union", "qualification", "cgpa", "gpa", "marks", "bba", "mba", "pgp", "icfai", "graduate", "academic"],
  },
  {
    id: "join",
    q: "When can you join?",
    a: `I’m available to join from January 2027. The quickest way to reach me is by phone on ${person.phone}, or by email.`,
    proof: { value: "Jan 2027", label: "available from" },
    link: { href: "#contact", text: "Get in touch" },
    next: ["location", "pay", "roles"],
    keys: ["join", "notice period", "available", "availability", "start date", "when can you start", "how soon", "contact", "phone", "email", "reach you", "call you", "interview you", "get in touch", "linkedin"],
  },
  {
    id: "location",
    q: "Where are you based?",
    a: "I’m from Hyderabad, and I’m studying in Gurugram. If the role is somewhere else, tell me where and we can talk about it.",
    link: { href: "#contact", text: "Tell me about the role" },
    next: ["join", "pay", "roles"],
    keys: ["based", "location", "located", "relocate", "relocation", "where do you live", "where are you", "city", "hyderabad", "gurugram", "gurgaon", "bangalore", "bengaluru", "mumbai", "delhi", "remote", "hybrid", "work from home", "office days", "travel for work"],
  },
  {
    id: "pay",
    q: "What salary do you expect?",
    a: "I’d like to understand the role and what you need from it first. Send me the details and I’ll give you a clear answer.",
    link: { href: "#contact", text: "Send me the details" },
    next: ["join", "roles", "hire"],
    keys: ["salary", "ctc", "compensation expect", "expected compensation", "expected pay", "how much do you expect", "how much do you want", "package", "lpa", "pay expectation", "pay you", "current pay", "cost to hire"],
  },
  {
    id: "outside",
    q: "What do you do outside work?",
    a: "I travel solo, often on a motorcycle. I read a lot of psychology, and I play badminton. I also volunteered with Global Rescue Group for over a year, on food and essentials drives.",
    link: { href: "#beyond", text: "Scroll back and see" },
    next: ["youtube", "intro", "ai"],
    keys: ["outside work", "outside of work", "hobby", "hobbies", "free time", "for fun", "weekend", "personal life", "interests", "badminton", "travel", "bike", "motorcycle", "read", "reading", "book", "volunteer", "beyond work"],
  },
  {
    id: "youtube",
    q: "What was your first job?",
    a: "Technically, YouTube. I started a technology channel in Grade 7 and earned my first income through AdSense. After that came internships in sales at Osmosys and in US recruitment at B2 Techsoft.",
    proof: { value: "Grade 7", label: "when I earned my first income" },
    next: ["outside", "pepsico", "venture"],
    keys: ["first job", "first income", "youtube", "internship", "intern", "osmosys", "b2 techsoft", "techsoft", "adsense"],
  },
];

export const answerById = (id: string) => answers.find((item) => item.id === id)!;

const plain = (text: string) => ` ${text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim()} `;

/** The closest prepared answer to a typed question, or nothing if none is close. */
export function findAnswer(question: string): Answer | undefined {
  const asked = plain(question);
  let best: Answer | undefined, top = 0;
  for (const answer of answers) {
    if (plain(answer.q) === asked) return answer;
    // Short keys such as "ai" and "hr" only count as whole words.
    const hit = (key: string) => asked.includes(key.length < 4 ? ` ${key} ` : ` ${key}`);
    const score = answer.keys.filter(hit).reduce((sum, key) => sum + key.split(" ").length ** 1.5, answer.hints?.some(hit) ? 0.4 : 0);
    if (score > top) [best, top] = [answer, score];
  }
  return best;
}
