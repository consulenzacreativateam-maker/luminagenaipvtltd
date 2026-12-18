export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICE_LINKS: NavLink[] = [
  { label: 'LLM API Gateways', href: '/services/#llm-api-gateways' },
  { label: 'Enterprise RAG', href: '/services/#enterprise-rag' },
  { label: 'Workflow Agents', href: '/services/#workflow-agents' },
  { label: 'Managed AI Ops', href: '/services/#managed-ai-ops' },
];
