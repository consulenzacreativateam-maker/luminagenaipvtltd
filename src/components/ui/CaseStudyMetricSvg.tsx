import type { DiagramId } from '@/data/case-studies';

interface MetricSpec {
  primaryLabel: string;
  primaryValue: string;
  beforePct: number;
  afterPct: number;
  beforeLabel: string;
  afterLabel: string;
  accent: string;
}

const METRICS: Record<DiagramId, MetricSpec> = {
  'fintech-gateway': {
    primaryLabel: 'Monthly Inference Spend',
    primaryValue: '-42%',
    beforePct: 100,
    afterPct: 58,
    beforeLabel: 'Before (Direct Keys)',
    afterLabel: 'After (LUMINAGEN AI Gateway)',
    accent: '#10b981',
  },
  'legal-rag': {
    primaryLabel: 'Contract Review Time',
    primaryValue: '-68%',
    beforePct: 100,
    afterPct: 32,
    beforeLabel: 'Before (Manual Search)',
    afterLabel: 'After (Cited VPC RAG)',
    accent: '#0891b2',
  },
  'logistics-pipeline': {
    primaryLabel: 'Straight-Through Automation',
    primaryValue: '85%',
    beforePct: 22,
    afterPct: 85,
    beforeLabel: 'Before (Manual Keying)',
    afterLabel: 'After (Vision + Guardrails)',
    accent: '#10b981',
  },
  'saas-copilot': {
    primaryLabel: 'L2 Ticket Resolution Time',
    primaryValue: '-37%',
    beforePct: 100,
    afterPct: 63,
    beforeLabel: 'Before (Manual Triage)',
    afterLabel: 'After (Ops Copilot)',
    accent: '#8b5cf6',
  },
};

export function CaseStudyMetricSvg({ diagramId }: { diagramId: DiagramId }) {
  const m = METRICS[diagramId];
  const beforeW = Math.round((m.beforePct / 100) * 280);
  const afterW = Math.round((m.afterPct / 100) * 280);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          {m.primaryLabel}
        </span>
        <span
          className="font-mono text-sm font-bold"
          style={{ color: m.accent }}
        >
          {m.primaryValue}
        </span>
      </div>
      <svg
        role="img"
        aria-label={`${m.primaryLabel} comparison: ${m.beforeLabel} vs ${m.afterLabel}`}
        viewBox="0 0 320 76"
        className="mt-3 h-auto w-full"
      >
        <text x="0" y="14" fill="#64748b" fontSize="10.5">
          {m.beforeLabel}
        </text>
        <rect x="0" y="20" width="280" height="10" rx="5" fill="#e2e8f0" />
        <rect x="0" y="20" width={beforeW} height="10" rx="5" fill="#94a3b8" />

        <text x="0" y="50" fill="#0f172a" fontSize="10.5" fontWeight="600">
          {m.afterLabel}
        </text>
        <rect x="0" y="56" width="280" height="10" rx="5" fill="#e2e8f0" />
        <rect x="0" y="56" width={afterW} height="10" rx="5" fill={m.accent} />
      </svg>
    </div>
  );
}
