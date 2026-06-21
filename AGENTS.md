<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Guide for AI Coding Agents

## Tech Stack
- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4
- **AI Provider**: OpenRouter (OpenAI-compatible API)
- **Default Model**: `google/gemini-2.0-flash-001` (configurable in `lib/ai.ts`)

## Project Structure
```
app/
  api/analyze/route.ts    -> POST /api/analyze (ATS scoring)
  api/optimize/route.ts   -> POST /api/optimize (resume rewriting)
  layout.tsx              -> Root layout, Chinese locale
  page.tsx                -> Main page, lifts state for resume/job inputs
components/
  HeroSection.tsx         -> Gradient banner header
  ResumeInput.tsx         -> Tabbed input (resume text + job description)
  FileUpload.tsx          -> Drag-and-drop file upload (.txt/.md)
  AnalysisPanel.tsx       -> ATS score circle + strengths/weaknesses/suggestions
  OptimizationPanel.tsx   -> Section-by-section optimization with expand/collapse
lib/
  ai.ts                   -> Lazy OpenRouter client + callAI helper
  prompts.ts              -> System prompts for analysis and optimization
  resumeParser.ts         -> Simple text section parser
  types.ts                -> TypeScript interfaces for API responses
```

## Key Conventions
- All API routes are serverless POST endpoints returning JSON
- AI responses are expected as JSON objects (response_format: json_object)
- State is lifted to `page.tsx` and passed down as props to avoid event-based communication
- Components use client-side state only for their own UI (loading, results, expand/collapse)
- Error handling: API routes return { error: string } with appropriate HTTP status codes
- Chinese UI throughout — all labels, placeholders, and messages in Chinese

## Environment Variables
- `OPENROUTER_API_KEY` — Required. Get from openrouter.ai/keys
- `.env.example` contains the template

## Running
```bash
npm run dev     # Start dev server on port 3000
npm run build   # Production build
npm start       # Run production server
```

## Cost Notes
- Gemini 2.0 Flash on OpenRouter: ~$0.0001 per request
- Typical cost per analysis: <$0.001
- Typical cost per optimization: <$0.002
