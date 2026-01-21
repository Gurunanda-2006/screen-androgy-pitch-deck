# Screen Pitch AI

AI-powered pitch deck generator for filmmakers and creators.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your Gemini API key to `.env.local`:
```
GEMINI_API_KEY=your_key_here
```

3. Run development server:
```bash
npm run dev
```

4. Open http://localhost:3000

## Features

- ✅ Dashboard with templates
- ✅ Template preview with sample images
- ✅ AI pitch deck generation (text-based)
- ✅ PDF download
- ✅ Green color palette
- ✅ Clean, minimal UI

## Structure

- `/pages/dashboard.tsx` - Main dashboard
- `/pages/create.tsx` - Input & generation page
- `/pages/preview.tsx` - Generated deck preview
- `/pages/template/[slug].tsx` - Template preview
- `/pages/api/generate.ts` - Gemini AI generation

## Tech Stack

- Next.js + TypeScript
- Tailwind CSS
- Gemini AI (text generation)
- html2canvas + jsPDF (PDF export)
