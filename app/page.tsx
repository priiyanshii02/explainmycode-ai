'use client';
// app/page.tsx
import { useState } from 'react';
import Navbar from './components/Navbar';
import EditorPanel from './components/EditorPanel';
import OutputDisplay from './components/OutputDisplay';
import LoadingSkeleton from './components/LoadingSkeleton';
import { BookOpen, Zap, Shield, Brain } from 'lucide-react';

const FREE_DAILY_LIMIT = 3;

export default function HomePage() {
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [eli5Mode, setEli5Mode] = useState(false);
  const [requestsLeft, setRequestsLeft] = useState(FREE_DAILY_LIMIT);

  const handleExplain = async (code: string, language: string, eli5: boolean) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setEli5Mode(eli5);

    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language, eli5 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Please try again.');
        return;
      }

      setResult(data.result);
      if (typeof data.remaining === 'number') {
        setRequestsLeft(data.remaining);
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: <BookOpen size={18} />, label: 'Plain-English Summaries', color: '#0d8df5' },
    { icon: <Brain size={18} />, label: 'Step-by-Step Breakdown', color: '#7c3aed' },
    { icon: <Zap size={18} />, label: 'Instant AI Analysis', color: '#d97706' },
    { icon: <Shield size={18} />, label: '20+ Languages Supported', color: '#059669' },
  ];

  return (
    <div className="min-h-screen mesh-bg" style={{ background: 'var(--bg-base)' }}>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-10 animate-fade-in">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-5"
            style={{
              background: 'var(--accent-light)',
              color: 'var(--accent)',
              border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Zap size={11} strokeWidth={3} />
            Powered by GPT-4o-mini
          </div>

          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            Understand Any Code,{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--accent), #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Instantly
            </span>
          </h1>

          <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Paste any code and get a beginner-friendly explanation — summaries, step-by-step
            breakdowns, inline comments, and improvement tips.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: `color-mix(in srgb, ${f.color} 10%, var(--bg-surface))`,
                  color: f.color,
                  border: `1px solid color-mix(in srgb, ${f.color} 20%, transparent)`,
                }}
              >
                {f.icon}
                {f.label}
              </div>
            ))}
          </div>
        </div>

        {/* Main card */}
        <div
          className="rounded-2xl p-6 sm:p-8 animate-slide-up"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <EditorPanel
            onExplain={handleExplain}
            isLoading={isLoading}
            requestsLeft={requestsLeft}
          />
        </div>

        {/* Output area */}
        {(isLoading || result || error) && (
          <div className="mt-6">
            {isLoading && (
              <div
                className="rounded-2xl p-6 sm:p-8"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <LoadingSkeleton />
              </div>
            )}

            {error && !isLoading && (
              <div
                className="rounded-2xl p-5 flex items-start gap-3 animate-fade-in"
                style={{
                  background: 'color-mix(in srgb, var(--error) 8%, var(--bg-surface))',
                  border: '1px solid color-mix(in srgb, var(--error) 25%, transparent)',
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base"
                  style={{ background: 'color-mix(in srgb, var(--error) 15%, transparent)' }}
                >
                  ⚠️
                </div>
                <div>
                  <p className="font-semibold text-sm mb-1" style={{ color: 'var(--error)', fontFamily: 'var(--font-display)' }}>
                    Error
                  </p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {error}
                  </p>
                </div>
              </div>
            )}

            {result && !isLoading && (
              <div
                className="rounded-2xl p-6 sm:p-8"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <OutputDisplay markdown={result} eli5={eli5Mode} />
              </div>
            )}
          </div>
        )}

        {/* Empty state hint */}
        {!isLoading && !result && !error && (
          <div className="text-center mt-8 animate-fade-in">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              ↑ Paste your code above and click <strong style={{ color: 'var(--accent)' }}>Explain Code</strong>
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 pb-6">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            ExplainMyCode AI &middot; {FREE_DAILY_LIMIT} free requests/day &middot; Built for learners
          </p>
        </footer>
      </main>
    </div>
  );
}
