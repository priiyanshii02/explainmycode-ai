// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';

export const metadata: Metadata = {
  title: 'ExplainMyCode AI — Understand Any Code Instantly',
  description:
    'Paste your code and get a plain-English explanation, step-by-step breakdown, commented code, key concepts, and improvement tips. Powered by GPT-4o-mini.',
  keywords: ['code explainer', 'AI programming tutor', 'learn to code', 'code explanation'],
  openGraph: {
    title: 'ExplainMyCode AI',
    description: 'Understand any code instantly with AI-powered explanations.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
