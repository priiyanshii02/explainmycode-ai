'use client';
// app/components/EditorPanel.tsx
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from './ThemeProvider';
import LanguageSelector from './LanguageSelector';
import { Wand2, RotateCcw, Baby } from 'lucide-react';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const EXAMPLE_CODE: Record<string, string> = {
  javascript: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log("Fibonacci(10) =", result);`,
  python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

numbers = [64, 34, 25, 12, 22, 11, 90]
print(bubble_sort(numbers))`,
  typescript: `interface User {
  id: number;
  name: string;
  email: string;
}

async function fetchUser(id: number): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}`,
};

interface Props {
  onExplain: (code: string, language: string, eli5: boolean) => void;
  isLoading: boolean;
  requestsLeft: number;
}

export default function EditorPanel({ onExplain, isLoading, requestsLeft }: Props) {
  const { theme } = useTheme();
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(EXAMPLE_CODE.javascript);
  const [eli5, setEli5] = useState(false);
  const prevLang = useRef(language);

  useEffect(() => {
    // When language changes and code is still the example from old lang, swap it
    if (code === EXAMPLE_CODE[prevLang.current] || code.trim() === '') {
      setCode(EXAMPLE_CODE[language] ?? '');
    }
    prevLang.current = language;
  }, [language]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
  };

  const handleReset = () => {
    setCode(EXAMPLE_CODE[language] ?? '');
  };

  const canSubmit = code.trim().length > 0 && !isLoading && requestsLeft > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <LanguageSelector value={language} onChange={handleLanguageChange} />

        <div className="flex items-center gap-2 ml-auto">
          {/* ELI5 toggle */}
          <button
            onClick={() => setEli5(!eli5)}
            title="Explain Like I'm 5 — use even simpler language"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all hover:scale-105 active:scale-95"
            style={{
              background: eli5
                ? 'color-mix(in srgb, #f59e0b 15%, transparent)'
                : 'var(--bg-elevated)',
              border: `1px solid ${eli5 ? '#f59e0b' : 'var(--border)'}`,
              color: eli5 ? '#f59e0b' : 'var(--text-muted)',
            }}
          >
            <Baby size={13} strokeWidth={2.5} />
            ELI5
          </button>

          {/* Reset */}
          <button
            onClick={handleReset}
            title="Load example code"
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <MonacoEditor
          height="340px"
          language={language === 'csharp' ? 'csharp' : language}
          value={code}
          onChange={(v) => setCode(v ?? '')}
          theme={theme === 'dark' ? 'vs-dark' : 'vs'}
          options={{
            fontSize: 13,
            fontFamily: 'var(--font-mono), "DM Mono", "Fira Code", monospace',
            lineHeight: 22,
            minimap: { enabled: false },
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            renderLineHighlight: 'gutter',
            smoothScrolling: true,
            cursorSmoothCaretAnimation: 'on',
            tabSize: 2,
            bracketPairColorization: { enabled: true },
          }}
        />
      </div>

      {/* Char count + Explain button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {code.length.toLocaleString()} / 10,000 chars
          </span>
          {requestsLeft <= 3 && (
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                background:
                  requestsLeft === 0
                    ? 'color-mix(in srgb, var(--error) 10%, transparent)'
                    : 'color-mix(in srgb, var(--warning) 12%, transparent)',
                color: requestsLeft === 0 ? 'var(--error)' : 'var(--warning)',
                border: `1px solid ${requestsLeft === 0 ? 'color-mix(in srgb, var(--error) 30%, transparent)' : 'color-mix(in srgb, var(--warning) 30%, transparent)'}`,
              }}
            >
              {requestsLeft === 0 ? 'Limit reached' : `${requestsLeft} request${requestsLeft !== 1 ? 's' : ''} left today`}
            </span>
          )}
        </div>

        <button
          onClick={() => onExplain(code, language, eli5)}
          disabled={!canSubmit}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          style={{
            background: canSubmit ? 'var(--accent)' : 'var(--bg-elevated)',
            color: canSubmit ? '#fff' : 'var(--text-muted)',
            boxShadow: canSubmit ? '0 4px 14px color-mix(in srgb, var(--accent) 35%, transparent)' : 'none',
            fontFamily: 'var(--font-display)',
          }}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Analyzing…
            </>
          ) : (
            <>
              <Wand2 size={15} strokeWidth={2.5} />
              Explain Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}
