'use client';
// app/components/LanguageSelector.tsx
import { ChevronDown } from 'lucide-react';

export const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript', icon: '🟨' },
  { value: 'typescript', label: 'TypeScript', icon: '🔷' },
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'java', label: 'Java', icon: '☕' },
  { value: 'csharp', label: 'C#', icon: '💜' },
  { value: 'cpp', label: 'C++', icon: '⚙️' },
  { value: 'c', label: 'C', icon: '🔧' },
  { value: 'rust', label: 'Rust', icon: '🦀' },
  { value: 'go', label: 'Go', icon: '🐹' },
  { value: 'ruby', label: 'Ruby', icon: '💎' },
  { value: 'php', label: 'PHP', icon: '🐘' },
  { value: 'swift', label: 'Swift', icon: '🍎' },
  { value: 'kotlin', label: 'Kotlin', icon: '🟣' },
  { value: 'sql', label: 'SQL', icon: '🗄️' },
  { value: 'bash', label: 'Bash/Shell', icon: '🖥️' },
  { value: 'html', label: 'HTML', icon: '🌐' },
  { value: 'css', label: 'CSS', icon: '🎨' },
  { value: 'dart', label: 'Dart', icon: '🎯' },
  { value: 'r', label: 'R', icon: '📊' },
  { value: 'scala', label: 'Scala', icon: '🔴' },
];

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function LanguageSelector({ value, onChange }: Props) {
  const current = LANGUAGES.find((l) => l.value === value) ?? LANGUAGES[0];

  return (
    <div className="relative">
      <div
        className="absolute left-3 top-1/2 -translate-y-1/2 text-base pointer-events-none select-none"
        aria-hidden
      >
        {current.icon}
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-9 pr-9 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all focus:outline-none focus:ring-2"
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-body)',
          boxShadow: 'var(--shadow-sm)',
          // @ts-expect-error ring color
          '--tw-ring-color': 'var(--accent)',
        }}
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
      <div
        className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: 'var(--text-muted)' }}
      >
        <ChevronDown size={14} />
      </div>
    </div>
  );
}
