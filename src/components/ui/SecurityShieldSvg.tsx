export function SecurityShieldSvg() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-zinc-950 p-6 text-white">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
        SECURITY &amp; GOVERNANCE BOUNDARY
      </p>
      <svg
        role="img"
        aria-label="Private VPC Security Boundary showing Role-Based Access, PII Redaction, and Zero-Retention LLM APIs"
        viewBox="0 0 760 150"
        className="mt-4 h-auto w-full"
      >
        <rect x="8" y="10" width="744" height="130" rx="14" fill="#0f172a" stroke="#334155" strokeDasharray="6 4" />
        <text x="26" y="34" fill="#94a3b8" fontSize="10" fontFamily="ui-monospace, monospace">
          CLIENT PRIVATE VPC / CLOUD BOUNDARY
        </text>

        <rect x="26" y="48" width="160" height="72" rx="10" fill="#020617" stroke="#475569" />
        <text x="106" y="79" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="600">Corporate SSO</text>
        <text x="106" y="99" textAnchor="middle" fill="#94a3b8" fontSize="11">RBAC &amp; Audit Logs</text>

        <path d="M192 84h28" stroke="#818cf8" strokeWidth="2" />
        <rect x="224" y="48" width="160" height="72" rx="10" fill="#020617" stroke="#6366f1" />
        <text x="304" y="79" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="600">PII Guardrail</text>
        <text x="304" y="99" textAnchor="middle" fill="#a5b4fc" fontSize="11">Masking &amp; Schema</text>

        <path d="M390 84h28" stroke="#818cf8" strokeWidth="2" />
        <rect x="422" y="48" width="160" height="72" rx="10" fill="#020617" stroke="#475569" />
        <text x="502" y="79" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="600">Private Vector DB</text>
        <text x="502" y="99" textAnchor="middle" fill="#94a3b8" fontSize="11">Encrypted Storage</text>

        <path d="M588 84h24" stroke="#22d3ee" strokeWidth="2" />
        <rect x="616" y="48" width="120" height="72" rx="10" fill="#020617" stroke="#22d3ee" />
        <text x="676" y="79" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="600">Zero-Retention</text>
        <text x="676" y="99" textAnchor="middle" fill="#cbd5e1" fontSize="11">LLM Endpoints</text>
      </svg>
    </div>
  );
}
