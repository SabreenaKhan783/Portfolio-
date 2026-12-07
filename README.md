# Sabreena Khan — Portfolio

Premium interactive portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, and **EmailJS**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve the production build

## Structure

```
src/
  app/            # App Router: layout, page, globals.css, sitemap, robots, icon
  components/
    animations/   # Cursor, loader, magnetic buttons, scroll reveals
    layout/       # Navbar, Footer
    sections/     # Hero, About, Skills, Projects, Experience, Process, GitHub, Contact
    three/        # React Three Fiber hero scene
  data/           # Site content: projects, skills, experience, links
public/           # Static assets (profile image, resume, screenshots)
```

## Environment

No environment variables required. EmailJS credentials are configured in `src/components/sections/Contact.tsx`.
