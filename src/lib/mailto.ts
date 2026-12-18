import { siteConfig } from '@/config/site';

export interface InquiryTemplate {
  id: string;
  title: string;
  badge: string;
  description: string;
  subject: string;
  body: string;
}

/**
 * Builds a properly URL-encoded mailto: link targeting the configured corporate inbox.
 */
export function buildMailtoHref(
  subject: string,
  body: string,
  recipient: string = siteConfig.email
): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
}

export const INQUIRY_TEMPLATES: InquiryTemplate[] = [
  {
    id: 'architecture-proposal',
    title: 'Technical Architecture Proposal',
    badge: 'Discovery & Scoping',
    description:
      'Request a formal B2B architecture blueprint, timeline, and fixed-scope statement of work for your AI initiative.',
    subject: 'Technical Proposal Request — LUMINAGEN AI PRIVATE LIMITED',
    body: [
      'Hello LUMINAGEN AI Engineering Team,',
      '',
      'We would like to request a technical proposal for an enterprise AI / LLM engagement.',
      '',
      'Company Name:',
      'Primary Objective (LLM Gateway / Private RAG / Workflow Agents / Managed Ops):',
      'Target Timeline & Compliance Requirements:',
      'Billing / Procurement Contact:',
    ].join('\n'),
  },
  {
    id: 'llm-api-scope',
    title: 'LLM API & Gateway Integration',
    badge: 'API Engineering',
    description:
      'Scope a multi-model routing layer, fallback orchestration, token cost telemetry, and enterprise rate-limiting setup.',
    subject: 'LLM API Gateway Integration Scope',
    body: [
      'Hello LUMINAGEN AI Engineering Team,',
      '',
      'We are looking to integrate or consolidate LLM APIs across our production systems.',
      '',
      'Company Name:',
      'Current Models / Providers:',
      'Estimated Monthly Token Volume:',
      'Security / VPC Requirements:',
    ].join('\n'),
  },
  {
    id: 'managed-retainer',
    title: 'Enterprise Managed AI Retainer',
    badge: 'Ongoing SLA',
    description:
      'Inquire about ongoing model evaluation, guardrail tuning, prompt/retrieval governance, and 24/7 production SLA.',
    subject: 'Enterprise Managed AI Operations Retainer',
    body: [
      'Hello LUMINAGEN AI Engineering Team,',
      '',
      'We are interested in an ongoing managed AI operations and governance retainer.',
      '',
      'Company Name:',
      'Existing AI Stack:',
      'SLA & Support Expectations:',
      'Preferred Retainer Start Date:',
    ].join('\n'),
  },
];
