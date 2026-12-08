# Deiva Lakshmee — AI Portfolio

A world-class, production-ready personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + GSAP-ready
- **Icons**: Lucide React
- **Typing**: react-type-animation
- **Deployment**: Vercel (zero-config)

## Features

- Animated loading screen
- Aurora background + floating particle system
- Mouse glow effect
- Magnetic buttons
- Smooth scroll navigation
- Typing animation hero
- Interactive project cards with expand/collapse
- Google Skill Badges gallery
- GitHub profile with pinned repos
- Animated contact form (opens native email client)
- Fully responsive (mobile-first)
- SEO optimized
- Accessible (keyboard nav, aria labels, reduced motion respected)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

### Production Build

```bash
npm run build
```

This generates a static export in the `out/` folder (ready for Vercel, Netlify, or any static host).

## Deploy to Vercel (Recommended)

### Option A — GitHub + Vercel (Best)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"** → Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Your portfolio is live in ~60 seconds at `your-name.vercel.app`

### Option B — Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts — select:
# Framework: Next.js
# Build command: npm run build
# Output directory: out
```

### Option C — Drag & Drop (Vercel)

```bash
npm run build
# Drag the `out/` folder to vercel.com/new
```

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout + SEO metadata
│   │   ├── page.tsx          # Main page (assembles all sections)
│   │   └── globals.css       # Global styles, animations, aurora
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx    # Sticky nav with active section tracking
│   │   │   └── Footer.tsx    # Footer with social links + quote
│   │   ├── sections/
│   │   │   ├── Hero.tsx      # Cinematic hero with typing animation
│   │   │   ├── About.tsx     # Bio, timeline, skills grid
│   │   │   ├── Projects.tsx  # Interactive project cards
│   │   │   ├── Badges.tsx    # Google badges + certificates + videos
│   │   │   ├── GitHub.tsx    # Pinned repos + language stats
│   │   │   └── Contact.tsx   # Contact form + social links
│   │   └── ui/
│   │       ├── LoadingScreen.tsx    # Animated loading screen
│   │       └── AuroraBackground.tsx # Aurora orbs + particles + mouse glow
│   ├── lib/
│   │   ├── data.ts           # All portfolio data (projects, badges, timeline)
│   │   └── utils.ts          # cn() utility
│   └── types/
│       └── index.ts          # TypeScript interfaces
├── public/                   # Static assets
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

## Customization

All personal data is centralized in `src/lib/data.ts`. To update:
- **Projects**: Edit the `projects` array
- **Skills**: Edit the `skillGroups` array  
- **Timeline**: Edit the `timeline` array
- **Badges**: Edit the `googleBadges` array

## Performance

- Static export → CDN-cached, instant loads
- Dynamic imports for heavy components (loading screen, particles)
- Scroll-triggered animations (IntersectionObserver)
- Lazy rendering prevents layout thrash

## License

MIT — feel free to adapt for your own portfolio.
