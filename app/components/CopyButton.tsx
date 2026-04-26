'use client';
// app/components/CopyButton.tsx
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface Props {
  text: string;
  size?: 'sm' | 'md';
}

export default function CopyButton({ text, size = 'sm' }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const iconSize = size === 'sm' ? 13 : 15;

  return (
    <button
      onClick={handleCopy}
      title={copied ? 'Copied!' : 'Copy to clipboard'}
      className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all hover:scale-105 active:scale-95"
      style={{
        background: copied ? 'color-mix(in srgb, var(--success) 12%, transparent)' : 'var(--bg-elevated)',
        border: `1px solid ${copied ? 'color-mix(in srgb, var(--success) 30%, transparent)' : 'var(--border)'}`,
        color: copied ? 'var(--success)' : 'var(--text-muted)',
      }}
    >
      {copied ? (
        <>
          <Check size={iconSize} strokeWidth={2.5} />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy size={iconSize} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
