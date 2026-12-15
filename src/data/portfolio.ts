/**
 * All site content lives in this one file.
 * To add a project, copy one object in `projects` and edit it.
 * Images go in /public/projects/.
 */

export type Project = {
  slug: string;
  title: string;
  date: string;
  /** The one number the card leads with. */
  metric: { value: string; label: string };
  summary: string;
  tags: string[];
  thumbnail: { src: string; alt: string };
  links: { github?: string; demo?: string; demoLabel?: string };
  problem: string;
  approach: string[];
  role: string;
  results: string[];
  screenshots: { src: string; alt: string; caption?: string }[];
};

export const profile = {
  name: "Shikhar Shah",
  fullName: "Shikhar Deepakkumar Shah",
  role: "Data Analyst",
  location: "Indianapolis Metro Area, IN",
  tagline: "I turn messy data into decisions people can act on.",
  intro:
    "Data analyst working in SQL, Python and Power BI. I like the part of a project where the first answer looks too good, and finding out why.",
  email: "shahshikhar300@gmail.com",
  github: "https://github.com/shikhar4215",
  linkedin: "https://www.linkedin.com/in/ssh24",
  resume: "/Shikhar_Shah_Resume.pdf",
  /** Put a square photo at /public/photo.jpg and set this to "/photo.jpg". */
  photo: "/photo.jpg" as string | null,
  /** Live URL for SEO tags. Uses NEXT_PUBLIC_SITE_URL, else Vercel's production domain automatically. */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  workAuth: "Eligible for CPT and up to three years of OPT/STEM OPT. No sponsorship required.",
};

export const about = [
  "I spent two years as a senior technical support advisor at Concentrix, where most of the job was finding the root cause in incomplete data and then explaining it to someone who didn't want a lecture. Across 3,500+ cases a year, spotting recurring patterns helped cut customer complaints by 10%.",
  "Now I do the same thing with bigger datasets. My projects cover logistics and sports analytics: survey-weighted SQL on 570K freight shipments, a causal model of minor league giveaways, and an LLM pipeline that turns job postings into structured data. I care about reconciling every number back to its source before it goes on a dashboard.",
  "I'm completing an M.S. in Data Science & Artificial Intelligence at Campbellsville University (expected August 2027), and I'm looking for data analyst roles and internships.",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Databases & querying",
    items: ["SQL", "MySQL", "PostgreSQL", "SQLite", "CTEs", "Window functions", "Schema design"],
  },
  {
    group: "Business intelligence",
    items: ["Power BI", "Power Query", "DAX", "Star schema", "ETL", "Dashboard design"],
  },
  {
    group: "Programming",
    items: ["Python", "pandas", "NumPy", "SciPy", "statsmodels", "Streamlit", "Gemini API"],
  },
  {
    group: "Analytics & statistics",
    items: ["KPI reporting", "Survey weighting", "Hypothesis testing", "A/B testing", "Causal inference", "Data visualization"],
  },
  {
    group: "Spreadsheets",
    items: ["Excel", "Pivot tables", "INDEX/MATCH", "Slicers", "Conditional formatting"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Jira", "Zendesk", "ServiceNow", "Microsoft 365"],
  },
];

export const experience = [
  {
    role: "Sr. Technical Support Advisor I",
    org: "Concentrix",
    place: "Waterloo, ON (remote) and Dartmouth, NS, Canada",
    period: "Dec 2022 – Jan 2025",
    points: [
      "Analyzed system performance data and recurring case patterns across 3,500+ cases a year to find root-cause trends, contributing to a 10% reduction in customer complaints.",
      "Collected and structured diagnostic logs and filed formal escalation reports with site engineers on advanced defects, giving engineering the evidence for triage.",
      "Kept a 90% first-call resolution rate and 90%+ customer satisfaction diagnosing complex software, hardware and networking issues across Apple iOS, macOS and ecosystem products.",
    ],
  },
];

export const education = [
  {
    degree: "M.S., Data Science & Artificial Intelligence",
    school: "Campbellsville University, Louisville, KY",
    period: "Jul 2025 – Aug 2027 (expected)",
  },
  {
    degree: "Graduate Certificate, Web Design & Development (GPA 3.7)",
    school: "Conestoga College, Kitchener, ON",
    period: "2021 – 2022",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "Dharmsinh Desai University, Nadiad, India",
    period: "2017 – 2020",
  },
];

export const certifications = [
  { name: "Microsoft Power BI Data Analyst", issuer: "Coursera", date: "Oct 2025" },
  { name: "SQL (Intermediate)", issuer: "HackerRank", date: "Dec 2022" },
];

export const projects: Project[] = [
  {
    slug: "indy-freight-analysis",
    title: "Where Should Indy Invest? Outbound Freight Analysis",
    date: "December 2026",
    metric: { value: "$175.5B", label: "of outbound freight reconciled" },
    summary:
      "Which transport mode should an Indianapolis logistics company invest in? 570K survey-weighted shipments say for-hire regional trucking, with refrigerated capacity for food as the add-on.",
    tags: ["Python", "pandas", "SciPy", "MySQL", "Power BI", "DAX"],
    thumbnail: { src: "/projects/freight-dashboard.webp", alt: "Power BI dashboard of Indianapolis outbound freight by mode and commodity" },
    links: { github: "https://github.com/shikhar4215/indy-freight-analysis" },
    problem:
      "Indianapolis is the \"Crossroads of America\". A local logistics company has to decide where its next capital investment goes: truck, rail or air, and whether temperature-controlled freight is worth chasing.",
    approach: [
      "Read the 37.6M-record 2022 Commodity Flow Survey in 1M-row chunks with pandas (to fit 6 GB of RAM) and kept the 569,727 shipments that start in Indianapolis.",
      "Profiled hidden missing codes, skew and outliers, then documented four cleaning decisions, such as keeping 'Unknown' mode rows so totals are not understated.",
      "Loaded the data into MySQL and wrote 8 survey-weighted queries, each reconciled back to the overall totals ($175,468M and 94,623k tons).",
      "Compared shipment distance for refrigerated vs other freight with weighted medians and a Mann-Whitney U test inside for-hire trucking, to remove mode mix.",
      "Built a one-page Power BI report with a mode selector, a Value/Tons switch, DAX-generated SVG bars and a phone layout.",
    ],
    role: "Solo project: data engineering, SQL, statistics, dashboard and write-up.",
    results: [
      "For-hire trucking carries 46% of outbound value and 41% of tons on only 12% of shipments, so it is the market to invest in.",
      "Refrigerated freight's per-ton premium is a commodity-mix effect: within prepared foodstuffs it is 0.97× dry freight, so reefer service should be priced on cost, not cargo value.",
      "For-hire × food is the largest refrigerated segment at $3.9B, and it moves regional distances, so reefers can share the core network.",
    ],
    screenshots: [
      { src: "/projects/freight-dashboard.webp", alt: "Power BI dashboard with KPI rail and four panels", caption: "One-page Power BI report. Every number was checked against its SQL query." },
    ],
  },
  {
    slug: "milb-promotion-incrementality",
    title: "Do Minor League Giveaways Create Attendance, or Just Move It?",
    date: "2026",
    metric: { value: "+9.5%", label: "giveaway lift, no displacement found" },
    summary:
      "A causal analysis of giveaways across Triple-A baseball over three seasons. Giveaways add about 570 fans a night, and the surrounding games don't pay for it.",
    tags: ["Python", "statsmodels", "SQL", "Power BI", "MLB Stats API"],
    thumbnail: { src: "/projects/milb-lift-by-night.webp", alt: "Chart of giveaway attendance lift by night of the week" },
    links: { github: "https://github.com/shikhar4215/milb-promotion-incrementality" },
    problem:
      "A bobblehead night draws 8,000 instead of 5,000, and it gets reported as a win. But if the games around it come in short, the club didn't create fans, it moved them. This project separates lift from displacement.",
    approach: [
      "Built a resumable Python pipeline on the MLB Stats API for 6,750 games (2024–2026), with attendance and ballpark weather at first pitch.",
      "Hand-verified giveaway calendars from club press releases, graded per club-season: 44 eligible club-seasons, 2,992 home dates, 577 giveaways.",
      "Fitted a log-linear baseline on untreated dates only, so the counterfactual could not absorb the treatment, then checked it with within-homestand fixed effects.",
      "Validated with 400 weekday-matched placebo draws, and rebuilt homestands in SQL as a gaps-and-islands problem for the Power BI star schema.",
    ],
    role: "Solo project: data collection, modelling, SQL warehouse, five-page Power BI report and write-up.",
    results: [
      "Giveaways add roughly 9.5% (95% CI +6.9% to +12.2%), about 566 fans on a 5,942 baseline. None of 400 placebo sets reached that.",
      "The day before a giveaway sits at its own baseline in every specification, so there is no sign of displaced demand.",
      "A first, one-season version showed −6.6% 'displacement' that turned out to be a Friday artifact. Two more seasons, chosen to add midweek giveaways, broke the confound.",
      "Saturday still can't be validated: clubs schedule giveaways there so consistently that there are only 0.56 clean controls per treated date.",
    ],
    screenshots: [
      { src: "/projects/milb-lift-by-night.webp", alt: "Chart of giveaway effect by night of the week", caption: "Giveaway effect by night of the week." },
      { src: "/projects/milb-spec-check.webp", alt: "Chart of attendance vs expected by position around a giveaway, for two samples", caption: "Games around a giveaway: the one-season 'day-before dip' clears zero in one sample and not the other." },
    ],
  },
  {
    slug: "job-posting-analyzer",
    title: "Job Posting Analyzer",
    date: "November 2026",
    metric: { value: "20 → 1", label: "postings turned into one structured dataset" },
    summary:
      "Uses the Gemini API to turn unstructured data analyst job postings into structured data, then shows which skills employers ask for and where my gaps are.",
    tags: ["Python", "Gemini API", "Pydantic", "pandas", "Streamlit"],
    thumbnail: { src: "/projects/job-analyzer.svg", alt: "Illustration of a job posting turned into structured data" },
    links: { github: "https://github.com/shikhar4215/job-posting-analyzer" },
    problem:
      "Job postings are free text, and every company words the same skills differently. I wanted to know which skills data analyst roles actually ask for, and how my own skills compare.",
    approach: [
      "Collected 20 data analyst postings with their source links and a completeness grade for each.",
      "Sent each posting to Gemini with a Pydantic schema, using structured output mode so the reply always matches the schema and needs no text parsing.",
      "Cached results to JSON so the API is called once, then analyzed skill frequency, required vs nice-to-have, seniority, work mode, experience and salary in pandas.",
      "Built a Streamlit app: upload a resume and a posting, get a fit score, skill gaps with ways to close them, and a report as PDF, Word, Markdown or audio.",
    ],
    role: "Solo project: prompt and schema design, analysis, and the Streamlit app.",
    results: [
      "A repeatable pipeline from raw postings to a clean dataset, with a validation section that spot-checks the model's output against the original text.",
      "A personal skill-gap check that ranks what to learn next by how often employers ask for it.",
      "Honest data note: 14 of the 20 postings were rebuilt from search-listing text because the original pages had closed.",
    ],
    screenshots: [],
  },
];
