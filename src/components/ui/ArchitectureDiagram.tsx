import type { DiagramId } from '@/data/case-studies';

interface DiagramNode {
  label: string;
  sublabel: string;
}

const DIAGRAM_FLOWS: Record<DiagramId, { title: string; nodes: DiagramNode[] }> = {
  'fintech-gateway': {
    title: 'ARCHITECTURE BLUEPRINT // PRIVATE LLM GATEWAY',
    nodes: [
      { label: 'Product Squads', sublabel: 'REST / SDK Clients' },
      { label: 'PII & Quota Proxy', sublabel: 'Redaction + Rate Limit' },
      { label: 'Tiered Router', sublabel: 'Failover + Redis Cache' },
      { label: 'Zero-Retention LLMs', sublabel: 'OpenAI / Anthropic / Gemini' },
    ],
  },
  'legal-rag': {
    title: 'ARCHITECTURE BLUEPRINT // ISOLATED VPC RAG',
    nodes: [
      { label: '180k+ Documents', sublabel: 'Ingestion + Chunking' },
      { label: 'Hybrid Index', sublabel: 'Vector + BM25 + ACLs' },
      { label: 'Re-Ranker & Guard', sublabel: 'SSO Scope + Citation Gate' },
      { label: 'Analyst Brief', sublabel: 'Clause-Cited Output' },
    ],
  },
  'logistics-pipeline': {
    title: 'ARCHITECTURE BLUEPRINT // DOCUMENT AUTOMATION',
    nodes: [
      { label: 'Carrier PDFs', sublabel: 'Invoices & Bills of Lading' },
      { label: 'Vision Extraction', sublabel: 'Structured JSON Schema' },
      { label: 'Confidence Gate', sublabel: 'Auto-Pass vs. Review' },
      { label: 'ERP Reconciliation', sublabel: 'Idempotent Ledger Sync' },
    ],
  },
  'saas-copilot': {
    title: 'ARCHITECTURE BLUEPRINT // OPS ESCALATION COPILOT',
    nodes: [
      { label: 'Support Tickets', sublabel: 'Logs + Incident Context' },
      { label: 'Incremental RAG', sublabel: 'Release Notes + Runbooks' },
      { label: 'Eval & Guardrails', sublabel: 'Policy & Tone Verification' },
      { label: 'Drafted Resolution', sublabel: 'Engineer Review & Send' },
    ],
  },
};

export function ArchitectureDiagram({ diagramId }: { diagramId: DiagramId }) {
  const flow = DIAGRAM_FLOWS[diagramId];

  return (
    <div className="rounded-xl border border-slate-800 bg-zinc-950 p-5 text-slate-100">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-emerald-400">
          {flow.title}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Static Spec
        </span>
      </div>

      <svg
        role="img"
        aria-label={flow.title}
        viewBox="0 0 820 120"
        className="h-auto w-full"
      >
        <defs>
          <marker
            id={`arrow-${diagramId}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8" />
          </marker>
        </defs>

        {flow.nodes.map((node, index) => {
          const x = 10 + index * 205;
          const y = 18;
          const width = 180;
          const height = 84;

          return (
            <g key={node.label}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx={10}
                fill="#0f172a"
                stroke="#334155"
                strokeWidth={1.5}
              />
              <rect
                x={x}
                y={y}
                width={width}
                height={4}
                rx={2}
                fill={index === 3 ? '#22d3ee' : '#6366f1'}
              />
              <text
                x={x + 14}
                y={y + 36}
                fill="#f8fafc"
                fontSize="13"
                fontWeight="600"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                {node.label}
              </text>
              <text
                x={x + 14}
                y={y + 58}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {node.sublabel}
              </text>
              {index < flow.nodes.length - 1 ? (
                <line
                  x1={x + width + 4}
                  y1={y + height / 2}
                  x2={x + width + 21}
                  y2={y + height / 2}
                  stroke="#818cf8"
                  strokeWidth={1.75}
                  markerEnd={`url(#arrow-${diagramId})`}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
