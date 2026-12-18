'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/config/site';
import { SERVICES } from '@/data/services';
import { buildMailtoHref } from '@/lib/mailto';

const SCOPE_OPTIONS = [
  'Architecture & Discovery Sprint',
  'Full Production Implementation',
  'Pilot Workflow / PoC',
  'Ongoing Managed AI Retainer',
];

export function ContactProposalForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: SERVICES[0].title,
    engagementScope: SCOPE_OPTIONS[1],
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const mailtoUrl = buildMailtoHref(
    `[Proposal Request] ${formData.service} — ${formData.company || 'Enterprise Inquiry'}`,
    [
      `Name: ${formData.name}`,
      `Corporate Email: ${formData.email}`,
      `Company / Organization: ${formData.company}`,
      `Service Pillar: ${formData.service}`,
      `Engagement Scope: ${formData.engagementScope}`,
      '',
      'Project Requirements & Timeline:',
      formData.message || '(Not specified)',
    ].join('\n')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setStatus('error');
      setErrorMessage(
        'Please complete all required fields (Full Name, Corporate Email, and Company).'
      );
      return;
    }

    if (!formData.email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid corporate email address.');
      return;
    }

    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
    }, 350);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs sm:p-8">
      <div className="mb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
          PROPOSAL &amp; SCOPING FORM
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-zinc-100">
          Request a B2B Proposal
        </h2>
        <p className="mt-1.5 text-sm text-zinc-400">
          Submit your requirements below to prepare a scoped inquiry for{' '}
          <span className="font-medium text-zinc-100">{siteConfig.email}</span>.
        </p>
      </div>

      {status === 'success' ? (
        <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-500/10 p-6 text-emerald-950">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
              &#10003;
            </span>
            <h3 className="text-base font-semibold">Proposal Request Prepared</h3>
          </div>
          <p className="text-sm leading-relaxed text-emerald-900">
            Thank you, <strong>{formData.name}</strong>. Your inquiry for{' '}
            <strong>{formData.company}</strong> is ready. Click below to send it directly via your
            email client to <strong>{siteConfig.email}</strong>—our engineering desk responds within 1
            business day.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500/100"
            >
              Send via Email Client ({siteConfig.email}) &rarr;
            </a>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="rounded-lg border border-emerald-300 bg-zinc-900/80 px-4 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5 text-sm">
          {status === 'error' ? (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
            >
              {errorMessage}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Alex Morgan"
                className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-slate-400 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Corporate Email <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-slate-400 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-company" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Company / Organization <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-company"
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="Acme Enterprise Ltd"
                className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-slate-400 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-scope" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Engagement Scope
              </label>
              <select
                id="contact-scope"
                name="engagementScope"
                value={formData.engagementScope}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-service" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Primary AI / LLM Service
            </label>
            <select
              id="contact-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
            >
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-zinc-300">
              Project Requirements &amp; Target Timeline
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Briefly describe your use case, data sources, compliance requirements, and target launch window..."
              className="w-full rounded-lg border border-slate-300 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-slate-400 focus:border-emerald-500 focus:bg-zinc-900/80 focus:outline-none"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              Routes directly to {siteConfig.email} &bull; No third-party tracking.
            </p>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-500/100 disabled:opacity-60"
            >
              {status === 'submitting' ? 'Preparing Proposal...' : 'Submit Proposal Request'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
