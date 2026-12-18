export type DiagramId =
  | 'fintech-gateway'
  | 'legal-rag'
  | 'logistics-pipeline'
  | 'saas-copilot';

export interface CaseStudyItem {
  slug: string;
  industry: string;
  title: string;
  engagementType: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  stack: string[];
  diagramId: DiagramId;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'fintech-multi-model-gateway',
    industry: 'FinTech & Payments',
    title: 'Multi-Model LLM Gateway & Spend Governance',
    engagementType: 'Architecture + 6-Week Delivery',
    challenge:
      'A B2B payments processor had four product squads calling separate LLM APIs directly without centralized PII scrubbing, fallback routing, or per-client cost tracking—creating compliance exposure and unpredictable monthly inference bills.',
    solution:
      'LUMINAGEN AI engineered a unified LLM API gateway deployed inside the client’s private cloud. All requests pass through deterministic PII redaction, tiered model routing (fast classification vs. frontier reasoning), automatic cross-provider failover, and real-time token-cost attribution.',
    outcomes: [
      '42% reduction in monthly LLM API spend via tiered routing and caching',
      '99.98% gateway availability across primary and secondary model providers',
      '100% auditability with zero-retention upstream API agreements enforced',
    ],
    stack: ['TypeScript Gateway', 'OpenAI + Anthropic + Gemini', 'Redis Semantic Cache', 'OpenTelemetry'],
    diagramId: 'fintech-gateway',
  },
  {
    slug: 'legal-compliance-private-rag',
    industry: 'Legal & Compliance',
    title: 'Citation-Backed Private RAG Knowledge Platform',
    engagementType: 'Discovery + 8-Week Implementation',
    challenge:
      'An international advisory firm needed analysts to query 180,000+ confidential contracts and regulatory filings without risking data leakage or unverified AI hallucinations.',
    solution:
      'We built an isolated VPC retrieval architecture combining hybrid dense/sparse indexing, strict document-level RBAC inherited from corporate SSO, and mandatory inline citation verification before any response is surfaced.',
    outcomes: [
      '68% faster contract due-diligence and regulatory clause review',
      'Zero ungrounded claims in production QA benchmarks (strict citation gating)',
      'Full SOC-aligned access isolation across regional practice groups',
    ],
    stack: ['Python Ingestion Pipeline', 'Hybrid Vector + BM25', 'SSO / RBAC Filter', 'Private VPC'],
    diagramId: 'legal-rag',
  },
  {
    slug: 'logistics-invoice-automation',
    industry: 'Global Logistics',
    title: 'Automated Invoice & Customs Document Pipeline',
    engagementType: 'Pilot + Production Rollout',
    challenge:
      'Operations teams manually keyed thousands of multi-format carrier invoices, bills of lading, and customs manifests each week, leading to billing delays and reconciliation errors.',
    solution:
      'LUMINAGEN AI delivered an asynchronous extraction and validation pipeline using vision-capable LLMs paired with deterministic ERP cross-checks and a confidence-gated human review queue.',
    outcomes: [
      '85% straight-through processing rate with schema-validated ERP payloads',
      '4x faster accounts-payable reconciliation cycle',
      'Complete line-item audit trail linking every extracted field to source page coordinates',
    ],
    stack: ['Vision LLM Extraction', 'JSON Schema Guardrails', 'ERP Webhook Bridge', 'Audit Queue'],
    diagramId: 'logistics-pipeline',
  },
  {
    slug: 'saas-customer-ops-copilot',
    industry: 'Enterprise B2B SaaS',
    title: 'Customer Operations & Escalation Copilot',
    engagementType: 'Implementation + Managed Retainer',
    challenge:
      'Technical support engineers spent excessive time correlating customer tickets against release notes, API logs, and historical incident post-mortems.',
    solution:
      'We integrated a grounded triage and drafting assistant directly into the client’s ticketing workflow, backed by automated evaluation suites that verify response accuracy on every weekly knowledge-base sync.',
    outcomes: [
      '37% reduction in median time-to-resolution on L2 technical tickets',
      'Consistent adherence to enterprise security and tone policies',
      'Ongoing managed evaluation retainer keeping accuracy above 96% across model updates',
    ],
    stack: ['Ticketing API Integration', 'Incremental RAG Sync', 'Automated Eval Suite', 'Guardrail Proxy'],
    diagramId: 'saas-copilot',
  },
];
