'use client';
// app/components/Navbar.tsx
import { useTheme } from './ThemeProvider';
import { Sun, Moon, Code2, Zap } from 'lucide-react';

export default function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <nav
      style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--accent)' }}
          >
            <Code2 size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <span
            className="font-display font-800 text-lg tracking-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)' }}
          >
            ExplainMyCode
            <span style={{ color: 'var(--accent)' }}> AI</span>
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div
            className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
            style={{
              background: 'var(--accent-light)',
              color: 'var(--accent)',
              fontWeight: 600,
              border: '1px solid color-mix(in srgb, var(--accent) 20%, transparent)',
            }}
          >
            <Zap size={11} strokeWidth={2.5} />
            GPT-4o-mini
          </div>

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
