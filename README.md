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
- **Gemini 2.5 Flash AI** (text generation)
- html2canvas + jsPDF (PDF export)

## Deployment to Vercel

### 1. Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. **Important:** Add environment variable before deploying:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
5. Click "Deploy"

### 3. Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key
4. Add it to Vercel's environment variables (Settings → Environment Variables)

## Troubleshooting

### "Gemini API error: 404"
- **Cause:** Missing or invalid API key
- **Fix:** Ensure `GEMINI_API_KEY` is set in Vercel environment variables
- **Verify:** The key should start with `AIza...`

### "API key not configured"
- **Cause:** Environment variable not set in Vercel
- **Fix:** Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Add `GEMINI_API_KEY` with your actual API key
- Redeploy the project

### Build fails on Vercel
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Try running `npm run build` locally first
