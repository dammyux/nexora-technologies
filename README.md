# NEXORA Technologies

**Engineering ambitious digital experiences.**

NEXORA Technologies is a fictional full-service technology company website built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, and **Zod**. Its centerpiece is an interactive **"Choose Your Mission Team"** Hero Armory where selecting one of six Marvel-inspired specialist divisions dynamically transforms the site's visual theme via semantic CSS custom properties (`data-theme`).

> **Concept Disclaimer:** This is an unofficial, non-commercial fan-inspired concept project created as a frontend engineering and UI/UX portfolio showcase. It is not affiliated with, endorsed by, or sponsored by Marvel Entertainment, The Walt Disney Company, or any rights holder. All UI emblems, layouts, and visual assets are original.

---

## Features

- **Hero Armory & Multi-Theme Engine:** One codebase with six distinct division themes (`product-engineering`, `performance-engineering`, `digital-strategy`, `experience-intelligence`, `interface-design`, `growth-intelligence`) plus `mission-control` default, persisted in `localStorage` and synced with division routes.
- **Full Route Suite:**
  - `/` — Mission Control homepage & Hero Armory
  - `/divisions/[division]` — Six dedicated specialist division pages
  - `/services` — Full-spectrum capabilities overview
  - `/work` & `/work/[slug]` — Selected work & detailed case studies
  - `/process` — Five-stage delivery workflow
  - `/about` — Engineering principles & concept notice
  - `/faq` — Accessible interactive FAQ accordion
  - `/contact` — Validated inquiry form (React Hook Form + Zod + honeypot + `/api/contact` or Formspree)
- **Accessibility & Performance:** Semantic landmarks, skip-to-content link, visible focus rings across all themes, WCAG AA contrast, and `prefers-reduced-motion` support.
- **SEO Ready:** Page-level metadata, Open Graph tags, `sitemap.xml`, and `robots.txt`.

---

## Local Development

### Prerequisites

- **Node.js** 20+ (tested on Node v24)
- **npm** 10+

### Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server locally
- `npm run lint` — Run ESLint checks

### Optional Environment Variables

Create `.env.local` if you want to customize the canonical URL or route contact form submissions to Formspree:

```env
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

---

## Deploying to Netlify

1. Push this repository to GitHub.
2. Connect the repository in Netlify.
3. Netlify will read `netlify.toml` (`npm run build`, `.next` publish directory, `@netlify/plugin-nextjs`, and security headers).
4. Set `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) in Netlify's environment variables.
