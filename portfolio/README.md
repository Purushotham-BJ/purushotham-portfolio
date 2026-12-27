# Purushotham B J — Portfolio

A premium, production-ready personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to showcase cloud engineering, DevOps, and software engineering skills to recruiters at companies like Cisco, AWS, and modern startups.

![Tech Stack](https://img.shields.io/badge/Next.js-15-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss) ![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

---

## ✨ Features

- **Cinematic loading screen** with animated progress bar
- **Aurora + particle background** with animated gradient blobs and a connected-particle canvas
- **Custom animated cursor** (desktop only)
- **Sticky, scroll-aware navigation** with active-section highlighting
- **Hero section** with typing animation, animated cloud-architecture stack, and GitHub preview
- **Animated stat counters** (CGPA, LeetCode problems, projects, leadership roles)
- **Interactive skills section** with category tabs and animated progress bars
- **Filterable projects grid** (All / DevOps / Cloud / Full-Stack)
- **Achievements timeline** with alternating layout
- **Leadership & Certifications** cards with status badges
- **Live GitHub stats** (via github-readme-stats, no API key needed)
- **Blog placeholder** section ready for future articles
- **Contact form** (mailto-based — no backend required) + direct contact links
- **Scroll progress bar**, **back-to-top button**, **resume download**, **visitor counter**
- **Full SEO**: dynamic `sitemap.xml`, `robots.txt`, Open Graph + Twitter metadata, web manifest
- **Dark theme** by default with `next-themes` wired up for future light-mode support
- Fully **responsive** (mobile, tablet, desktop) and built with accessible semantic markup

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| 3D-ready | Three.js + React Three Fiber (installed, ready to extend) |
| Theming | next-themes |
| Toasts | Sonner |
| Deployment | Vercel |

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── manifest.json
│   └── resume.pdf                 # Replace with your latest resume anytime
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, fonts, metadata
│   │   ├── page.tsx                # Assembles all sections
│   │   ├── globals.css             # Design tokens, glass effects, animations
│   │   ├── sitemap.ts               # Dynamic sitemap.xml
│   │   └── robots.ts                # Dynamic robots.txt
│   ├── components/
│   │   ├── layout/                  # Navbar, Footer, ThemeProvider
│   │   ├── sections/                 # Hero, About, Skills, Projects, etc.
│   │   └── ui/                       # Aurora background, cursor, loading screen, cards
│   ├── lib/
│   │   ├── data.ts                   # ⭐ ALL portfolio content lives here
│   │   └── utils.ts                  # cn() helper + tech color map
│   └── types/
│       └── index.ts                  # Shared TypeScript interfaces
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

> 💡 **To update any content** (projects, skills, achievements, contact info), edit `src/lib/data.ts`. Everything else reads from that single file.

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the dev server
```bash
npm run dev
```
Visit `http://localhost:3000`.

### 3. Build for production
```bash
npm run build
npm run start
```

---

## 🌐 Deploying to Vercel

### Option A — One-click via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B — Git-based deploy (recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config changes needed.
4. Click **Deploy**.

No environment variables are required for the site to function (the `.env.example` file lists optional ones if you later wire up EmailJS for the contact form or pull live GitHub data via the API instead of badges).

---

## ✏️ Customizing Content

All editable content lives in **`src/lib/data.ts`**:

- `PERSONAL_INFO` — name, email, links, education
- `STATS` — animated counter values
- `SKILLS_DATA` — skill categories and proficiency levels
- `PROJECTS` — project cards (title, description, tech, links)
- `ACHIEVEMENTS` — timeline entries
- `LEADERSHIP` — leadership role cards
- `CERTIFICATIONS` — certification status cards
- `LEARNING_ROADMAP` / `CAREER_ROADMAP` — roadmap sections
- `BLOG_POSTS` — blog placeholder cards

To swap your resume, replace `public/resume.pdf` with your latest file (same filename).

To change the GitHub stats username, edit the `USERNAME` constant in `src/components/sections/GitHubStats.tsx`.

---

## 🎨 Design Tokens

Colors are defined in `tailwind.config.ts` and `globals.css`:

| Token | Value |
|---|---|
| Background | `#020617` |
| Primary | `#3B82F6` |
| Secondary | `#06B6D4` |
| Accent | `#8B5CF6` |
| Text | `#F8FAFC` |

---

## 📋 Notes & Known Limitations

- The **contact form** opens the visitor's email client pre-filled (`mailto:`) since this is a static, backend-free deployment. To capture submissions server-side, wire up [EmailJS](https://www.emailjs.com/) or a Next.js API route + email service (Resend, SendGrid, etc.) using the `.env.example` variables as a starting point.
- The **visitor counter** uses a free, keyless public counting API. If that service is unreachable, the counter silently hides itself rather than showing an error.
- GitHub stats are rendered via the community `github-readme-stats` image service — no GitHub token required, but the images are generated by a third-party service and may occasionally be slow to load.
- Three.js / React Three Fiber are installed and ready if you want to add a 3D hero visual later, but the current hero uses a lighter CSS/Framer Motion animated stack for faster load times.

---

## 📄 License

This portfolio template is free to use and adapt for personal use.

---

Built with care to represent **Purushotham B J** — Cloud Engineer · DevOps Engineer · Software Engineer.
