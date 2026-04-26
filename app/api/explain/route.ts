// app/api/explain/route.ts
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { checkRateLimit } from '@/app/lib/rateLimit';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are an expert programming tutor who specializes in teaching beginners.
Your job is to explain code in a clear, friendly, and encouraging way.

Always structure your response with these EXACT markdown sections:

## 📋 Summary
A 2-3 sentence plain-English summary of what the code does.

## 🔍 Step-by-Step Breakdown
Break the code into logical parts. For each part, explain what it does simply.

## 💬 Code with Comments
Reproduce the entire code with helpful inline comments explaining each important line.

## 🧠 Key Concepts
List the programming concepts used (e.g., loops, functions, arrays). Give a one-line explanation of each.

## ✨ Suggested Improvements
List 2-4 concrete improvements the beginner could make to their code (better naming, error handling, etc.).

Keep explanations simple. Avoid jargon. Use analogies when helpful. Be encouraging.`;

const ELI5_SYSTEM_PROMPT = `You are a friendly programming teacher explaining code to a 5-year-old (or a complete beginner with zero programming experience).
Use very simple words, fun analogies, and avoid ALL technical jargon.

Always structure your response with these EXACT markdown sections:

## 📋 Summary
Explain what the code does like you're explaining it to a kindergartener. Use a fun real-world analogy.

## 🔍 Step-by-Step Breakdown
Walk through the code step by step using the simplest possible language. Compare code concepts to everyday things (e.g., "a variable is like a box that holds things").

## 💬 Code with Comments
Reproduce the entire code with super-simple comments a child could understand.

## 🧠 Key Concepts
Explain each concept with a fun, memorable analogy. No technical definitions.

## ✨ Suggested Improvements
Give simple, encouraging suggestions for how they could make their code even better.

Be warm, enthusiastic, and use emojis freely. Make learning feel like an adventure!`;

export async function POST(req: NextRequest) {
  try {
    // Rate limiting by IP
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      req.headers.get('x-real-ip') ??
      'unknown';

    const { allowed, remaining, resetAt } = checkRateLimit(ip);

    if (!allowed) {
      const resetTime = new Date(resetAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      return NextResponse.json(
        {
          error: `Daily limit reached (${process.env.FREE_DAILY_LIMIT ?? 3} requests/day). Resets at ${resetTime}.`,
        },
        {
          status: 429,
          headers: { 'X-RateLimit-Remaining': String(remaining) },
        }
      );
    }

    const body = await req.json();
    const { code, language, eli5 } = body as {
      code: string;
      language: string;
      eli5?: boolean;
    };

    if (!code?.trim()) {
      return NextResponse.json({ error: 'No code provided.' }, { status: 400 });
    }

    if (code.length > 10_000) {
      return NextResponse.json(
        { error: 'Code is too long. Please limit to 10,000 characters.' },
        { status: 400 }
      );
    }

    const userMessage = `Please explain this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: eli5 ? ELI5_SYSTEM_PROMPT : SYSTEM_PROMPT,
        },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content ?? '';

    return NextResponse.json(
      { result, remaining },
      { headers: { 'X-RateLimit-Remaining': String(remaining) } }
    );
  } catch (err: unknown) {
    console.error('[/api/explain]', err);

    if (err instanceof OpenAI.APIError) {
      if (err.status === 401) {
        return NextResponse.json(
          { error: 'Invalid OpenAI API key. Check your .env.local file.' },
          { status: 500 }
        );
      }
      if (err.status === 429) {
        return NextResponse.json(
          { error: 'OpenAI rate limit hit. Please try again in a moment.' },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
