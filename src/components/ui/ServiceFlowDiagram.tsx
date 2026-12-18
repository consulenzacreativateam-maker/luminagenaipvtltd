interface FlowStep {
  label: string;
  sub: string;
}

const SERVICE_FLOWS: Record<string, { title: string; accent: string; steps: FlowStep[] }> = {
  'llm-api-gateways': {
    title: 'GATEWAY ROUTING FLOW',
    accent: '#6366f1',
    steps: [
      { label: 'Client Apps', sub: 'Unified SDK' },
      { label: 'PII & Quota', sub: 'Redact + Limit' },
      { label: 'Smart Router', sub: 'Cache + Failover' },
      { label: 'Model Pool', sub: 'Zero Retention' },
    ],
  },
  'enterprise-rag': {
    title: 'PRIVATE RAG PIPELINE',
    accent: '#0891b2',
    steps: [
      { label: 'Docs & Wikis', sub: 'PDF / SharePoint' },
      { label: 'Hybrid Index', sub: 'Vector + BM25' },
      { label: 'RBAC Filter', sub: 'SSO Permissions' },
      { label: 'Cited Brief', sub: 'Verified Sources' },
    ],
  },
  'workflow-agents': {
    title: 'AGENT EXECUTION LOOP',
    accent: '#10b981',
    steps: [
      { label: 'Incoming Doc', sub: 'Invoice / Ticket' },
      { label: 'Extract JSON', sub: 'Schema Guard' },
      { label: 'Human Gate', sub: 'Confidence Check' },
      { label: 'ERP / CRM', sub: 'Audit Logged' },
    ],
  },
  'managed-ai-ops': {
    title: 'GOVERNANCE & SLA LOOP',
    accent: '#8b5cf6',
    steps: [
      { label: 'Live Traffic', sub: 'Telemetry Trace' },
      { label: 'Guardrails', sub: 'Injection Check' },
      { label: 'Eval Suite', sub: 'Drift Detection' },
      { label: 'SLA Report', sub: 'Monthly Tuning' },
    ],
  },
};

export function ServiceFlowDiagram({ slug }: { slug: string }) {
  const flow = SERVICE_FLOWS[slug] ?? SERVICE_FLOWS['llm-api-gateways'];

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-950 p-4 text-white">
      <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-indigo-300">
          {flow.title}
        </span>
        <span className="font-mono text-[10px] text-slate-500">VECTOR PIPELINE</span>
      </div>
      <svg
        role="img"
        aria-label={flow.title}
        viewBox="0 0 760 88"
        className="h-auto w-full"
      >
        <defs>
          <marker
            id={`svc-arrow-${slug}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={flow.accent} />
          </marker>
        </defs>
        {flow.steps.map((step, idx) => {
          const x = 8 + idx * 192;
          return (
            <g key={step.label}>
              <rect
                x={x}
                y="10"
                width="166"
                height="66"
                rx="10"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.25"
              />
              <rect x={x} y="10" width="166" height="3.5" rx="2" fill={flow.accent} />
              <text x={x + 14} y="37" fill="#f8fafc" fontSize="12.5" fontWeight="600">
                {step.label}
              </text>
              <text
                x={x + 14}
                y="57"
                fill="#94a3b8"
                fontSize="10.5"
                fontFamily="ui-monospace, monospace"
              >
                {step.sub}
              </text>
              {idx < flow.steps.length - 1 ? (
                <line
                  x1={x + 168}
                  y1="43"
                  x2={x + 188}
                  y2="43"
                  stroke={flow.accent}
                  strokeWidth="1.75"
                  markerEnd={`url(#svc-arrow-${slug})`}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
