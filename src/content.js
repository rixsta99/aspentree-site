// All site copy lives here so the section components stay presentational.
// Keep wording generic: no client, partner, system or team names (see src/sanitise.test.js).
import {
  BookOpen,
  ChartColumn,
  Cloud,
  Container,
  Cpu,
  Gauge,
  Layers,
  Activity,
  Mail,
  MessagesSquare,
  MonitorDot,
  Network,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Split,
  TriangleAlert,
  Zap,
} from "lucide-react";

export const CLIENT_CREDIT = "Built by Aspen Tree for a financial-services client";

export const hero = {
  eyebrow: "Integration architecture · Cloud · Agentic AI",
  title: "Complex integration, delivered calmly.",
  lead:
    "Aspen Tree specialises in integration architecture, incident leadership, DevOps automation and agentic AI, applied across regulated financial services, SaaS platforms, external partner APIs and enterprise operations.",
};

export const capabilities = [
  {
    title: "Integration architecture",
    description:
      "Secure, standards-based gateways across APIs, events, messaging and legacy platforms. Canonical facade layers that de-risk third-party integration, and direct-to-service pathways that retire legacy middleware.",
    icon: Network,
  },
  {
    title: "AWS cloud and serverless",
    description:
      "Event-driven, serverless AWS platforms (Lambda, ECS/Fargate, SQS, API Gateway and Bedrock) for high-volume, regulated workloads, including hybrid integrations that bridge legacy systems to cloud-native targets.",
    icon: Cloud,
  },
  {
    title: "DevOps, CI/CD and resilience",
    description:
      "The automation and observability that keeps regulated platforms safe to change: automated test pipelines, proactive monitoring, and cross-functional post-incident leadership on critical infrastructure.",
    icon: RefreshCw,
  },
  {
    title: "Agentic and AI-assisted engineering",
    description:
      "Practical, guardrailed AI that speeds up delivery and diagnosis, from automated error-monitoring agents to AI-assisted testing and legacy-system knowledge validation.",
    icon: Cpu,
  },
];

export const engagements = [
  {
    title: "External gateway for a servicing partner",
    description:
      "End-to-end architecture exposing sensitive customer-support mailboxes to a third-party servicing partner through a standardised, OAuth2/JWT-secured gateway: Private Key JWT authentication with internally issued certificates, per-operation throttling, and a facade that keeps the partner fully abstracted from internal cloud and identity complexity.",
    icon: Mail,
    diagram: {
      id: "private-key-jwt",
      title: "Private Key JWT gateway sequence",
      blurb:
        "Client ingress authentication, API gateway enforcement, certificate-based JWT exchange and payload delivery, sequenced end to end.",
    },
  },
  {
    title: "Post-incident review: signing certificate expiry",
    description:
      "Diagnosed a decade-old JWT signing certificate failure with two days of production runway left, resolved a Java 8 / OpenSSL 3 keystore incompatibility mid-incident, and closed the systemic gap by registering every affected repository in an automated 30-day certificate-expiry monitor.",
    icon: TriangleAlert,
  },
  {
    title: "High-volume transaction processing overhaul",
    description:
      "Re-architected a legacy single-threaded transaction pipeline to meet a regulatory volume increase, then led triage of the resulting thread-safety defect: a secure, PII-redacted production replay capability, and a masked-payload volume-testing framework to prove capacity ahead of future peaks.",
    icon: Split,
    readMoreHref: "#case-study",
  },
  {
    title: "Regulatory reporting: session caching for batch throughput",
    description:
      "Found a 45-second-per-document schema initialisation bottleneck and introduced thread-safe, double-checked-locking session caching, cutting a 12.5-hour batch run to minutes and lifting throughput from about 1.3 to 600 validations per minute.",
    icon: Gauge,
  },
  {
    title: "Internal platform for operations and observability",
    description:
      "Co-built a full-stack internal platform (React, Node.js, MongoDB) used by 50+ staff, bringing live transaction tracking, data-sync tooling and automated volume-testing suites into one operational surface, with telemetry and transaction-level tracing wired into the UI.",
    icon: MonitorDot,
    link: { to: "/panther", label: "See Panther API" },
  },
  {
    title: "Defence-in-depth for autonomous AI agents",
    description: "A seven-layer security model for production AI agents, from the user interface down to backend data access:",
    icon: ShieldCheck,
    layers: [
      "Identity-aware UI authentication",
      "Signed service-to-service calls (AWS SigV4)",
      "Least-privilege IAM principals",
      "Guardrailed model access with PII masking",
      "LLM prompt hardening",
      "Scoped, per-tool permissions",
      "Downstream role-based access control",
    ],
  },
];

export const caseStudy = {
  eyebrow: "Case study",
  headline: "Stabilising a legacy system under SLA pressure",
  problem:
    "Single-threaded processing created a hard bottleneck during peak periods, risking SLA breaches on a mission-critical legacy platform. A full serverless re-architecture was out of scope given delivery deadlines and risk tolerance.",
  solution:
    "Thread-pool concurrency, in-memory caching to remove redundant lookups, and ThreadLocal context isolation unlocked safe parallel execution inside the existing container, with no change to the surrounding infrastructure.",
  impact:
    "62%+ more throughput (about 800 to 1,300 items an hour), removing the SLA risk while keeping the existing infrastructure investment.",
  diagram: {
    id: "throughput-tactical-improvements",
    title: "Concurrent processing under SLA pressure",
    blurb: "Thread-pool workers, in-memory lookup caching and ThreadLocal session isolation, sequenced end to end.",
  },
};

export const panther = {
  title: "Panther API",
  credit: CLIENT_CREDIT,
  lead:
    "A practical operations platform that brings live integration insight, agentic AI and high-value engineering workflows into one clear interface.",
  stats: [
    { value: "40+", label: "integration capabilities", detail: "AI, platform engineering, monitoring and business-intelligence workflows." },
    { value: "50+", label: "active users", detail: "Across operations, digital, engineering and integration teams." },
  ],
  features: [
    { label: "Agentic AI", text: "AWS Bedrock and Claude through agent frameworks, tool use, knowledge bases and streamed responses.", icon: Cpu },
    { label: "Natural-language chat", text: "Ask questions of live integration and external datasets through a grounded AI interface.", icon: MessagesSquare },
    { label: "Platform engineering", text: "Managed file transfer job builder and SQS dead-letter queue replay.", icon: Settings2 },
    { label: "Business intelligence", text: "Customer-feedback event analysis and external dataset exploration.", icon: ChartColumn },
    { label: "Multi-stack visibility", text: "AWS, integration middleware, Kafka and batch ETL services in a single view.", icon: Layers },
    { label: "Observability", text: "Real-time service monitoring with deep links into the observability platform.", icon: Activity },
  ],
  patterns: [
    {
      title: "RAG pattern",
      detail: "A managed agent backed by a knowledge base and vector search. Best for static or slow-changing knowledge such as documentation and legacy-system Q&A.",
      icon: BookOpen,
    },
    {
      title: "Containerised agent pattern",
      detail: "A serverless ECS agent with isolated tool execution: auto-scaling, stateless, and deployable independently of the core platform.",
      icon: Container,
    },
    {
      title: "Direct API agent pattern",
      detail: "An agentic loop running inside the platform's own API: full control over streaming and real-time external calls, at the cost of owning the tool logic.",
      icon: Zap,
    },
  ],
  diagrams: [
    {
      id: "agentic-patterns",
      title: "Three agentic AI patterns",
      blurb: "RAG, a containerised agent service and a direct-from-API agent loop, drawn end to end.",
    },
    {
      id: "platform-architecture",
      title: "Platform architecture",
      blurb: "How the platform's UI, API and probing services connect to the systems they observe.",
    },
    {
      id: "integration-philosophy",
      title: "Why a composable platform wins",
      blurb: "Point-to-point vs a composable integration hub vs a monolithic ESB, compared on separation of concerns, observability and portability.",
    },
  ],
};

export const incidentPractices = [
  { title: "Stabilise", detail: "Protect throughput, data integrity and customer-facing services while the issue is understood." },
  { title: "Diagnose", detail: "Use traces, logs, metrics, replayable test data and dependency knowledge to find the real constraint." },
  { title: "Strengthen", detail: "Turn incident learning into automation, alerting, capacity testing and lasting architecture improvements." },
];

export const proofPoints = [
  { value: "450x", label: "faster validation throughput", detail: "Thread-safe session caching cut per-document processing from 45 seconds to under 100 milliseconds." },
  { value: "700k+", label: "records migrated", detail: "Serverless AWS migration and legacy platform decommission, fully automated through CI/CD." },
  { value: "30+", label: "stakeholders led through a critical PIR", detail: "Directed real-time remediation on payment-critical infrastructure through to root cause." },
  { value: "10k+", label: "knowledge-base contributions", detail: "Primary author of an enterprise integration architecture knowledge base." },
  { value: "62%+", label: "throughput gain on a legacy system", detail: "Thread-pool concurrency and in-memory caching lifted sustained processing from ~800 to ~1,300 items an hour." },
];

export const approach = [
  { title: "Find the leverage", detail: "Understand the landscape, constraints, failure modes and real operational pressure before choosing a solution." },
  { title: "Modernise incrementally", detail: "Use event bridges, facade APIs and clear boundaries to move legacy capability toward a cloud-native target without a risky rewrite." },
  { title: "Automate the feedback loop", detail: "Build delivery, security, integration and performance testing into the path from design to production." },
  { title: "Multiply the team", detail: "Leave behind standards, documentation, reusable workflows and mentoring so engineers can run and extend the platform with confidence." },
];

// [name, logo, iconOnly]. A logo with a dot is a local file in public/logos; otherwise a Simple Icons slug.
export const technologyGroups = [
  {
    title: "AWS cloud",
    technologies: [
      ["API Gateway", "amazon-api-gateway.svg"],
      ["Bedrock", "amazon-bedrock.svg"],
      ["DynamoDB", "amazon-dynamodb.svg"],
      ["EC2", "amazon-ec2.svg"],
      ["EFS", "amazon-efs.svg"],
      ["ECR", "amazon-elastic-container-registry.svg"],
      ["ElastiCache", "amazon-elasticache.svg"],
      ["EventBridge", "amazon-eventbridge.svg"],
      ["OpenSearch", "amazon-opensearch-service.svg"],
      ["RDS", "amazon-rds.svg"],
      ["Route 53", "amazon-route-53.svg"],
      ["SNS", "amazon-simple-notification-service.svg"],
      ["SQS", "amazon-simple-queue-service.svg"],
      ["S3", "amazon-simple-storage-service.svg"],
      ["CloudFormation", "aws-cloudformation.svg"],
      ["CloudTrail", "aws-cloudtrail.svg"],
      ["Fargate", "aws-fargate.svg"],
      ["KMS", "aws-key-management-service.svg"],
      ["Lambda", "aws-lambda.svg"],
      ["Secrets Manager", "aws-secrets-manager.svg"],
      ["Step Functions", "aws-step-functions.svg"],
      ["WAF", "aws-waf.svg"],
      ["Load Balancing", "elastic-load-balancing.svg"],
    ],
  },
  {
    title: "Integration and security",
    technologies: [
      ["Azure", "azure.png", true],
      ["WSO2", null],
      ["Kafka", "apachekafka"],
      ["REST / OpenAPI", "openapiinitiative"],
      ["OAuth 2.0", null],
      ["JWKS and JWT", null],
      ["Java", "openjdk"],
      ["React", "react"],
      ["Node.js", "nodedotjs"],
    ],
  },
  {
    title: "CI/CD and AI",
    technologies: [
      ["CodeBuild", "aws-codebuild.svg"],
      ["Bedrock Guardrails", "amazon-bedrock.svg"],
      ["Terraform", "terraform"],
      ["AWS CDK", null],
      ["GitHub Actions", "githubactions"],
      ["Docker", "docker"],
      ["Python", "python"],
      ["TypeScript", "typescript"],
      ["Playwright MCP", null],
      ["MCP servers", null],
      ["GitHub Copilot", "githubcopilot"],
    ],
  },
];

// ---- Panther API page (/panther) ----

export const pantherPage = {
  eyebrow: "Product",
  lead:
    "Panther API is an internal operations platform: live integration insight, agentic AI and high-value engineering workflows in one clear interface, used daily by operations, digital, engineering and integration teams.",
  stats: [
    { value: "40+", label: "integration capabilities" },
    { value: "50+", label: "active users" },
    { value: "3", label: "agentic AI patterns in production" },
    { value: "7", label: "layers of agent security" },
  ],
  nav: [
    ["platform", "Platform"],
    ["agentic-ai", "Agentic AI"],
    ["volume-tester", "Volume Tester"],
    ["security", "Security"],
    ["build-vs-buy", "Build vs buy"],
  ],
};

export const volumeTester = {
  eyebrow: "Flagship module",
  title: "Volume Tester: production-shaped replay, safely",
  lead:
    "Prepare, redact, replay and track thousands of production-shaped transactions through the same message queue, payment file and file-transfer path that production uses, from one screen, with an audit trail built in.",
  highlights: [
    { value: "5", label: "guided steps from empty folder to executed test" },
    { value: "5,000", label: "files per curated dataset" },
    { value: "0", label: "real personal identifiers leave the redaction step" },
    { value: "1", label: "tool for data prep, execution, payment file and tracking" },
  ],
  origin: [
    { title: "Volume rises", detail: "A regulatory change concentrates transaction volumes into a narrow daily window, compressing the processing time available." },
    { title: "Integration acts", detail: "The integration team leads a multi-threaded performance uplift, delivered by internal teams." },
    { title: "Real data needed", detail: "Small hand-built datasets can't show concurrency behaviour. Production-shaped traffic is needed, without exposing personal data." },
    { title: "Capability created", detail: "A PII-redacted replay built under pressure becomes a governed, repeatable product module." },
  ],
  flowCaption:
    "The solution on one page. The top band prepares and publishes curated datasets. Testers run from a guided screen; the API hands each run to a streaming service that publishes to the real queue and builds the matching bank statement file, delivered through S3, an SQS event, Lambda and managed file transfer. The observability platform closes the loop.",
  steps: [
    {
      title: "Create the test case",
      detail: "Name the test. A private folder is built from the user ID, test name and a timestamp, so every run is attributable and unique.",
      points: ["Pick a prepared dataset from a dropdown", "Switches for generated conversation IDs and PII redaction"],
      mock: "create",
    },
    {
      title: "Choose or validate test files",
      detail: "Upload your own files, or skip ahead with a curated dataset. Every file is validated and can be opened before anything is sent.",
      points: ["Per-file validation table", "Download the conversation ID list at any time"],
      mock: "validate",
    },
    {
      title: "Pre-upload to S3",
      detail: "Raw files land in the test folder with a manifest, so the run is reproducible and every input is on record.",
      points: ["Upload manifest written per run"],
      mock: "upload",
    },
    {
      title: "Validate, redact and re-ID",
      detail: "Production-shaped data is made safe: personal identifiers are masked inside the encoded payload and fresh conversation IDs are generated so repeat runs never collide.",
      points: ["Redaction counts reported for every file", "Originals are never modified"],
      mock: "redact",
    },
    {
      title: "Execute and watch",
      detail: "One click sends the redacted files through the streaming service onto the real queue. Progress streams per file, then summary tiles, a results table, a PDF report and the payment files.",
      points: ["Optional per-run override of the payment mix", "Everything downloads from this step"],
      mock: "execute",
    },
  ],
  tracking: [
    { title: "Live progress in the UI", detail: "Every message streams a progress event back to the browser as it is published." },
    { title: "Stage trace per message", detail: "Search by conversation ID or payment reference to see which processing stages completed, with one click into the logs." },
    { title: "Live queue depth", detail: "Queue-depth chips per environment turn red on alert, with an intraday-to-monthly trend view." },
    { title: "Results and exports", detail: "Per-file status and timings, a printable report for sign-off, and the bank statement and payments files." },
  ],
};

export const securityLayers = [
  { title: "Identity-aware UI", detail: "Corporate sign-in; every request carries a verified token." },
  { title: "Signed service calls", detail: "Service-to-service calls are signed with AWS SigV4." },
  { title: "Least-privilege IAM", detail: "Each component runs as its own narrowly scoped principal." },
  { title: "Guardrailed models", detail: "Model access goes through guardrails with PII masking." },
  { title: "Prompt hardening", detail: "System prompts resist injection and stay on task." },
  { title: "Scoped tools", detail: "Agents only see the tools their user is permitted to use." },
  { title: "Downstream RBAC", detail: "Backend systems enforce their own role-based access." },
];

export const governance = [
  { title: "Per-run audit trail", detail: "Raw inputs, redacted outputs, manifests, per-file results and reports, all in one folder per run." },
  { title: "Attributed to the user", detail: "Run folders carry the user ID and a timestamp, so who ran what and when is unambiguous." },
  { title: "Two-layer access control", detail: "Corporate sign-in first, then role-based access by role, directory group or named approval." },
  { title: "Separation of duties", detail: "Permission to upload test data is separate from permission to run tests." },
  { title: "Governed test data", detail: "Each dataset records who created it and when; every upload batch is logged." },
  { title: "Safe uploads", detail: "The server re-validates every file, builds storage paths itself and limits deletes to administrators." },
];

export const comparison = {
  intro:
    "Enterprise load tools remain the right choice for web and UI load. For integration and payment flows, an in-house module built around the real path has clear advantages.",
  rows: [
    ["Test data", "Scripts and data pools maintained by specialists", "Curated, named datasets of up to 5,000 files, picked from a dropdown"],
    ["PII safety", "Left to the tester", "Redaction built into the flow, with counts per file"],
    ["Who can run it", "Performance engineers with scripting skills", "Testing teams, after sign-in and RBAC, through a guided screen"],
    ["Path exercised", "Simulated protocol traffic", "The real queue, payment file, S3, SQS, Lambda and file transfer"],
    ["Payment domain", "None out of the box", "Payment extraction, configurable transaction mix and bank file generation"],
    ["Audit trail", "Separate logging and process", "Per-user, per-run folder with manifests, reports and ID lists"],
    ["Live tracking", "Separate monitoring setup", "Reuses the existing observability platform, in the same tool"],
    ["Change speed", "Vendor roadmap and licence terms", "Owned in-house, adapted as the business changes"],
  ],
};

// ---- Demos and lab page (/demos) ----
// Each demo is a self-contained page in public/demos. Client names, people and data are removed or replaced with examples.

export const demosPage = {
  eyebrow: "Demos and lab",
  title: "See the work, not just the slides.",
  lead:
    "Walkthroughs and short films from Aspen Tree's AI and integration work, plus a home lab where we prove edge AI end to end. Client names, people and data are removed or replaced with examples.",
};

// Each demo: YouTube videos (id = the YouTube video id; a video with an empty id is not shown) and, for MFT Builder
// and Chooka Home, a "More info" page in public/demos (overview only, the walkthroughs are the videos).
// Posters are our own frames, so nothing loads from YouTube until play.
export const demos = [
  {
    href: "demos/mft-builder.html",
    kind: "Product · Agentic AI",
    title: "MFT Builder",
    format: "Video walkthrough · 2:32 · narrated",
    description:
      "An AI agent that turns one plain-language request into a managed file transfer built and checked in UAT, a production deploy script and an implementation plan. Claude where judgement helps, fixed rules where it must be exact, and a person runs every production change.",
    note: "Built for a financial-services client on the Panther API platform.",
    skills: ["Agentic AI on AWS Bedrock", "Tool use with guardrails", "Human approval before production", "Full audit trail"],
    icon: "Bot",
    videos: [{ label: "Walkthrough", length: "2:32", id: "QdTuaXboVtM", poster: "demos/posters/mft-builder.jpg" }],
  },
  {
    kind: "Film · AI-era delivery",
    title: "Same Tools, Different Hands",
    format: "Animated film · about 6 minutes · narrated",
    description:
      "A carpentry story about building software now that everyone has AI power tools: what still decides whether a change holds up in production, and how a long-lived platform keeps renovating instead of rebuilding.",
    note: "Made for an engineering leadership audience.",
    skills: ["Engineering judgement with AI", "Volume testing before production", "Platform evolution", "Story-led communication"],
    icon: "Clapperboard",
    videos: [{ label: "Film", length: "6:02", id: "v09i1UkhpJ8", poster: "demos/posters/same-tools-different-hands.jpg" }],
  },
  {
    kind: "Film · Thought leadership",
    title: "The AI Productivity Paradox",
    format: "Animated film · under 5 minutes · narrated, with sources",
    description:
      "Every team got faster, so why did the company slow down? A restaurant-kitchen story about rolling AI out across a large organisation, the bottlenecks it exposes, and the principles that make the gains last.",
    note: "The company in the film is fictional. Figures on screen carry their research sources.",
    skills: ["Systems thinking", "Theory of Constraints", "Evidence-based messaging", "AI adoption strategy"],
    icon: "Film",
    videos: [{ label: "Film", length: "4:50", id: "JlKGzMCW4PA", poster: "demos/posters/the-ai-productivity-paradox.jpg" }],
  },
  {
    href: "demos/chooka-home.html",
    kind: "Lab · Edge AI and IoT",
    title: "Chooka Home",
    format: "Two videos · walkthrough and how it works · narrated",
    description:
      "Our own voice assistant, music and movie apps on a mini PC: on-device wake word, speech recognition and voice ID, TV and speaker control, and a self-healing watchdog. No recordings leave the house.",
    note: "A home lab, built with Claude Code. Family names are changed for privacy.",
    skills: ["On-device speech AI", "IoT device control", "Self-hosted services", "Self-healing operations"],
    icon: "House",
    videos: [
      { label: "Walkthrough", length: "2:36", id: "HZmO-rohSYs", poster: "demos/posters/chooka-home-walkthrough.jpg" },
      { label: "How it works", length: "7:30", id: "o7oG2Em0Jng", poster: "demos/posters/chooka-home-how-it-works.jpg" },
    ],
  },
];

export const demoSkills = [
  {
    title: "Agentic AI in production",
    detail: "Bedrock and Claude agents with tool use, fixed rules where results must be exact, and people approving anything that touches production.",
    icon: "Bot",
  },
  {
    title: "AI-assisted delivery",
    detail: "Claude Code and GitHub Copilot used to build, test and document faster, with the same review and release standards as before.",
    icon: "Sparkles",
  },
  {
    title: "Edge and on-device AI",
    detail: "Wake word, speech recognition and voice prints running on a small PC, so audio stays local and replies come back in about a second.",
    icon: "Mic",
  },
  {
    title: "Explaining complex systems",
    detail: "Animated architecture walkthroughs and short films that let leaders and teams see how a system works, not just read about it.",
    icon: "Presentation",
  },
  {
    title: "Voice and audio pipelines",
    detail: "Neural voice narration, caching and mixing, plus headless browser recording that turns an interactive demo into a video.",
    icon: "AudioLines",
  },
  {
    title: "Security and privacy by design",
    detail: "PII redaction, no production credentials in tools, per-step audit trails, and a publishing gate that keeps client detail off public material.",
    icon: "ShieldCheck",
  },
];
