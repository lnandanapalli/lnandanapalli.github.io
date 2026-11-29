// Single source for all site content.

export const NAME = "Lokeshwar";
export const FULL_NAME = "Lokeshwar Reddy Nandanapalli";
export const EMAIL = "lnandanapalli@gmail.com";

export const LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, handle: EMAIL },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lnandanapalli/", handle: "in/lnandanapalli" },
  { label: "GitHub", href: "https://github.com/lnandanapalli", handle: "@lnandanapalli" },
  { label: "LeetCode", href: "https://leetcode.com/u/lokr", handle: "u/lokr" },
  { label: "Medium", href: "https://medium.com/@lnandanapalli", handle: "@lnandanapalli" },
];

export const SUMMARY =
  "AI Software Engineer with 3 years of software experience, now building production RAG and agent systems: a clinical chatbot used daily by real patients, and NLPDF, an LLM-to-action platform. Hands-on with Python, LangChain, FastAPI, and async backends.";

export const STATUS =
  "Software Developer at ECare (healthcare startup, Houston, TX) since July 2025. Open to full-stack and backend software engineering roles.";

export const ROLES = [
  "RAG chatbots",
  "LLM-to-action platforms",
  "multi-tenant SaaS",
  "full-stack apps, end to end",
  "async Python backends",
];

export const ABOUT_POINTS: [string, string][] = [
  [
    "How I work",
    "A generalist builder across full-stack and backend. I ship working apps end to end.",
  ],
  [
    "Why",
    "I enjoy the whole loop of building software: designing a feature, shipping it, and improving it based on how people actually use it.",
  ],
  [
    "Proudest of",
    "NLPDF, which covers the full picture: LLM parsing, auth and security, Docker deployment on Azure, and a 150+ test suite.",
  ],
];

export const FACTS: [string, string][] = [
  ["Based in", "Houston, TX, USA"],
  ["Focus", "Full-stack and backend, AI systems"],
  ["Main stack", "Python, FastAPI, React, TypeScript"],
];

export interface FlowDef {
  title: string;
  nodes: { t: string; s: string }[];
  /** a side branch hanging off node `at`, e.g. rejected requests */
  branch?: { at: number; label: string; kind?: "block" | "retry" };
}

export interface Job {
  company: string;
  role: string;
  place: string;
  period: string;
  type?: string;
  points: string[];
  /** how many points the card shows before "open details" (all shown in the panel) */
  preview?: number;
  stack: string[];
  flows: FlowDef[];
}

export const JOBS: Job[] = [
  {
    company: "ECare",
    role: "Software Developer",
    place: "Houston, TX",
    period: "Jul 2025 to Present",
    type: "Full-time",
    preview: 4,
    points: [
      "Own full-stack features end to end across the clinic's multi-tenant SaaS platform, from React/Next.js frontends in TypeScript through FastAPI and PostgreSQL services, shipped in small independently tested increments.",
      "Built a RAG-based clinical chatbot used daily by patients and clinic staff, with a layered safety pipeline that screens deceptive messages before they reach the RAG model.",
      "Hardened the staff LMS platform (Next.js, ASP.NET): triaged and patched security vulnerabilities and shipped production fixes with regression testing.",
      "Dockerized services on Azure App Service, with a custom observability setup for monitoring and alerting.",
      "Built the multi-tenant chronic-care SaaS platform using FastAPI, Next.js, TypeScript, and PostgreSQL.",
      "Integrated AWS Bedrock to add generative-AI features to the platform.",
      "Added real-time calling with the AWS Chime SDK.",
      "Designed the schema with SQLAlchemy ORM and Alembic migrations, plus JWT-based RBAC for tenant isolation.",
      "Built CI/CD pipelines with Pytest unit and integration tests via GitHub Actions.",
      "Wrote Oracle PL/SQL stored procedures and triggers supporting backend data workflows.",
    ],
    stack: [
      "Python", "FastAPI", "PostgreSQL", "React", "Next.js", "TypeScript", "RAG", "AWS Bedrock",
      "AWS Chime SDK", "SQLAlchemy", "Alembic", "JWT RBAC", "ASP.NET", "C#", "Oracle PL/SQL",
      "Docker", "Azure App Service", "Pytest", "GitHub Actions",
    ],
    flows: [
      {
        title: "Clinical RAG chatbot: request flow",
        nodes: [
          { t: "Message", s: "patient or staff" },
          { t: "Safety layer", s: "screens deceptive input" },
          { t: "RAG model", s: "retrieval + answer" },
          { t: "Reply", s: "back to the user" },
        ],
        branch: { at: 1, label: "✕ screened out" },
      },
      {
        title: "Multi-tenant SaaS: request path",
        nodes: [
          { t: "Client", s: "Next.js + TypeScript" },
          { t: "JWT RBAC", s: "tenant isolation" },
          { t: "FastAPI", s: "services" },
          { t: "PostgreSQL", s: "SQLAlchemy + Alembic" },
          { t: "AWS Bedrock", s: "generative-AI features" },
        ],
        branch: { at: 1, label: "✕ wrong tenant" },
      },
      {
        title: "CI/CD pipeline",
        nodes: [
          { t: "Push", s: "small increment" },
          { t: "GitHub Actions", s: "pipeline" },
          { t: "Pytest", s: "unit + integration" },
          { t: "Azure", s: "Docker on App Service" },
        ],
        branch: { at: 2, label: "✕ tests fail" },
      },
    ],
  },
  {
    company: "University of Houston",
    role: "Research Assistant",
    place: "Houston, TX",
    period: "Apr 2024 to Jul 2024",
    points: [
      "Assisted security research on intelligent traffic systems and connected vehicles by preprocessing and analyzing datasets.",
    ],
    stack: ["Security research", "Data preprocessing", "Data analysis"],
    flows: [
      {
        title: "Research support",
        nodes: [
          { t: "Datasets", s: "traffic systems, connected vehicles" },
          { t: "Preprocess", s: "prepare the data" },
          { t: "Analyze", s: "for the security research" },
        ],
      },
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst",
    place: "Bangalore, India",
    period: "Aug 2022 to Jul 2023",
    points: [
      "Worked on client projects as part of a delivery team, fixing reported bugs in a Spring Boot and JSP enterprise application.",
      "Tested a custom Salesforce CRM application end to end, writing and running manual test cases across its main user flows.",
    ],
    stack: ["Java", "Spring Boot", "JSP", "Salesforce CRM", "Manual testing"],
    flows: [
      {
        title: "Bug fixing: client application",
        nodes: [
          { t: "Ticket", s: "reported issue" },
          { t: "Debug", s: "Spring Boot + JSP" },
          { t: "Fix", s: "code change" },
          { t: "Verify", s: "retest before release" },
        ],
      },
      {
        title: "Testing: Salesforce CRM",
        nodes: [
          { t: "Test cases", s: "main user flows" },
          { t: "Run", s: "manual, end to end" },
          { t: "Report", s: "defects to developers" },
          { t: "Retest", s: "after the fix" },
        ],
      },
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst Trainee",
    place: "Bangalore, India",
    period: "Feb 2022 to Jul 2022",
    points: [
      "Completed Cognizant's training program in software development before joining a client project team.",
      "Built a REST API backed CRUD application as the final project, designing its database schema and endpoints.",
    ],
    stack: ["REST APIs", "SQL", "Database design"],
    flows: [
      {
        title: "Final project: request flow",
        nodes: [
          { t: "Client", s: "HTTP request" },
          { t: "REST API", s: "routing" },
          { t: "CRUD", s: "create, read, update, delete" },
          { t: "Database", s: "designed schema" },
        ],
      },
    ],
  },
];

export interface Project {
  key: string;
  title: string;
  subtitle: string;
  live: string;
  github: string;
  blurb: string;
  points: [string, string][];
  stack: string[];
  flows: FlowDef[];
}

export const NLPDF: Project = {
  key: "nlpdf",
  title: "NLPDF",
  subtitle: "AI-Powered PDF Processing Platform",
  live: "https://nlpdf.site",
  github: "https://github.com/lnandanapalli/nlpdf",
  blurb:
    "A full-stack platform where natural-language commands are parsed by Llama 3.1 into validated operation chains, executed server-side.",
  points: [
    ["LLM to action", "Its own JSON protocol, Pydantic validation, and a retry-with-feedback loop for bulk multi-file operations."],
    ["Auth & security", "JWT rotation with JTI revocation, CSRF protection, email OTP, Argon2id hashing, Turnstile CAPTCHA, IP rate limiting."],
    ["Stack", "Async FastAPI backend, React frontend, Docker on Azure. 150+ tests."],
    ["Shipping", "GitHub Actions runs linting, security checks, and the test suite on every push. Deployed with Docker on Azure."],
  ],
  stack: ["Python", "FastAPI", "Llama 3.1", "Pydantic", "React", "Docker", "Azure", "JWT", "Argon2id"],
  flows: [
    {
      title: "Natural language to PDF operations",
      nodes: [
        { t: "Command", s: "plain English" },
        { t: "Llama 3.1", s: "JSON operation chain" },
        { t: "Pydantic", s: "validation" },
        { t: "Server", s: "executes the chain" },
        { t: "PDFs", s: "bulk, multi-file output" },
      ],
      branch: { at: 2, label: "↺ retry with feedback", kind: "retry" },
    },
    {
      title: "Auth & security",
      nodes: [
        { t: "Request", s: "sign in" },
        { t: "Turnstile", s: "CAPTCHA + IP rate limit" },
        { t: "Argon2id", s: "password hash" },
        { t: "Email OTP", s: "verification" },
        { t: "JWT", s: "rotation + JTI revocation" },
      ],
      branch: { at: 1, label: "✕ blocked" },
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    key: "lineboard",
    title: "Lineboard",
    subtitle: "Handwriting Whiteboard for Tablets",
    live: "https://lineboard.site",
    github: "https://github.com/lnandanapalli/lineboard",
    blurb:
      "A handwriting whiteboard for tablets without an active pen. A draggable line splits the screen: write above the line, rest your palm on the locked area below it.",
    points: [
      ["Writing", "Palm filtering, 19 shapes, notebooks, PNG export, version history."],
      ["Accounts", "Supabase auth and sync, with optional end-to-end encryption."],
    ],
    stack: ["React", "TypeScript", "Zustand", "Supabase", "Vite", "Playwright", "Docker"],
    flows: [
      {
        title: "How the screen is split",
        nodes: [
          { t: "Write", s: "above the line" },
          { t: "Line", s: "drag to move it" },
          { t: "Palm rest", s: "locked area below" },
        ],
      },
    ],
  },
  {
    key: "p2p",
    title: "P2P File Share",
    subtitle: "Encrypted Peer-to-Peer File Transfer",
    live: "https://share.nlpdf.site",
    github: "https://github.com/lnandanapalli/p2p-file-share",
    blurb:
      "Encrypted peer-to-peer file transfer with short codes. Two versions: a terminal client that is a single zero-dependency Python file, and a browser version.",
    points: [
      ["Pairing", "Short codes with SPAKE2 key exchange."],
      ["Terminal", "UDP hole punching using only the Python standard library, plus a PowerShell client that speaks the same protocol."],
      ["Browser", "Direct browser-to-browser transfer over WebRTC, encrypted with AES-GCM."],
      ["Fallback", "A Go relay when a direct connection is not possible."],
    ],
    stack: ["Python", "PowerShell", "Go", "WebRTC", "SPAKE2", "AES-GCM", "UDP hole punching"],
    flows: [
      {
        title: "Sending a file",
        nodes: [
          { t: "Short code", s: "pairs the two peers" },
          { t: "SPAKE2", s: "key exchange" },
          { t: "Hole punch", s: "UDP, peer to peer" },
          { t: "Transfer", s: "encrypted" },
        ],
        branch: { at: 2, label: "↺ Go relay fallback", kind: "retry" },
      },
    ],
  },
];

export interface SkillGroup {
  group: string;
  items?: string[];
  subs?: { label: string; items: string[] }[];
}

export const SKILLS: SkillGroup[] = [
  { group: "AI / ML", items: ["RAG", "LangChain", "LangGraph", "LLM APIs", "Fine-tuning", "PyTorch", "TensorFlow"] },
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS", "SQL", "Bash", "PowerShell", "C++"],
  },
  { group: "Frameworks", items: ["FastAPI", "React", "Next.js", "SQLAlchemy", "Alembic", "Pytest", "MUI"] },
  {
    group: "Cloud",
    subs: [
      { label: "Azure", items: ["App Services", "AI Search", "Azure SQL", "Functions", "Entra ID"] },
      { label: "AWS", items: ["Bedrock", "Lambda", "EC2", "S3", "Aurora", "IAM", "VPC"] },
    ],
  },
  { group: "Databases", items: ["PostgreSQL", "SQL Server"] },
  { group: "DevOps", items: ["Docker", "GitHub Actions", "Terraform", "Linux", "Git", "Jira", "Postman"] },
];

export interface EducationEntry {
  school: string;
  degree: string;
  place: string;
  period: string;
  notes: string[];
}

export const EDUCATION: EducationEntry[] = [
  {
    school: "University of Houston",
    degree: "MS in Computer Science",
    place: "Houston, TX",
    period: "Aug 2023 to May 2025",
    notes: [],
  },
  {
    school: "Saveetha Engineering College",
    degree: "BE in Computer Science",
    place: "Chennai, India",
    period: "Jun 2018 to May 2022",
    notes: ["Anna University"],
  },
];

/** The hands-on tools line. */
export const MARQUEE = [
  "MCP", "Python", "FastAPI", "LangChain", "Docker", "GitHub Actions", "Azure", "AWS Bedrock",
  "PostgreSQL", "SQLAlchemy", "Pytest", "React", "Next.js", "TypeScript",
];
