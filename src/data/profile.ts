// All site copy lives here. Every claim traces to the master resume — edit this file, not the components.
// `**text**` marks a phrase to highlight in gold.

export type SocialKind = 'linkedin' | 'github' | 'leetcode' | 'email'
export type Social = { kind: SocialKind; label: string; href: string }
export type Job = {
  role: string
  company: string
  period: string
  location: string
  bullets: string[]
}
export type Education = { degree: string; school: string; location: string; year: string }
export type StackGroup = { label: string; items: string[] }
export type ProjectTag = 'Backend' | 'AI' | 'Full-stack'
export type Project = {
  name: string
  description: string
  stack: string[]
  tags: ProjectTag[]
  repo?: string
  status?: string
  /** Shown instead of a repo link when there is no public repo. */
  note?: string
}

const email = 'srijanbharadwaj7777@gmail.com'

export const profile = {
  name: 'Srijan Bharadwaj',
  firstName: 'Srijan',
  initials: 'SB',
  title: 'Backend Engineer',
  location: 'Noida, India · open to relocation',
  email,
  resumeUrl: '/Srijan_Bharadwaj_Resume.pdf',
  phrases: [
    'a backend engineer',
    'Java · Spring Boot · Go',
    'building distributed systems',
    'shipping AI agents to production',
  ],
  socials: [
    { kind: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/srijan-bharadwaj' },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/Srijan7777' },
    { kind: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/srijanbharadwaj7777/' },
    { kind: 'email', label: 'Email', href: `mailto:${email}` },
  ] satisfies Social[],
  yearsExperience: '3+ years',
  experienceSummary:
    'building distributed systems and internal developer platforms in production — Java, Spring Boot and Go.',
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'UKG',
      period: 'Aug 2025 – Present',
      location: 'Noida, India',
      bullets: [
        'Designed the **real-time feed engine** behind Beacon, an employee recognition and engagement platform, in Java and Spring Boot — per-event fan-out across **multi-tenant** workspaces scaling from hundreds to 10K+ employees on a single codebase, with hot-path endpoints tuned via JVM heap/thread profiling, Kibana traces and Grafana dashboards to hold p95 under peak load. On track for 20+ enterprise rollouts.',
        "Owned Beacon's employee-provisioning webhook handler — an **idempotent, at-least-once** pipeline that surfaces per-record failures to tenant admins and gates new-user platform access at onboarding.",
        'Shipped an **internal observability service** (Kibana MCP server driving Claude agents) that auto-triages production log traces into Jira P1s with zero manual triage — adopted across every product team, cutting log triage ~60% and saving ~8 eng-hours/sprint per engineer.',
        'Architected a **tree-structured codebase indexing and routing layer** over the entire company codebase with CI-driven auto-update — cross-team code visibility for every product engineer and ~70% fewer per-agent context reads.',
        'Resolved production **P1 incidents** on Beacon — root-caused live-site failures through Kibana trace analysis across service boundaries and drove fixes through to release.',
        'Drove **HLD/LLD reviews** (Strategy and Factory patterns for modular extension points), delivered Selenium E2E suites eliminating 70%+ of manual QA per release, and mentored 2 junior engineers.',
      ],
    },
    {
      role: 'Specialist Programmer',
      company: 'Infosys',
      period: 'Aug 2023 – Aug 2025',
      location: 'Bangalore, India',
      bullets: [
        'Shipped scalable **microservices** in Spring Boot and Dropwizard for a Tier-1 ISP serving 100K+ subscribers — REST APIs and **Kafka** event flows spanning device provisioning, config backup/restore and runtime telemetry for modems, pods and boosters.',
        '**Designed and built SRAF from scratch** — the primary service in a **6-microservice suite**, taken from blank page to UAT in ~2 months with a device-state guard blocking duplicate activations — and triaged production issues across the other five.',
        'Tuned slow **PostgreSQL** queries via execution-plan analysis and indexing, cutting query time by 40%.',
        'Owned service delivery **end-to-end** — design, JUnit/TDD, Jenkins CI/CD, Docker/Kubernetes rollouts and Kibana observability — reducing release cycle time by 35%.',
      ],
    },
  ] satisfies Job[],
  education: [
    {
      degree: 'B.Tech, Electronics and Communication Engineering',
      school: 'Jaypee Institute of Information Technology',
      location: 'Noida, India',
      year: 'Graduated May 2023',
    },
  ] satisfies Education[],
  stack: [
    { label: 'Languages', items: ['Java', 'Go', 'TypeScript', 'Python', 'SQL', 'JavaScript'] },
    {
      label: 'Backend',
      items: ['Spring Boot', 'Spring Security', 'Spring Cloud', 'Hibernate / JPA', 'Dropwizard', 'Kafka', 'REST APIs', 'Microservices'],
    },
    { label: 'Frontend', items: ['React', 'Next.js'] },
    {
      label: 'Infra & Tools',
      items: ['GCP (Pub/Sub)', 'Kubernetes', 'Docker', 'Jenkins', 'Maven', 'Kibana', 'Grafana', 'Git'],
    },
    { label: 'Data', items: ['PostgreSQL', 'Redis', 'MySQL'] },
    { label: 'AI', items: ['Claude API', 'MCP', 'Agent design', 'RAG', 'LangChain'] },
  ] satisfies StackGroup[],
  projects: [
    {
      name: 'Aegis',
      status: 'in progress',
      description:
        'Application security platform for LLM services — Sentinel, a real-time proxy that classifies and blocks prompt-injection traffic, and Blackbox, an action audit and rollback layer.',
      stack: ['Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'MCP'],
      tags: ['Backend', 'AI'],
      note: 'Repo coming soon',
    },
    {
      name: 'Job Search Copilot',
      status: 'coming soon',
      description:
        'Open-source AI toolkit for job seekers — pulls fresh, level-matched roles from company job boards, tailors your resume to each job description, and drafts personalised recruiter outreach for you to review. Drafts only; it never sends on your behalf.',
      stack: ['Python', 'Claude API', 'Gmail API'],
      tags: ['AI'],
      note: 'Open-sourcing soon',
    },
    {
      name: 'Job Scout',
      description:
        'Chrome extension that scores LinkedIn job listings against your resume in real time — fit score on every card, matched vs. missing skills, a compensation estimate, a referral-message helper and a saved-jobs tracker.',
      stack: ['TypeScript', 'Chrome Extension (MV3)'],
      tags: ['Full-stack'],
      repo: 'https://github.com/Srijan7777/job-scout',
    },
    {
      name: 'InterviewFlow',
      description:
        'Mock DSA, LLD and HLD rounds with an LLM interviewer — in-browser coding, whiteboarding, and an evaluation engine scoring correctness, complexity and design trade-offs. Prompt caching cut per-session cost ~70%.',
      stack: ['Next.js', 'React', 'TypeScript', 'Claude API'],
      tags: ['Full-stack', 'AI'],
      repo: 'https://github.com/Srijan7777/interview-flow',
    },
    {
      name: 'KB-RAG Assistant',
      description:
        'RAG microservice that ingests internal docs, retrieves top-k context and returns grounded answers with traceable sources.',
      stack: ['Python', 'FastAPI', 'LangChain', 'Chroma', 'Claude API'],
      tags: ['Backend', 'AI'],
      repo: 'https://github.com/Srijan7777/kb-rag-assistant',
    },
    {
      name: 'Resume Tailor',
      description:
        'Claude Code skill that tailors a resume to a job description from an evidence ledger, enforces one page, reports gaps honestly and never fabricates experience.',
      stack: ['Python', 'LaTeX', 'Claude'],
      tags: ['AI'],
      repo: 'https://github.com/Srijan7777/resume-tailor-skill',
    },
    {
      name: 'Claude Interview Skill',
      description:
        'Claude Code skill for SDE interview prep — daily DSA coaching plus weekly full mock interviews covering coding, system design and behavioural rounds.',
      stack: ['Claude Code', 'Markdown'],
      tags: ['AI'],
      repo: 'https://github.com/Srijan7777/claude-interview-skill',
    },
  ] satisfies Project[],
}
