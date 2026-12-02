# Live React Portfolio & Capstone Documentation

Modern React 19 + TypeScript + Vite 8 + Tailwind CSS v4 portfolio featuring:
- Zero-flash **Dark & Light Mode** persisted to `localStorage`
- **Dual-Frame Hover Portrait** (`public/images/avatar-primary.jpg` -> `avatar-hover.jpg`) with live browser upload tester
- **Interactive Capstone Documentation** (7 chapters, live frontend screenshot gallery + zoom lightbox, live URL iframe embed, clickable 4-tier system architecture, build log & QA)
- **All Projects Showcase** with visual preview banners and category filters
- **Certifications & Credentials** section with digital certificate preview modal & verification links
- **Vercel-Ready Build** configured via `vercel.json`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest)
```bash
npx vercel
# When ready for production:
npx vercel --prod
```

### Option 2: GitHub -> Vercel Dashboard
1. Push this repository to GitHub.
2. Import the repository at https://vercel.com/new.
3. Vercel automatically detects Vite (`vercel.json` sets `npm run build`, `dist`, and SPA rewrites).

## Personalizing Content & Images

- **All profile copy, capstone documentation, projects & certs:** `src/data/portfolioData.ts`
- **Hover portrait photos:** `public/images/avatar-primary.jpg` and `public/images/avatar-hover.jpg`
- **Capstone documentation screenshots:** `public/images/capstone/`
- **Project thumbnails:** `public/images/projects/`
