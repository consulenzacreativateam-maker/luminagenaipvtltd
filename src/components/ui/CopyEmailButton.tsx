'use client';

import { useState } from 'react';

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-zinc-900/80 px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-slate-100"
    >
      {copied ? 'Copied to Clipboard' : 'Copy Email Address'}
    </button>
  );
}
