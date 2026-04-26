'use client';
// app/components/LoadingSkeleton.tsx
export default function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-label="Loading explanation…">
      {/* Header mock */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-6 h-6 rounded-full"
          style={{ background: 'var(--border-strong)' }}
        />
        <div
          className="h-5 rounded-md w-40"
          style={{ background: 'var(--border-strong)' }}
        />
      </div>

      {/* Sections */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl p-5 space-y-3"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
          }}
        >
          {/* Section title */}
          <div
            className="h-5 rounded-md"
            style={{
              background: 'var(--bg-elevated)',
              width: `${['45%', '55%', '40%', '60%', '50%'][i]}`,
            }}
          />
          {/* Content lines */}
          <div className="space-y-2 pt-1">
            {Array.from({ length: [3, 4, 5, 3, 4][i] }).map((_, j) => (
              <div
                key={j}
                className="h-3.5 rounded-md"
                style={{
                  background: 'var(--bg-elevated)',
                  width: j % 3 === 2 ? '70%' : '100%',
                  opacity: 1 - j * 0.07,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
