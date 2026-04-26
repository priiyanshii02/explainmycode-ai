'use client';
// app/components/OutputDisplay.tsx
import { useState } from 'react';
import CopyButton from './CopyButton';
import { FileText, List, Code2, Lightbulb, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface Section {
  title: string;
  icon: React.ReactNode;
  content: string;
  id: string;
}

interface Props {
  markdown: string;
  eli5: boolean;
}

const SECTION_ICONS: Record<string, React.ReactNode> = {
  summary: <FileText size={16} />,
  breakdown: <List size={16} />,
  comments: <Code2 size={16} />,
  concepts: <Lightbulb size={16} />,
  improvements: <Sparkles size={16} />,
};

function parseSections(md: string): Section[] {
  const lines = md.split('\n');
  const sections: Section[] = [];
  let currentTitle = '';
  let currentContent: string[] = [];

  const flush = () => {
    if (currentTitle) {
      const content = currentContent.join('\n').trim();
      const lower = currentTitle.toLowerCase();
      const id = lower.includes('summary')
        ? 'summary'
        : lower.includes('step') || lower.includes('breakdown')
        ? 'breakdown'
        : lower.includes('comment')
        ? 'comments'
        : lower.includes('concept')
        ? 'concepts'
        : 'improvements';

      sections.push({
        title: currentTitle,
        icon: SECTION_ICONS[id],
        content,
        id,
      });
    }
  };

  for (const line of lines) {
    if (line.startsWith('## ')) {
      flush();
      currentTitle = line.replace(/^## /, '');
      currentContent = [];
    } else {
      currentContent.push(line);
    }
  }
  flush();

  return sections;
}

// Minimal markdown → HTML (just enough for our output)
function renderMarkdown(md: string): string {
  return md
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
      const escaped = code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `<pre><code class="language-${lang}">${escaped}</code></pre>`;
    })
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li><strong>$1.</strong> $2</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/^([^<\n].+)$/gm, (line) => {
      if (!line.startsWith('<')) return `<p>${line}</p>`;
      return line;
    });
}

function SectionCard({ section }: { section: Section }) {
  const [open, setOpen] = useState(true);

  const accentMap: Record<string, string> = {
    summary: '#0d8df5',
    breakdown: '#7c3aed',
    comments: '#059669',
    concepts: '#d97706',
    improvements: '#db2777',
  };

  const accent = accentMap[section.id] ?? '#0d8df5';

  return (
    <div
      className="rounded-xl overflow-hidden transition-all"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Header */}
      <button
        className="w-full flex items-center justify-between px-5 py-3.5 text-left transition-all hover:opacity-80"
        style={{
          borderBottom: open ? '1px solid var(--border)' : 'none',
          background: `color-mix(in srgb, ${accent} 6%, var(--bg-surface))`,
        }}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: `color-mix(in srgb, ${accent} 15%, transparent)`,
              color: accent,
            }}
          >
            {section.icon}
          </div>
          <span
            className="font-semibold text-sm"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            {section.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton text={section.content} />
          <div style={{ color: 'var(--text-muted)' }}>
            {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </div>
        </div>
      </button>

      {/* Content */}
      {open && (
        <div
          className="px-5 py-4 output-content text-sm animate-fade-in"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(section.content) }}
        />
      )}
    </div>
  );
}

export default function OutputDisplay({ markdown, eli5 }: Props) {
  const sections = parseSections(markdown);

  if (sections.length === 0) {
    // Fallback: show raw
    return (
      <div
        className="rounded-xl p-5 output-content text-sm"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
        }}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
      />
    );
  }

  return (
    <div className="space-y-3">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse-slow"
            style={{ background: 'var(--success)' }}
          />
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Explanation ready {eli5 && '· ELI5 mode'}
          </span>
        </div>
        <CopyButton text={markdown} size="md" />
      </div>

      {/* Sections */}
      {sections.map((s) => (
        <div key={s.id} className="animate-slide-up">
          <SectionCard section={s} />
        </div>
      ))}
    </div>
  );
}
