export interface ArchitecturePoint {
  label: string;
  description: string;
}

export interface ProjectArchitecture {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  overview: string;
  problemStatement: string;
  solution: string;
  architectureOverview: ArchitecturePoint[];
  keyFeatures: string[];
  techStack: string[];
  challengesAndImplementation: string;
  githubUrl: string;
  demoUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
  mobileOnly?: boolean;
}

export interface HeroMetric {
  target: string;
  decimals?: string;
  prefix?: string;
  suffix?: string;
  displayText: string;
  label: string;
}

export interface SkillPill {
  name: string;
  active?: boolean;
}

export interface SkillCategory {
  icon: string;
  title: string;
  revealDelay: string;
  pills: SkillPill[];
}

export interface SnapshotRow {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ExploringItem {
  icon: string;
  title: string;
  description: string;
  statusTag: string;
  revealDelay: string;
}

export interface CertificationItem {
  issuer: string;
  status: string;
  name: string;
  meta: string;
  credentialLabel: string;
  verifyUrl: string;
  revealDelay: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'WORKS', href: '#works' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'EXPLORING', href: '#exploring', mobileOnly: true },
  { label: 'CONTACT', href: '#contact' },
];

export const FOOTER_EXPLORE_LINKS: { label: string; href: string }[] = [
  { label: 'SELECTED WORKS', href: '#works' },
  { label: 'TECHNICAL ARSENAL', href: '#skills' },
  { label: 'ABOUT & PHILOSOPHY', href: '#about' },
  { label: 'CAREER PROGRESSION', href: '#experience' },
  { label: 'EDUCATION & CERTS', href: '#education' },
  { label: 'CURRENTLY EXPLORING', href: '#exploring' },
  { label: 'GET IN TOUCH', href: '#contact' },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    target: '1.5',
    decimals: '1',
    suffix: '+',
    displayText: '1.5+',
    label: 'Years Production Exp',
  },
  {
    target: '15',
    suffix: '+',
    displayText: '15+',
    label: 'Microservices & REST APIs',
  },
  {
    target: '100',
    prefix: 'Sub-',
    suffix: 'ms',
    displayText: 'Sub-100ms',
    label: 'Optimized Query Latency',
  },
  {
    target: '99.9',
    decimals: '1',
    suffix: '%',
    displayText: '99.9%',
    label: 'Clean Code & Test Mindset',
  },
];

export const PROJECT_ARCHITECTURES: Record<string, ProjectArchitecture> = {
  'project-1': {
    id: 'project-1',
    title: '[Zentix] E-Commerce Core & Distributed Order Engine',
    category: 'Backend Microservices • ASP.NET Core 8 & RabbitMQ',
    subtitle:
      'High-throughput distributed order placement and payment synchronization system modeled on CQRS and Event-Driven Architecture.',
    overview:
      'A distributed order placement and payment synchronization system modeled on Event-Driven Architecture and CQRS principles. Engineered to handle high-burst checkout traffic during flash sale events without causing lock contention or thread starvation across relational database tables.',
    problemStatement:
      'Traditional monolithic checkout pipelines suffered from SQL database row deadlocks during high-concurrency checkout bursts and lacked transactional guarantees across third-party payment gateways, causing inventory drift and ghost orders upon transient network drops.',
    solution:
      'Designed a decoupled microservices architecture with ASP.NET Core 8 and RabbitMQ using the Transactional Outbox pattern. Write commands emit domain events persisted within the same atomic database transaction, while a background publisher guarantees at-least-once message delivery even during network partitions.',
    architectureOverview: [
      {
        label: 'Clean Architecture & DDD:',
        description:
          'Pure domain layer encapsulating business invariants (Money value objects, Order aggregate root) with zero external ORM dependencies.',
      },
      {
        label: 'CQRS via MediatR:',
        description:
          'Command handlers mutate state and validate requests with FluentValidation pipeline behaviors; query handlers bypass domain tracking for high performance.',
      },
      {
        label: 'Transactional Outbox:',
        description:
          'Guarantees at-least-once delivery of order placement events to RabbitMQ message broker with automated Dead-Letter Queue (DLQ) retries.',
      },
      {
        label: 'Redis Cache-Aside:',
        description:
          'Distributed caching with pub/sub cache invalidation for hot product catalogs, reducing recurring SQL queries by 45%.',
      },
    ],
    keyFeatures: [
      'Idempotent payment webhook consumers preventing double-billing on transient retries.',
      'Optimistic concurrency control via SQL Server rowversion tokens preventing inventory overselling.',
      'Health check endpoints reporting live database, Redis, and RabbitMQ broker readiness to Docker orchestrator.',
      'Automated unit and integration test suite with xUnit, Moq, and WebApplicationFactory.',
    ],
    techStack: [
      'C# 12',
      'ASP.NET Core 8',
      'MediatR (CQRS)',
      'RabbitMQ',
      'EF Core',
      'SQL Server',
      'Redis',
      'Docker Compose',
      'xUnit',
      'FluentValidation',
    ],
    challengesAndImplementation:
      'Handling network partitions between the order microservice and third-party payment gateways was solved by implementing an idempotent payment webhook receiver paired with Polly retry policies and exponential backoff.',
    githubUrl: 'https://github.com/your-username/zentix-microservices',
    demoUrl: 'https://zentix-demo.your-domain.com/swagger',
  },
  'project-2': {
    id: 'project-2',
    title: '[Lumio] Multi-Tenant SaaS Financial Analytics API',
    category: 'SaaS Architecture • High-Speed Reporting & Dapper',
    subtitle:
      'Multi-tenant financial analytics and automated balance-sheet reporting API with strict tenant data isolation.',
    overview:
      'Enterprise SaaS backend catering to multi-tenant accounting and automated balance-sheet generation. Features strict tenant data isolation, role-based security, automated report pipelines, and hybrid ORM database performance.',
    problemStatement:
      'Enterprise clients required absolute data isolation compliance while reporting engines suffered 3-5 second query bottlenecks when calculating complex balance sheets across multi-million row transaction ledgers.',
    solution:
      'Implemented dynamic schema resolution and global query filters for multi-tenant isolation, combined with a hybrid ORM architecture: Entity Framework Core for transactional writes and raw Dapper queries for aggregated financial summaries.',
    architectureOverview: [
      {
        label: 'Tenant Isolation:',
        description:
          'Dynamic database schema resolution combined with EF Core global query filters ensuring zero cross-tenant data leakage.',
      },
      {
        label: 'Hybrid ORM Performance:',
        description:
          'EF Core for complex transactional writes and business rules, paired with Dapper for sub-50ms analytical queries.',
      },
      {
        label: 'Asynchronous Background Jobs:',
        description:
          'Hangfire worker instances executing monthly recurring billing tasks and PDF invoice generation without degrading API response times.',
      },
      {
        label: 'Security & RBAC:',
        description:
          'JWT Bearer token authentication containing tenant claim scopes, validated via custom ASP.NET Core authorization policies.',
      },
    ],
    keyFeatures: [
      'Dynamic schema resolution and tenant onboarding automation.',
      'Aggregated financial metric calculations achieving 10x faster query speeds over legacy queries.',
      'Automated invoice PDF generation offloaded to background Hangfire worker queues.',
      'Full audit trail logging tracking all sensitive ledger modifications.',
    ],
    techStack: [
      'C# 12',
      'ASP.NET Core',
      'PostgreSQL',
      'Dapper',
      'EF Core',
      'Hangfire',
      'JWT Auth',
      'FluentValidation',
      'xUnit',
    ],
    challengesAndImplementation:
      'Preventing cross-tenant data leaks was validated by building an automated test suite executing concurrent multi-tenant requests and verifying that tenant queries never crossed boundary schemas.',
    githubUrl: 'https://github.com/your-username/lumio-financial-saas',
    demoUrl: 'https://lumio-demo.your-domain.com',
  },
  'project-3': {
    id: 'project-3',
    title: '[Arkeo] Real-Time Logistics & Fleet Telemetry Hub',
    category: 'Full Stack & WebSockets • Blazor WASM & SignalR',
    subtitle:
      'High-throughput telemetry ingestion and live interactive visualization dashboard for commercial vehicle fleets.',
    overview:
      'High-throughput telemetry ingestion and visualization dashboard designed to monitor commercial vehicle fleet coordinates, engine diagnostic sensors, and driver status in real-time.',
    problemStatement:
      'Ingesting and streaming over 10,000 GPS coordinate packets per second without causing browser UI freezes, memory leaks, or dropped connections during intermittent mobile carrier outages.',
    solution:
      'Engineered bidirectional WebSocket pipelines with ASP.NET Core SignalR Hubs connected to an interactive Blazor WebAssembly frontend executing native C# code directly in the client browser with automated reconnection logic.',
    architectureOverview: [
      {
        label: 'Bi-directional Streaming:',
        description:
          'ASP.NET Core SignalR Hubs supporting concurrent WebSocket connections with automated fallback to Server-Sent Events.',
      },
      {
        label: 'Resilience & Heartbeats:',
        description:
          'Client-side auto-reconnection policies using exponential backoff to handle transient cellular drops in transit.',
      },
      {
        label: 'Blazor WebAssembly Frontend:',
        description:
          'Single-page client written in C# executing in the browser via WebAssembly, rendering dynamic map pins and live speed charts.',
      },
      {
        label: 'Structured Telemetry:',
        description:
          'Serilog structured events piped into Seq for instant latency monitoring and alert threshold triggers.',
      },
    ],
    keyFeatures: [
      'Real-time GPS coordinate streaming with SignalR Hubs under 50ms latency.',
      'Interactive Leaflet maps rendered with Blazor WebAssembly components.',
      'Client-side connection resilience featuring automated exponential backoff reconnection.',
      'Structured telemetry ingestion pipeline with Serilog and centralized Seq dashboards.',
    ],
    techStack: [
      'SignalR',
      'Blazor WASM',
      '.NET 8',
      'C# 12',
      'Leaflet Maps',
      'Serilog / Seq',
      'CSS3 Dark',
      'xUnit',
    ],
    challengesAndImplementation:
      'Preventing browser UI freezes from high message volume was solved by throttling UI render ticks to 60fps using a client-side channel queue and batching coordinate updates.',
    githubUrl: 'https://github.com/your-username/arkeo-fleet-telemetry',
    demoUrl: 'https://arkeo-demo.your-domain.com',
  },
  'project-4': {
    id: 'project-4',
    title: '[Novu] Modular Clean Architecture Starter Template',
    category: 'Enterprise Template & Open Source • DDD Baseline',
    subtitle:
      'Opinionated, production-ready solution starter for .NET 8 Web APIs enforcing Domain-Driven Design.',
    overview:
      'An opinionated, production-ready solution starter for .NET 8 Web APIs that enforces Domain-Driven Design (DDD) concepts, testability, and enterprise architectural standards out of the box.',
    problemStatement:
      'New backend projects frequently suffer from architectural drift, business logic bleeding into API controllers, unhandled exceptions, and poor automated testing foundations.',
    solution:
      'Architected a modular Clean Architecture solution blueprint featuring 4 isolated projects (Domain, Application, Infrastructure, API) configured with MediatR CQRS, RFC 7807 ProblemDetails middleware, and GitHub Actions CI/CD.',
    architectureOverview: [
      {
        label: 'Strict Layering:',
        description:
          'Clean 4-project structure: Domain (pure enterprise entities), Application (MediatR commands/queries/behaviors), Infrastructure (EF Core, email, storage), and API.',
      },
      {
        label: 'Result / Error Pattern:',
        description:
          'Functional Result<T> pattern eliminating throwing exceptions for known business rule violations.',
      },
      {
        label: 'Pre-configured Cross-Cutting Concerns:',
        description:
          'Serilog request logging, Global Exception Handler middleware (RFC 7807 ProblemDetails), and health check endpoints.',
      },
      {
        label: 'Automated Testing Harness:',
        description:
          'xUnit unit tests + WebApplicationFactory integration test suite running on every commit via GitHub Actions.',
      },
    ],
    keyFeatures: [
      '100% pure domain model with zero external dependencies.',
      'MediatR validation and logging pipeline behaviors pre-wired.',
      'RFC 7807 ProblemDetails standard error response format.',
      'Pre-configured Dockerfile and GitHub Actions CI/CD workflows.',
    ],
    techStack: [
      '.NET 8',
      'Clean Architecture',
      'MediatR',
      'FluentValidation',
      'EF Core',
      'Serilog',
      'xUnit',
      'Docker',
      'GitHub Actions',
    ],
    challengesAndImplementation:
      'Balancing strict architectural decoupling with developer speed was addressed by building reusable generic base command and query handlers along with scaffolding templates.',
    githubUrl: 'https://github.com/your-username/novu-clean-architecture',
    demoUrl: 'https://github.com/your-username/novu-clean-architecture#readme',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    icon: '{ }',
    title: 'Programming Languages',
    revealDelay: '1',
    pills: [
      { name: 'C# 12 / 11', active: true },
      { name: 'SQL (T-SQL, PL/pgSQL)', active: true },
      { name: 'JavaScript (ES6+)' },
      { name: 'TypeScript' },
      { name: 'HTML5 & CSS3' },
    ],
  },
  {
    icon: '⚙',
    title: 'Backend Development',
    revealDelay: '2',
    pills: [
      { name: 'ASP.NET Core 8', active: true },
      { name: 'RESTful Web APIs', active: true },
      { name: 'Minimal APIs' },
      { name: 'Entity Framework Core', active: true },
      { name: 'Dapper Micro-ORM' },
      { name: 'LINQ Expressions' },
      { name: 'SignalR Hubs' },
      { name: 'Hangfire Jobs' },
    ],
  },
  {
    icon: '◫',
    title: 'Architecture & Design',
    revealDelay: '3',
    pills: [
      { name: 'Clean Architecture', active: true },
      { name: 'CQRS (MediatR)', active: true },
      { name: 'SOLID Principles' },
      { name: 'Domain-Driven Design (DDD)' },
      { name: 'Result / Error Pattern' },
      { name: 'Transactional Outbox' },
      { name: 'Repository & Unit of Work' },
    ],
  },
  {
    icon: '⚛',
    title: 'Databases & Caching',
    revealDelay: '4',
    pills: [
      { name: 'Microsoft SQL Server', active: true },
      { name: 'PostgreSQL', active: true },
      { name: 'Redis Distributed Cache', active: true },
      { name: 'Execution Plan Profiling' },
      { name: 'Indexing Strategies' },
      { name: 'Database Migrations' },
    ],
  },
  {
    icon: '☁',
    title: 'Cloud & DevOps',
    revealDelay: '1',
    pills: [
      { name: 'Microsoft Azure (App Services)', active: true },
      { name: 'Azure SQL Database', active: true },
      { name: 'Docker Multi-Stage Builds', active: true },
      { name: 'GitHub Actions CI/CD' },
      { name: 'Azure Blob Storage' },
      { name: 'Linux Containers' },
    ],
  },
  {
    icon: '▣',
    title: 'Frontend Development',
    revealDelay: '2',
    pills: [
      { name: 'Blazor WebAssembly', active: true },
      { name: 'Razor Components' },
      { name: 'Vanilla JavaScript (ES6+)' },
      { name: 'Modern Semantic HTML5' },
      { name: 'CSS3 Flexbox & Grid' },
      { name: 'Responsive Web Layouts' },
    ],
  },
  {
    icon: '✓',
    title: 'Testing & QA',
    revealDelay: '3',
    pills: [
      { name: 'xUnit Test Runner', active: true },
      { name: 'Moq Mocking Framework', active: true },
      { name: 'FluentAssertions' },
      { name: 'WebApplicationFactory' },
      { name: 'Integration Testing' },
      { name: 'Test-Driven Mindset' },
    ],
  },
  {
    icon: '🔧',
    title: 'Development Tools',
    revealDelay: '4',
    pills: [
      { name: 'Visual Studio 2022', active: true },
      { name: 'Visual Studio Code', active: true },
      { name: 'Git & GitHub' },
      { name: 'Postman & Swagger/OpenAPI' },
      { name: 'Docker Desktop' },
      { name: 'Serilog / Seq Telemetry' },
    ],
  },
];

export const ABOUT_FOCUS_TAGS: string[] = [
  'Distributed Systems',
  'High-Throughput APIs',
  'Cloud Resilience',
  'Performance Profiling',
];

export const DEVELOPER_SNAPSHOT: SnapshotRow[] = [
  { label: 'Role Focus', value: '.NET Backend & Microservices' },
  { label: 'Experience', value: '1.5+ Years Production Experience' },
  { label: 'Primary Languages', value: 'C# 12, SQL, JavaScript' },
  { label: 'Primary Framework', value: 'ASP.NET Core 8 Web API' },
  { label: 'Architecture', value: 'Clean Architecture • CQRS • DDD' },
  { label: 'Availability', value: 'Open to Full-Time • Hybrid / Remote', highlight: true },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: 'MICROSOFT',
    status: 'VERIFIED',
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    meta: 'Cloud architecture concepts, Azure security, governance, and SLA reliability standards.',
    credentialLabel: 'ID: AZ-900-XXXXX',
    verifyUrl: 'https://learn.microsoft.com/',
    revealDelay: '1',
  },
  {
    issuer: 'ENTERPRISE .NET ACADEMY',
    status: 'COMPLETED',
    name: 'Clean Architecture & Domain-Driven Design in .NET',
    meta: 'Enterprise solution structuring, MediatR CQRS pipelines, Result Pattern, and testable domain modeling.',
    credentialLabel: 'Credential: CAD-NET-8821',
    verifyUrl: 'https://github.com/your-username',
    revealDelay: '2',
  },
  {
    issuer: 'DISTRIBUTED SYSTEMS INSTITUTE',
    status: 'COMPLETED',
    name: 'Event-Driven Microservices & RabbitMQ Messaging',
    meta: 'Asynchronous bus topologies, outbox persistence, consumer idempotency, and dead-letter queue resilience.',
    credentialLabel: 'Credential: EDM-RBMQ-4109',
    verifyUrl: 'https://github.com/your-username',
    revealDelay: '3',
  },
];

export const EXPLORING_ITEMS: ExploringItem[] = [
  {
    icon: '⚡',
    title: '.NET 9 & C# 13',
    description:
      'Investigating Ahead-of-Time (Native AOT) compilation enhancements, new collection expression capabilities, and LINQ performance boosts.',
    statusTag: 'Runtime Exploration',
    revealDelay: '1',
  },
  {
    icon: '🌐',
    title: '.NET Aspire',
    description:
      'Prototyping cloud-native distributed application orchestration, standardized telemetry dashboards, and multi-container service discovery.',
    statusTag: 'Architecture Pattern',
    revealDelay: '2',
  },
  {
    icon: '📜',
    title: 'MassTransit & Sagas',
    description:
      'Deepening knowledge of complex choreography-based and orchestration-based state machines with event-driven message brokers.',
    statusTag: 'Distributed Systems',
    revealDelay: '3',
  },
  {
    icon: '🤖',
    title: 'AI via Semantic Kernel',
    description:
      'Integrating Microsoft Semantic Kernel into ASP.NET Core APIs for retrieval-augmented generation (RAG) and intelligent backend automation.',
    statusTag: 'AI Engineering',
    revealDelay: '4',
  },
];
