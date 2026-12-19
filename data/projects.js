// Independent engineering projects. Copy is drawn from each repository's README on GitHub;
// keep claims to what the README states (simulated vendors, mock providers, fictional clients).

const projects = [
  {
    id: 'research-agent',
    title: 'Competitive Research Agent',
    pillars: ['AI Engineering'],
    summary: 'An AI agent that researches competitors and verifies claims against their cited sources.',
    problem:
      'A chatbot answers in seconds, but it invents details, and asking it to "cite sources" doesn\'t fix that: a model can attach a real URL to a claim the page never makes. The citation has to be checked by something other than the model that wrote it.',
    approach:
      'A LangGraph agent on Claude plans searches, picks real competitors, researches each one in parallel and extracts claims with a verbatim quote. Code then checks every quote against the cited page before it reaches the report, and flags anything it can’t confirm. Served as a web app, REST API, MCP server and CLI; 29 AWS resources from Terraform.',
    stack: ['Python', 'LangGraph', 'Claude API', 'FastAPI', 'Celery', 'PostgreSQL', 'MCP', 'Langfuse', 'Terraform', 'AWS ECS'],
    repo: 'https://github.com/jeffrey-almanzar/competitive-analysis-research-agent',
  },
  {
    id: 'onboarding-temporal',
    title: 'Employee Onboarding on Temporal',
    pillars: ['Backend', 'Architecture'],
    summary: 'Durable workflows that onboard and offboard employees across seven simulated external systems.',
    problem:
      'Onboarding waits weeks on people, touches seven systems with no shared transaction, and fails in ambiguous ways: a timeout doesn\'t say whether the account was created, and a blind retry can create a second one.',
    approach:
      'Each hire runs as a durable Temporal workflow: it waits for the signed contract with reminders and escalation, provisions five systems in parallel, and undoes completed steps in reverse if anything fails (the saga pattern). Every vendor call carries an idempotency key. The vendors are simulated by an AWS Lambda so each failure mode can be reproduced; the stack deploys to AWS with Terraform.',
    stack: ['TypeScript', 'NestJS', 'Temporal', 'PostgreSQL', 'AWS Lambda', 'Terraform', 'Prometheus', 'k6'],
    repo: 'https://github.com/jeffrey-almanzar/workflow-automation-platform',
  },
  {
    id: 'video-intelligence',
    title: 'Video Intelligence Platform',
    pillars: ['AI Engineering', 'Architecture'],
    summary: 'Turns long videos into a report and an AI chat that cites the exact moment.',
    problem:
      'Hours of podcasts, lectures and talks are hard to digest, and AI summaries are hard to trust when you can\'t see where an answer came from.',
    approach:
      'A NestJS modular monolith and a Python AI service connected by an event-driven pipeline on BullMQ, with idempotent jobs and hybrid RAG on pgvector. Whisper, LangGraph and Ollama run entirely on local models on a 16 GB laptop.',
    stack: ['NestJS', 'TypeScript', 'Python', 'LangGraph', 'BullMQ', 'PostgreSQL', 'pgvector', 'Ollama'],
    repo: 'https://github.com/jeffrey-almanzar/video-Intelligence-platform',
  },
  {
    id: 'fintech-events',
    title: 'Realtime FinTech Event Processing',
    pillars: ['Architecture', 'Backend'],
    summary: 'An event-driven payments backend in Go that keeps balances live and correct.',
    problem:
      'Financial apps often show stale balances because events are processed in slow batches. Keeping balances fast is easy; keeping them fast and correct through crashes, retries and duplicate deliveries is the hard part.',
    approach:
      'Events stream through Kafka partitioned by account, are applied idempotently in batched Postgres transactions, and are pushed to the browser the moment they commit. Withdrawals declined by a mock payment provider are refunded by Temporal workflows, kept off the main event path.',
    stack: ['Go', 'Kafka', 'PostgreSQL', 'Temporal', 'OpenTelemetry', 'Kubernetes', 'k6'],
    repo: 'https://github.com/jeffrey-almanzar/realtime-fintech-event-processing',
  },
  {
    id: 'legal-assistant',
    title: 'Legal Information Assistant',
    pillars: ['AI Engineering', 'Backend'],
    summary: 'A legal information assistant for a fictional Miami law firm that answers Florida law questions with the statutes behind them.',
    problem:
      'A general-purpose model can be confidently wrong about law that changes every year, and a firm can\'t vouch for answers it never reviewed. Some questions also need a specific, safe response rather than an answer.',
    approach:
      'Questions are embedded locally and matched against firm-approved answers in PostgreSQL with pgvector; Claude answers only from those and cites the statutes. Rate limits, API-key roles and an attorney feedback loop are built in. 39 AWS resources deployed with the CDK.',
    stack: ['Python', 'FastAPI', 'Claude API', 'PostgreSQL', 'pgvector', 'AWS CDK', 'ECS Fargate', 'GitHub Actions'],
    repo: 'https://github.com/jeffrey-almanzar/legal-assist-agent',
  },
];

export default projects;
