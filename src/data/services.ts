export interface ServiceItem {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  deliverables: string[];
  useCases: string[];
  engagementModel: string;
  inquirySubject: string;
  inquiryBody: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'llm-api-gateways',
    eyebrow: '01 / API INFRASTRUCTURE',
    title: 'Custom LLM API Integration & Multi-Model Gateways',
    summary:
      'Unify OpenAI, Anthropic, Gemini, and private open-weights models behind a resilient, auditable enterprise API gateway with automatic failover, semantic caching, and department-level cost attribution.',
    deliverables: [
      'Unified multi-provider routing layer with deterministic fallback chains',
      'Per-tenant rate limiting, token quotas, and chargeback telemetry',
      'PII redaction middleware and zero-data-retention provider enforcement',
      'Structured JSON schema validation and tool-calling reliability wrappers',
    ],
    useCases: [
      'Consolidating fragmented team API keys into one governed gateway',
      'Eliminating single-vendor outages during peak enterprise workloads',
      'Cutting inference spend by 30–50% via tiered model routing',
    ],
    engagementModel: 'Fixed-Scope Architecture & Delivery Sprint (4–6 Weeks)',
    inquirySubject: 'Scope Inquiry: Custom LLM API & Gateway Integration',
    inquiryBody:
      'Hello LUMINAGEN AI Team,\n\nWe would like to scope a Custom LLM API & Multi-Model Gateway engagement.\n\nCompany:\nTarget Providers:\nTimeline:',
  },
  {
    slug: 'enterprise-rag',
    eyebrow: '02 / PRIVATE KNOWLEDGE',
    title: 'Enterprise RAG & Private Knowledge Systems',
    summary:
      'Turn internal documentation, contracts, SOPs, and engineering wikis into citation-backed retrieval pipelines with strict role-based access control (RBAC) and zero external model training.',
    deliverables: [
      'Automated ingestion & semantic chunking for PDF, DOCX, Confluence, and SharePoint',
      'Hybrid vector + BM25 retrieval with cross-encoder re-ranking',
      'Document-level ACL enforcement mirroring your identity provider',
      'Citation verification and hallucination-rate benchmarking suite',
    ],
    useCases: [
      'Legal, compliance, and policy lookup with verifiable clause citations',
      'Internal engineering and technical support knowledge assistants',
      'Due-diligence and M&A document synthesis inside private VPCs',
    ],
    engagementModel: 'Discovery Blueprint + Production Implementation (6–8 Weeks)',
    inquirySubject: 'Scope Inquiry: Enterprise RAG & Private Knowledge System',
    inquiryBody:
      'Hello LUMINAGEN AI Team,\n\nWe would like to scope an Enterprise RAG / Private Knowledge System.\n\nCompany:\nData Sources & Volume:\nAccess Control Requirements:',
  },
  {
    slug: 'workflow-agents',
    eyebrow: '03 / AUTONOMOUS OPERATIONS',
    title: 'Autonomous Workflow & Back-Office Agents',
    summary:
      'Deploy deterministic, human-in-the-loop AI agents that automate high-volume document extraction, invoice reconciliation, ticket triage, and ERP/CRM orchestration with full audit trails.',
    deliverables: [
      'Multi-step agent state machines with confidence thresholds and human approval gates',
      'Automated invoice, purchase order, and bill-of-lading extraction pipelines',
      'Idempotent webhook & REST/GraphQL connectors to ERP, CRM, and billing systems',
      'Replayable execution logs for compliance and finance auditability',
    ],
    useCases: [
      'Accounts payable invoice matching and exception routing',
      'Logistics customs & freight document verification',
      'Enterprise support L1/L2 triage and structured escalation',
    ],
    engagementModel: 'Pilot Workflow + Full Production Rollout',
    inquirySubject: 'Scope Inquiry: Autonomous Workflow & Back-Office Agents',
    inquiryBody:
      'Hello LUMINAGEN AI Team,\n\nWe would like to scope an Autonomous Workflow / Back-Office Agent pipeline.\n\nCompany:\nTarget Workflow:\nMonthly Document/Ticket Volume:',
  },
  {
    slug: 'managed-ai-ops',
    eyebrow: '04 / GOVERNANCE & RETAINERS',
    title: 'Managed AI Infrastructure & Governance',
    summary:
      'Protect production AI systems post-launch with continuous evaluation pipelines, prompt/model drift monitoring, security guardrails, and dedicated B2B engineering retainers.',
    deliverables: [
      'Automated regression & quality evaluation runs on every model or prompt update',
      'Prompt-injection, toxicity, and data-exfiltration guardrail layers',
      'Latency, error-rate, and unit-economics observability dashboards',
      'Quarterly model-upgrade migrations and dedicated SLA response',
    ],
    useCases: [
      'Regulated enterprises requiring ongoing AI risk and audit reporting',
      'High-growth SaaS teams needing senior AI ops without full-time headcount',
      'Continuous cost & latency optimization as foundation models evolve',
    ],
    engagementModel: 'Monthly B2B Managed Retainer with SLA',
    inquirySubject: 'Scope Inquiry: Managed AI Infrastructure & Governance Retainer',
    inquiryBody:
      'Hello LUMINAGEN AI Team,\n\nWe would like to discuss a Managed AI Infrastructure & Governance retainer.\n\nCompany:\nCurrent Production Systems:\nPreferred SLA Tier:',
  },
];
