# AutoFlowDev — AppSheet Developer & Automation Consultant Portfolio

A modern, conversion-optimized portfolio website built with Next.js 15, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, value props, featured projects, process, testimonials, tech stack, CTA |
| `/projects` | Filterable project grid (by industry + use case) |
| `/case-studies` | Deep-dive case study cards with problem/solution/results |
| `/case-studies/[id]` | Full case study detail page |
| `/about` | Bio, career timeline, skills with animated progress bars |
| `/contact` | Contact form + calendar booking placeholder |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customization Checklist
- [ ] `lib/data.ts` — replace placeholder projects, testimonials, and skills with your own
- [ ] `components/Navbar.tsx` — update brand name from "AutoFlowDev" to yours
- [ ] `app/about/AboutClient.tsx` — replace "Alex Mwangi" with your name and bio
- [ ] `app/contact/ContactClient.tsx` — add real Calendly link to the booking button
- [ ] `app/layout.tsx` — update metadata (title, description, URLs)
- [ ] `components/Footer.tsx` — update social media links
- [ ] Add real project screenshots to `/public/images/`

## Design System
- **Background**: `#0B0B0C` / `#111114`
- **Cards**: `#16161A`
- **Accent Blue**: `#3B82F6`
- **Accent Emerald**: `#10B981`
- **Display Font**: Syne (loaded via Google Fonts)
- **Body Font**: DM Sans (loaded via Google Fonts)

## Deployment
Optimized for Vercel (zero-config). Also works on Netlify, Railway, etc.

```bash
npm run build   # production build
npm start       # start production server
```
