# Utkarsh Trivedi — Portfolio

A production-ready, futuristic dark portfolio for a Backend/Distributed Systems Engineer. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

---

## ✦ Design System

- **Font pairing**: Orbitron (display/headers) + Syne (body) + JetBrains Mono (code/labels)
- **Color system**: Electric cyan `#00f5ff` primary accent, deep space `#060810` background
- **Aesthetic**: Cyberpunk-minimal — grid backgrounds, glassmorphism cards, particle fields, neon glows
- **Motion**: Framer Motion scroll-triggered entrances, custom lerp cursor, canvas particle field, typing animation

---

## ✦ Features

- ⚡ Custom animated cursor with lerp smoothing
- 🌌 WebGL-style particle field with connection lines (Canvas API)
- 🔤 Multi-role typing animation in hero
- 🪟 Glassmorphism cards with hover glow effects
- 📱 Fully responsive, mobile-first
- 🎯 Scroll-triggered section animations
- 🔢 Project filtering by category
- 📬 Contact form (opens mail client)
- 📄 Resume download button
- 🔍 Full SEO metadata

---

## ✦ Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   └── page.tsx            # Main page assembly
├── components/
│   ├── sections/
│   │   ├── Navigation.tsx  # Sticky nav with scroll tracking
│   │   ├── Hero.tsx        # Hero with typing animation + photo
│   │   ├── About.tsx       # Bio + highlights + education
│   │   ├── Experience.tsx  # Timeline-based work history
│   │   ├── Projects.tsx    # Filterable project cards
│   │   ├── Skills.tsx      # Skill groups + stat counters
│   │   ├── Contact.tsx     # Form + social links
│   │   └── Footer.tsx
│   └── shared/
│       ├── CustomCursor.tsx  # Lerp cursor with hover states
│       └── ParticleField.tsx # Canvas particle animation
├── lib/
│   ├── data.ts             # All portfolio content
│   └── utils.ts            # cn() helper
├── styles/
│   └── globals.css         # Global styles + CSS variables
├── public/
│   ├── profile.jpg         # Your profile photo ← ADD THIS
│   └── resume.pdf          # Your resume PDF ← ADD THIS
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

---

## ✦ Setup

### 1. Add your assets

Place your files in `public/`:
```
public/profile.jpg    ← Your professional headshot
public/resume.pdf     ← Your latest resume (for download button)
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm start
```

---

## ✦ Customization

All content lives in `lib/data.ts`. Update:

- `personal` — name, roles, email, social links
- `about` — bio paragraphs and highlight bullets
- `experience` — job history with highlights and tags
- `projects` — project cards with impact metrics
- `skills` — technology categories
- `education` — degree and GPA

---

## ✦ Deploy to Vercel

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: GitHub → Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Environment Variables

No environment variables required for the base portfolio.

Optional (if you add a contact API):
```
RESEND_API_KEY=your_key_here
```

---

## ✦ Performance

Optimized for Lighthouse 90+ scores:
- `next/image` for optimized photo loading
- Font preconnect headers
- No unused CSS (Tailwind purge)
- Framer Motion tree-shaking
- `react-intersection-observer` for lazy section animations

---

## ✦ Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Fonts | Google Fonts (Orbitron, Syne, JetBrains Mono) |
| Icons | Lucide React |
| Particles | Canvas API (custom) |
| Deployment | Vercel |

---

Built for standing out at **OpenAI · Google DeepMind · NVIDIA · Microsoft · Amazon · Meta** and high-growth AI startups.
