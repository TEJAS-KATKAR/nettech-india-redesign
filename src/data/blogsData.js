// src/data/blogsData.js

export const BLOG_CATEGORIES = [
  "All",
  "Information Technology",
  "Accounts & SAP",
  "Graphic Designing",
  "CAD/CAM/CAE",
  "Education",
  "Fashion Design",
];

export const BLOG_TAGS = [
  "Data Analytics",
  "Power BI",
  "Python",
  "Web Development",
  "React JS",
  "Cyber Security",
  "Ethical Hacking",
  "SOC Analyst",
  "GST",
  "Tally Prime",
  "Financial Modeling",
  "Graphic Design",
  "UI/UX",
  "AutoCAD",
  "BIM",
  "AI",
];

export const blogsData = [
  // =========================================================================
  // 1–6. INFORMATION TECHNOLOGY (2 Data Analytics, 2 Web Dev, 2 Cyber Security)
  // =========================================================================
  {
    id: "10-power-bi-projects-for-beginners",
    slug: "10-power-bi-projects-for-beginners-to-build-a-data-analytics-portfolio",
    title: "10 Power BI Projects for Beginners to Build a Data Analytics Portfolio",
    author: "NetTech India",
    category: "Information Technology",
    date: "December 22, 2026",
    readTime: "6 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Turn raw spreadsheets into interactive dashboards that recruiters actually ask about in interviews—from sales and HR to inventory and finance.",
    tags: ["Power BI", "Data Analytics", "AI"],
    relatedCourseSlug: "power-bi-with-ai",
    content: [
      {
        type: "paragraph",
        text: "Learning Power BI basics is only step one. Hiring managers look for candidates who can clean messy tables, model relationships, write DAX measures, and explain what a dashboard means for revenue or operations.",
      },
      { type: "heading", text: "Portfolio Projects to Build First" },
      {
        type: "numbered",
        items: [
          { title: "Sales Performance Dashboard", text: "Track revenue, profit margins, regional trends, and top SKUs." },
          { title: "HR Analytics Dashboard", text: "Visualize headcount, attrition, tenure, and hiring funnels." },
          { title: "E-Commerce Funnel Tracker", text: "Compare AOV, repeat buyers, category mix, and seasonality." },
          { title: "Financial Variance Report", text: "Contrast budget vs. actuals across departments." },
          { title: "Customer Cohort Analysis", text: "Group retention and LTV by acquisition channel." },
          { title: "Student Outcomes Board", text: "Monitor attendance, pass rates, and subject gaps." },
          { title: "Campaign ROI Monitor", text: "Break down CPL, ROAS, and conversion rates by source." },
          { title: "Inventory Health View", text: "Flag stockouts, dead stock, and holding costs." },
          { title: "Healthcare Ops (Synthetic Data)", text: "Analyze wait times and OPD load using public datasets." },
          { title: "Executive Profitability Summary", text: "Combine gross margin bridges with drill-through filters." },
        ],
      },
      {
        type: "callout",
        title: "Interview Tip",
        text: "Always include a short 'Key Takeaways' page at the front of your PBIX file so interviewers immediately see business judgment, not just charts.",
      },
    ],
  },
  {
    id: "sql-to-ai-analytics-workflow",
    slug: "sql-to-ai-analytics-workflow-for-entry-level-analysts",
    title: "From SQL Joins to AI Dashboards: A Practical Data Analytics Workflow",
    author: "NetTech India",
    category: "Information Technology",
    date: "December 15, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "How junior analysts combine SQL aggregations, Excel/Python cleanup, and AI-assisted reporting without losing accuracy.",
    tags: ["Data Analytics", "Python", "AI"],
    relatedCourseSlug: "diploma-in-data-science-data-analytics-with-ai",
    content: [
      {
        type: "paragraph",
        text: "Most real analytics tasks start in relational databases before they ever reach a BI tool. Knowing CTEs, window functions, and null handling prevents silent reporting bugs.",
      },
      { type: "heading", text: "Core Stages of a Clean Pipeline" },
      {
        type: "list",
        items: [
          "Extract scoped snapshots using parameterized SQL queries and verify row counts.",
          "Standardize dates, currencies, and duplicate keys in Python or Power Query.",
          "Document metric definitions (e.g., net vs. gross refunds) before building visuals.",
          "Use AI tools to draft SQL variants or narratives, then audit every number manually.",
        ],
      },
      {
        type: "callout",
        title: "Where Students Slip Up",
        text: "Joining fact tables at mismatched grains duplicates revenue. Always test grain uniqueness first.",
      },
    ],
  },
  {
    id: "web-development-roadmap-2027",
    slug: "web-development-roadmap-2027-skills-technologies-career-path",
    title: "Web Development Roadmap 2027: Skills, Architecture & Portfolio Strategy",
    author: "NetTech India",
    category: "Information Technology",
    date: "December 19, 2026",
    readTime: "7 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "What actually matters for frontend and full-stack hires: semantic UI, state modeling, APIs, auth basics, and deployed projects.",
    tags: ["Web Development", "React JS", "AI"],
    relatedCourseSlug: "full-stack-web-dev",
    content: [
      {
        type: "paragraph",
        text: "Frameworks rotate, but fundamentals decide whether you pass technical rounds. Strong layout discipline, predictable state, and clean API contracts carry across every stack.",
      },
      { type: "heading", text: "Milestone Checklist" },
      {
        type: "list",
        items: [
          "Responsive CSS Grid/Flexbox, accessibility landmarks, and keyboard navigation.",
          "JavaScript async flows, error boundaries, URL state, and form validation.",
          "One backend stack (Node/Express, Django, or PHP) with relational schema design.",
          "Two end-to-end apps with real seed data, READMEs, and live deployments.",
        ],
      },
      {
        type: "callout",
        title: "Portfolio Rule",
        text: "One finished booking or inventory app with auth and tests beats five half-cloned landing pages.",
      },
    ],
  },
  {
    id: "10-best-ai-tools-for-web-development-2026",
    slug: "10-best-ai-tools-for-web-development-in-2026",
    title: "Using AI Coding Assistants Safely in Modern Web Development",
    author: "NetTech India",
    category: "Information Technology",
    date: "November 13, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Speed up scaffolding and debugging with AI tools while keeping code reviews, security hygiene, and ownership intact.",
    tags: ["AI", "Web Development", "React JS"],
    relatedCourseSlug: "react-js",
    content: [
      {
        type: "paragraph",
        text: "AI coding tools are strongest on boilerplate, test cases, and explaining unfamiliar stack traces—not replacing architecture decisions.",
      },
      { type: "heading", text: "Habits That Keep You Employable" },
      {
        type: "list",
        items: [
          "Write small, typed/scoped prompts with exact inputs, edge cases, and constraints.",
          "Read every diff line by line; never paste secrets or production dumps into prompts.",
          "Verify accessibility, loading/empty states, and API failure paths yourself.",
        ],
      },
      {
        type: "callout",
        title: "Interview Readiness",
        text: "Be ready to refactor or explain any AI-assisted component without opening a chat window.",
      },
    ],
  },
  {
    id: "how-to-become-an-ethical-hacker-2026",
    slug: "how-to-become-an-ethical-hacker-in-2026",
    title: "How to Start in Ethical Hacking & Penetration Testing the Right Way",
    author: "NetTech India",
    category: "Information Technology",
    date: "June 13, 2026",
    readTime: "6 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Networking foundations, OWASP web flaws, legal lab practice, and writing reports defenders can actually remediate.",
    tags: ["Cyber Security", "Ethical Hacking"],
    relatedCourseSlug: "cyber-security-with-ai",
    content: [
      {
        type: "paragraph",
        text: "Good penetration testers understand protocols, authentication flows, and operating systems before running automated scanners.",
      },
      { type: "heading", text: "Foundational Track" },
      {
        type: "list",
        items: [
          "TCP/IP, DNS, TLS, HTTP headers, and Linux permissions.",
          "OWASP Top 10: broken access control, injection, SSRF, and misconfigurations.",
          "Authorized lab environments only—document reproduction steps and fixes.",
        ],
      },
      {
        type: "callout",
        title: "Career Differentiator",
        text: "Clear remediation notes turn a raw finding list into executive-ready risk guidance.",
      },
    ],
  },
  {
    id: "soc-analyst-day-in-the-life-skills",
    slug: "soc-analyst-skills-siem-triage-and-incident-response",
    title: "SOC Analyst Roadmap: Log Triage, SIEM Alerts & Incident Response",
    author: "NetTech India",
    category: "Information Technology",
    date: "November 28, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "What L1/L2 security operations teams look for: false-positive reduction, timeline reconstruction, and playbook discipline.",
    tags: ["Cyber Security", "SOC Analyst", "AI"],
    relatedCourseSlug: "soc-analyst",
    content: [
      {
        type: "paragraph",
        text: "Security Operations Centers run on signal-to-noise discipline. Analysts correlate endpoint telemetry, identity logs, and network alerts to contain threats fast.",
      },
      { type: "heading", text: "Skills to Practice in Labs" },
      {
        type: "list",
        items: [
          "Reading Windows Event IDs, auth logs, and firewall/proxy records.",
          "Writing detection queries and tuning noisy alert rules.",
          "Following containment, eradication, and post-incident review checklists.",
        ],
      },
      {
        type: "callout",
        title: "Hiring Signal",
        text: "Keep a written incident write-up showing IOCs, root cause, and containment timeline.",
      },
    ],
  },

  // =========================================================================
  // 7–8. ACCOUNTS & FINANCE (2)
  // =========================================================================
  {
    id: "gst-tally-prime-compliance-guide",
    slug: "gst-compliance-and-tally-prime-workflows-for-freshers",
    title: "GST Compliance & Tally Prime: Practical Workflows Every Commerce Grad Needs",
    author: "NetTech India",
    category: "Accounts & SAP",
    date: "December 5, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Invoice matching, ITC reconciliation, e-way basics, and ledger hygiene that separate job-ready accounts executives from theory-only resumes.",
    tags: ["GST", "Tally Prime"],
    relatedCourseSlug: "accounts-and-taxation",
    content: [
      {
        type: "paragraph",
        text: "SMEs and mid-sized firms care deeply about clean vouchers, timely reconciliations, and audit-ready documentation across monthly filing cycles.",
      },
      { type: "heading", text: "Monthly Closing Checklist" },
      {
        type: "list",
        items: [
          "Verify HSN/SAC codes, place-of-supply rules, and credit/debit notes.",
          "Reconcile purchase registers against vendor filings before claiming ITC.",
          "Review suspense ledgers, bank statements, and TDS deductions.",
        ],
      },
      {
        type: "callout",
        title: "Interview Prep",
        text: "Practice explaining a mismatch between books and portal summaries calmly and accurately.",
      },
    ],
  },
  {
    id: "financial-modeling-excel-fundamentals",
    slug: "financial-modeling-and-excel-fundamentals-for-analysts",
    title: "Financial Modeling & Excel Fundamentals: Building Clean 3-Statement Forecasts",
    author: "NetTech India",
    category: "Accounts & SAP",
    date: "November 19, 2026",
    readTime: "6 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Structure dynamic assumptions, link income statements to balance sheets, and avoid hardcoded formula traps.",
    tags: ["Financial Modeling", "Data Analytics"],
    relatedCourseSlug: "financial-modeling",
    content: [
      {
        type: "paragraph",
        text: "A reliable financial model separates inputs from calculations, uses consistent sign conventions, and checks balance-sheet balancing automatically.",
      },
      { type: "heading", text: "Model Hygiene Rules" },
      {
        type: "list",
        items: [
          "Color-code hardcoded assumptions vs. formulas and cross-sheet links.",
          "Build driver-based revenue and working-capital schedules.",
          "Stress-test base, bull, and bear cases with sensitivity tables.",
        ],
      },
      {
        type: "callout",
        title: "Recruiter Takeaway",
        text: "Include an error-check summary row at the top of every tab.",
      },
    ],
  },

  // =========================================================================
  // 9. GRAPHIC DESIGN (1)
  // =========================================================================
  {
    id: "graphic-design-systems-and-ui-portfolio",
    slug: "building-a-graphic-design-portfolio-typography-grids-and-systems",
    title: "Beyond Pretty Mockups: Typography, Grids & Brand Systems in Graphic Design",
    author: "NetTech India",
    category: "Graphic Designing",
    date: "December 10, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "How to present spacing scales, contrast choices, and multi-format campaign assets so clients see systems thinking.",
    tags: ["Graphic Design", "UI/UX"],
    relatedCourseSlug: "web-design",
    content: [
      {
        type: "paragraph",
        text: "Strong visual designers solve communication constraints—legibility at small sizes, consistent hierarchy, and adaptable templates across print and social.",
      },
      { type: "heading", text: "Case Study Structure" },
      {
        type: "list",
        items: [
          "State the audience, brand tension, and deliverables up front.",
          "Show type pairings, color tokens, and grid rules side by side.",
          "Include before/after iterations to prove critique-driven refinement.",
        ],
      },
      {
        type: "callout",
        title: "Portfolio Tip",
        text: "Pair every hero visual with 2–3 lines on why that layout works.",
      },
    ],
  },

  // =========================================================================
  // 10. CAD / BIM (1)
  // =========================================================================
  {
    id: "autocad-to-bim-workflows-for-engineers",
    slug: "from-2d-cad-drafting-to-bim-workflows-for-engineers",
    title: "From 2D CAD Drafting to BIM Workflows: What Modern Engineering Teams Expect",
    author: "NetTech India",
    category: "CAD/CAM/CAE",
    date: "December 2, 2026",
    readTime: "5 min read",
    commentsCount: 0,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Layer standards, clash awareness, parametric families, and coordination habits that bridge drafting and project delivery.",
    tags: ["AutoCAD", "BIM", "AI"],
    relatedCourseSlug: "master-diploma-in-bim",
    content: [
      {
        type: "paragraph",
        text: "Transitioning from isolated 2D sheets to coordinated BIM models reduces site rework, material waste, and RFIs across civil, MEP, and architectural teams.",
      },
      { type: "heading", text: "High-Value Fundamentals" },
      {
        type: "list",
        items: [
          "Strict layer naming, dimension styles, title blocks, and plotting standards.",
          "Understanding levels, grids, worksets, and discipline coordination.",
          "Extracting schedules and quantities directly from model metadata.",
        ],
      },
      {
        type: "callout",
        title: "Demo Advantage",
        text: "Show a clean sheet set plus one coordination/clash-resolution example.",
      },
    ],
  },
];