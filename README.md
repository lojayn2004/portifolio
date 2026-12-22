# Lojayn Elkashif — Terminal Portfolio

A modern, polished personal portfolio website with a refined command-line aesthetic. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Visitors can either **scroll smoothly** through every section or **interact directly with the embedded terminal** (`help`, `about`, `projects`, `skills`, `experience`, `contact`, `resume`, `ls`/`cd`/`cat`, `theme`, `crt`, `sudo`, and more).

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with CSS custom properties for dark/light mode
- **Animation:** Framer Motion (`reducedMotion="user"` enabled globally)
- **Icons:** Lucide React
- **Fonts:** `Inter` (prose) + `JetBrains Mono` (terminal & metadata) via `next/font/google`

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Typecheck

```bash
npm run typecheck
npm run build
npm run start
```

## Project Structure

```text
├── app/
│   ├── globals.css              # Color palette, CRT scanlines, typography & print styles
│   ├── layout.tsx               # Root layout, Google Fonts, SEO/OG metadata, anti-FOUC script
│   ├── page.tsx                 # Main portfolio landing page
│   ├── icon.svg                 # Terminal prompt favicon
│   ├── opengraph-image.tsx      # Dynamic Open Graph social preview card
│   ├── projects/[slug]/page.tsx # Dedicated project case-study pages
│   └── resume/page.tsx          # Printable web resume with PDF download
├── components/
│   ├── Providers.tsx            # Theme & CRT scanline state + MotionConfig
│   ├── Navbar.tsx               # Sticky blur navbar, active section highlight, scroll progress bar
│   ├── CustomCursor.tsx         # Desktop-only reactive custom cursor
│   ├── Hero.tsx                 # Identity, rotating typing line, CTAs, embedded Terminal
│   ├── Terminal.tsx             # Interactive terminal (history, Tab autocomplete, typewriter)
│   ├── About.tsx                # Bio, neofetch profile card, coursework, tech stack & CP links
│   ├── Projects.tsx             # Filterable project grid with hover effects
│   ├── ProjectArtwork.tsx       # Crisp theme-aware SVG architectural thumbnails
│   ├── ProjectModal.tsx         # Accessible keyboard-navigable (Esc) project modal
│   ├── Experience.tsx           # Vertical timeline for internships & education
│   ├── Contact.tsx              # Validated form (mailto handoff), copy email, socials
│   ├── Footer.tsx               # Minimal footer, terminal hint, back-to-top button
│   ├── PrintResumeButton.tsx    # Client print button for /resume
│   └── SectionReveal.tsx        # Reusable staggered scroll-reveal wrapper
├── data/
│   └── portfolio.ts             # Single source of truth for ALL content
├── lib/
│   ├── terminal-commands.ts     # Command registry, parser, autocomplete, fake filesystem
│   └── utils.ts                 # Classname helper & reduced-motion smooth scroll
└── public/
    └── resume.pdf               # Replace with your exported PDF resume anytime
```

## Customization Guide

1. **Edit content, links, bio, projects & experience:**
   Update [`data/portfolio.ts`](data/portfolio.ts). Every section, terminal command, `/resume`, and `/projects/[slug]` reads from it.
   - Replace each project's `githubUrl` (marked with `TODO`) once you want direct links to specific repositories.
   - Replace `public/resume.pdf` with your exact original PDF resume file.

2. **Customize colors & accent theme:**
   Edit the CSS variables in [`app/globals.css`](app/globals.css) inside `:root` (light mode) and `.dark` (dark mode):
   - `--bg`, `--bg-elevated`, `--fg`, `--fg-muted`
   - `--accent` (currently emerald green `#34d399` in dark mode and `#047857` in light mode)

3. **Add a new terminal command:**
   Open [`lib/terminal-commands.ts`](lib/terminal-commands.ts):
   - Add an entry to `COMMAND_CATALOG` (`help` and `Tab` autocomplete pick it up automatically).
   - Add a matching `case "yourcmd":` inside `executeCommand`.

## Built-in Terminal Commands

`help` · `whoami` · `about` · `projects` · `skills` · `experience` · `awards` · `contact` · `resume` · `ls` (`ls -a`) · `cd` · `cat` · `pwd` · `theme [dark|light]` · `crt` · `goto <section>` · `clear` · `date` · `echo` · `sudo`
# portifolio
