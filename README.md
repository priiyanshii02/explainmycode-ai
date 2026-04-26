# ExplainMyCode AI

> **AI-powered code explainer for beginner programmers**  
> Paste any code → get summaries, step-by-step breakdowns, inline comments, key concepts & improvement tips.

![ExplainMyCode AI](https://img.shields.io/badge/AI-GPT--4o--mini-blue) ![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🖊️ **Monaco Editor** | VS Code-grade editor with syntax highlighting for 20+ languages |
| 🌐 **Language Selector** | JavaScript, Python, TypeScript, Java, C#, Go, Rust, SQL & more |
| 🤖 **AI Explanation** | 5-part structured output: summary, breakdown, commented code, concepts, improvements |
| 👶 **ELI5 Mode** | "Explain Like I'm 5" — ultra-simple language with fun analogies |
| 📋 **Copy Buttons** | One-click copy for each section or the full output |
| 🔒 **Rate Limiting** | 3 free requests/day per IP (configurable) |
| 🌙 **Dark / Light Mode** | System preference aware, toggle in navbar |
| ⚡ **Loading Skeleton** | Animated skeleton while AI processes |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |

---

## 🚀 Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/your-username/explainmycode-ai.git
cd explainmycode-ai
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
OPENAI_API_KEY=sk-...          # Your OpenAI key
FREE_DAILY_LIMIT=3             # Requests per user per day
```

Get your OpenAI API key at: https://platform.openai.com/api-keys

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
explainmycode-ai/
├── app/
│   ├── api/
│   │   └── explain/
│   │       └── route.ts        # POST /api/explain — OpenAI call + rate limit
│   ├── components/
│   │   ├── ThemeProvider.tsx   # Dark/light mode context
│   │   ├── Navbar.tsx          # Top navigation bar
│   │   ├── EditorPanel.tsx     # Monaco editor + controls
│   │   ├── LanguageSelector.tsx# Language dropdown
│   │   ├── OutputDisplay.tsx   # Sectioned AI output renderer
│   │   ├── LoadingSkeleton.tsx # Animated loading state
│   │   └── CopyButton.tsx      # Clipboard copy button
│   ├── lib/
│   │   └── rateLimit.ts        # In-memory rate limiter
│   ├── globals.css             # Design tokens + global styles
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main page
├── public/                     # Static assets
├── .env.example                # Environment variable template
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🔌 API Reference

### `POST /api/explain`

**Request body:**
```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "javascript",
  "eli5": false
}
```

**Success response `200`:**
```json
{
  "result": "## 📋 Summary\n...",
  "remaining": 2
}
```

**Rate limit response `429`:**
```json
{
  "error": "Daily limit reached (3 requests/day). Resets at 12:00 AM."
}
```

---

## ⚙️ Configuration

| Variable | Default | Description |
|---|---|---|
| `OPENAI_API_KEY` | — | **Required.** Your OpenAI API key |
| `FREE_DAILY_LIMIT` | `3` | Max requests per IP per day |

---

## 🚢 Deployment

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set environment variables in the Vercel dashboard:
- `OPENAI_API_KEY` → your OpenAI key
- `FREE_DAILY_LIMIT` → `3` (or higher for production)

> **Production note**: The in-memory rate limiter resets on each server restart and doesn't work across multiple instances. For production, replace it with [Upstash Redis](https://upstash.com/) or a similar distributed store.

### Deploy to Railway / Render

1. Push code to GitHub
2. Connect your repo in Railway or Render
3. Add environment variables in the dashboard
4. Deploy 🚀

### Deploy with Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🔧 Upgrading the Rate Limiter (Production)

Replace `app/lib/rateLimit.ts` with an Upstash Redis implementation:

```typescript
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function checkRateLimit(ip: string) {
  const key = `rate:${ip}:${new Date().toDateString()}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 86400);
  const limit = Number(process.env.FREE_DAILY_LIMIT ?? 3);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}
```

---

## 🛠️ Tech Stack

- **[Next.js 14](https://nextjs.org/)** — App Router, API routes, SSR
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first styling
- **[Monaco Editor](https://microsoft.github.io/monaco-editor/)** — VS Code editor in the browser
- **[OpenAI SDK](https://github.com/openai/openai-node)** — GPT-4o-mini integration
- **[Lucide React](https://lucide.dev/)** — Icon library

---

## 📄 License

MIT © 2024 ExplainMyCode AI
