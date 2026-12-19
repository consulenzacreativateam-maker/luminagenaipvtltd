export function SecurityShieldSvg() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-white">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
          LUMINAGEN AI SECURITY &amp; GOVERNANCE
        </p>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          ZERO-TRUST VPC
        </span>
      </div>

      <svg
        role="img"
        aria-label="LUMINAGEN AI Security and Governance architecture with Identity RBAC, PII Masking, and Encrypted Zero-Retention Inference"
        viewBox="0 0 760 190"
        className="mt-4 h-auto w-full"
      >
        <defs>
          <linearGradient id="lumina-shield-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect
          x="8"
          y="8"
          width="744"
          height="174"
          rx="14"
          fill="url(#lumina-shield-grad)"
          stroke="#27272a"
        />

        {/* Central Shield Emblem */}
        <g transform="translate(36, 42)">
          <path
            d="M44 6 L80 20 V52 C80 76 64 96 44 104 C24 96 8 76 8 52 V20 Z"
            fill="#09090b"
            stroke="#10b981"
            strokeWidth="2"
          />
          <path
            d="M32 52 L41 61 L58 42"
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Three Governance Pillars */}
        <g>
          <rect x="148" y="28" width="184" height="134" rx="12" fill="#09090b" stroke="#27272a" />
          <text x="166" y="54" fill="#34d399" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            01 / ACCESS CONTROL
          </text>
          <text x="166" y="80" fill="#f4f4f5" fontSize="14" fontWeight="600">
            Corporate SSO &amp; RBAC
          </text>
          <text x="166" y="104" fill="#a1a1aa" fontSize="11">
            Scoped API tokens, tenant
          </text>
          <text x="166" y="120" fill="#a1a1aa" fontSize="11">
            isolation, and immutable
          </text>
          <text x="166" y="136" fill="#a1a1aa" fontSize="11">
            audit trails.
          </text>
        </g>

        <g>
          <rect x="350" y="28" width="184" height="134" rx="12" fill="#09090b" stroke="#10b981" strokeWidth="1.5" />
          <text x="368" y="54" fill="#34d399" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            02 / DATA PROTECTION
          </text>
          <text x="368" y="80" fill="#f4f4f5" fontSize="14" fontWeight="600">
            PII Redaction &amp; Policy
          </text>
          <text x="368" y="104" fill="#a1a1aa" fontSize="11">
            Automated entity masking,
          </text>
          <text x="368" y="120" fill="#a1a1aa" fontSize="11">
            schema validation, and
          </text>
          <text x="368" y="136" fill="#a1a1aa" fontSize="11">
            prompt-injection guards.
          </text>
        </g>

        <g>
          <rect x="552" y="28" width="184" height="134" rx="12" fill="#09090b" stroke="#06b6d4" strokeWidth="1.5" />
          <text x="570" y="54" fill="#22d3ee" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            03 / INFRASTRUCTURE
          </text>
          <text x="570" y="80" fill="#f4f4f5" fontSize="14" fontWeight="600">
            Zero-Retention VPC
          </text>
          <text x="570" y="104" fill="#a1a1aa" fontSize="11">
            Private vector storage,
          </text>
          <text x="570" y="120" fill="#a1a1aa" fontSize="11">
            TLS 1.3 in transit, and
          </text>
          <text x="570" y="136" fill="#a1a1aa" fontSize="11">
            zero model training on data.
          </text>
        </g>
      </svg>
    </div>
  );
}
