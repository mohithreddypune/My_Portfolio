# Mohith Reddy Pune — Portfolio

Built with **Next.js 14 + TypeScript + GSAP + CSS Modules**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Add Your Resume

1. Export your resume as a PDF
2. Rename it to `resume.pdf`
3. Place it in the `/public` folder

The "Download Resume" button in the Navbar, Hero, and Contact sections will automatically serve it.

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout + metadata + fonts
│   ├── page.tsx          # Main page (wires all sections)
│   └── globals.css       # CSS variables, reset, global styles
├── components/
│   ├── Navbar/           # Sticky nav + resume download button
│   ├── Hero/             # Full-height hero with GSAP entrance
│   ├── Metrics/          # 4-column impact metrics with counter animation
│   ├── Experience/       # Morgan Stanley + Airbnb cards
│   ├── Projects/         # NotifyMe hero + 4 academic grid
│   ├── Skills/           # Dark sidebar + categorized skill chips
│   └── Contact/          # Dark footer + all links + resume download
└── public/
    └── resume.pdf        # ← PUT YOUR RESUME HERE
```

## Customization

### Update your GitHub / LinkedIn links
Search for `mohithreddypune` and `mohith-reddy-pune` across the components and replace with your actual handles.

### Update project links
In `components/Projects/Projects.tsx`, update the `github` and `demo` fields for each project.

### Colors
All colors are CSS variables in `app/globals.css`. The primary accent is `--accent-blue: #1C5FD1`.

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or push to GitHub and import the repo at [vercel.com](https://vercel.com).

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **GSAP** (ScrollTrigger — entrance animations + metric counters)
- **CSS Modules** (zero runtime CSS-in-JS)
- **Google Fonts** — Sora + Space Grotesk + DM Serif Display
