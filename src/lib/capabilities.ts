import { Braces, CircuitBoard, GitBranch } from "lucide-react";

export const capabilities = [
  {
    icon: CircuitBoard,
    id: "applied-ai",
    when: "Your team answers the same questions often, searches several document stores, or reviews incoming documents by hand.",
    firstRelease: "Start with one document collection and a set of real questions. Compare answers against the source material and define when the assistant should ask for help.",
    title: "AI & knowledge systems",
    description: "Give teams answers grounded in their own documents, with sources they can check and controls they can trust.",
    deliverables: ["Internal knowledge assistants", "Document retrieval and search", "AI evaluation and guardrails"],
    menuDescription: "Search, assistants, and document workflows",
    workstreams: [
      { title: "Knowledge and permissions", detail: "Choose authoritative documents, identify who owns them, and carry existing access rules into search and retrieval." },
      { title: "Answers and citations", detail: "Return concise answers with links to the underlying documents. Route unsupported questions to the person or team that can resolve them." },
      { title: "Evaluation and upkeep", detail: "Build a set of review questions with subject matter experts. Re-run them when documents or models change." },
    ],
    readiness: ["A sample of approved documents and common questions", "A list of users, roles, and restricted content", "A contact who can verify answers against the source material"],
    acceptance: ["Citations lead to the approved source", "Restricted documents stay hidden from unauthorized roles", "Missing evidence triggers a fallback"],
    example: { label: "Internal knowledge assistant", href: "/use-cases#knowledge-assistant" },
  },
  {
    icon: Braces,
    id: "software",
    when: "A process has outgrown shared spreadsheets, or customers need a reliable place to submit and follow requests.",
    firstRelease: "Map the core journey, agree on user roles, and release one workflow with the integrations needed to complete it.",
    title: "Web & software products",
    description: "Turn a business requirement into a product people can use, from the first prototype to the operational dashboard.",
    deliverables: ["Web apps and customer portals", "SaaS MVPs and dashboards", "API and payment integrations"],
    menuDescription: "Portals, dashboards, and custom apps",
    workstreams: [
      { title: "User journeys and interface", detail: "Walk through the core tasks with the people who do them. Prototype key screens before building the full workflow." },
      { title: "Application and integrations", detail: "Build the data model, access rules, and API connections around the first release. Make incomplete and unsuccessful actions easy to understand." },
      { title: "Release and ownership", detail: "Document deployment and configuration. Agree on which accounts, environments, and operational responsibilities your team will own." },
    ],
    readiness: ["The main tasks users need to complete", "Examples of current forms, reports, or spreadsheets", "The systems and accounts the app will connect to"],
    acceptance: ["Users can finish the core workflow on supported devices", "Each role can see and change the records it owns", "Failed integrations leave enough information for follow-up"],
    example: { label: "Customer service portal", href: "/use-cases#customer-portal" },
  },
  {
    icon: GitBranch,
    id: "automation",
    when: "Teams copy data between tools, chase approvals, or spend time checking whether recurring jobs have completed.",
    firstRelease: "Automate one repeatable handoff. Add a record of each run, a manual fallback, and alerts for exceptions that need attention.",
    title: "Automation & cloud",
    description: "Connect the tools you already use and give recurring work a dependable path from intake to approval.",
    deliverables: ["Workflow and data automation", "Cloud deployment", "Monitoring and handover"],
    menuDescription: "Integrations, approvals, and deployment",
    workstreams: [
      { title: "Intake and routing", detail: "Define the information each request needs, the rules for handing it off, and the exceptions that require a person." },
      { title: "Integration and recovery", detail: "Connect the systems that own each step. Keep a record of failed handoffs and support retries without creating duplicate records." },
      { title: "Operations and monitoring", detail: "Set up alerts for issues the team needs to act on. Document how to inspect a failed run and complete it manually when needed." },
    ],
    readiness: ["A few real examples of the recurring process", "The approval rules and people responsible at each step", "Access to a test environment or sample records"],
    acceptance: ["Requests reach the right owner under agreed conditions", "A failed handoff can be retried without duplication", "The team can see where a request stopped and who can act"],
    example: { label: "Purchase request approvals", href: "/use-cases#purchase-approvals" },
  },
];

export const approach = [
  { title: "Define the scope", detail: "Map the workflow, agree on a first release, and decide how we’ll judge whether it works." },
  { title: "Build and review", detail: "Review working increments as we build so your team can test decisions before launch." },
  { title: "Launch and hand over", detail: "Deploy the release, document how it runs, and walk your team through the handover." },
];
