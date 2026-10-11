'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/profile';

interface CopyEmailButtonProps {
  className?: string;
  variant?: 'button' | 'icon' | 'badge';
}

export function CopyEmailButton({
  className = '',
  variant = 'button',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleCopy}
        aria-label="Copy email address"
        className={`p-2 rounded-md border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer ${className}`}
        title="Copy email to clipboard"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
      </button>
    );
  }

  if (variant === 'badge') {
    return (
      <button
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-zinc-900 border border-zinc-700/60 text-zinc-300 hover:text-white hover:border-zinc-500 transition-all cursor-pointer ${className}`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400 font-semibold">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-zinc-400" />
            <span>{PERSONAL_INFO.email}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-zinc-700/80 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 hover:text-white transition-all cursor-pointer shadow-sm ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-400 font-medium">Email Copied to Clipboard</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-zinc-400" />
          <span>Copy Email Address</span>
        </>
      )}
    </button>
  );
}
