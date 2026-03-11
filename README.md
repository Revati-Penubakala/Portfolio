# Revati — Portfolio

Modern portfolio site built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Framer Motion**. Single codebase, ready to deploy on [Vercel](https://vercel.com).

## Tech stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS**
- **Framer Motion** (spring animations, scroll-reveal)
- **TypeScript**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy

```bash
npm run build
npm start
```

Deploy to Vercel: connect the repo or run `vercel`. Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://revati.dev`) for sitemap and meta tags.

## Content

All content lives in **`lib/site.ts`**:

- **person** — name, headline, tagline, description, email, location, summary
- **links** — LinkedIn, GitHub, optional resume
- **experienceCard** / **educationCard** — About section cards
- **aboutBio** — short bio
- **skillGroups** — Experience section skill cards
- **featuredProjects** — projects (carousel on home + `/projects` list)
- **certifications** — optional certifications grid

Change this file to rebrand for another person.

## Sections

1. **Hero** — profile initial/photo, name, role, tagline, summary, Contact / View Projects / LinkedIn / GitHub  
2. **About** — “Get To Know More” + About Me, Experience + Education cards, bio  
3. **Experience** — skill groups (Backend, AI, Cloud, Front-end) with levels  
4. **Projects** — horizontal scroll carousel (scroll-snap), dots; full list at `/projects`  
5. **Certifications** — 2×2 grid (add entries in `lib/site.ts`)  
6. **Contact** — email, LinkedIn, GitHub  
7. **Footer** — nav links, copyright  

## Optional

- **Profile photo**: Replace the initial circle in `components/Hero.tsx` with an `<Image>` pointing to your photo (e.g. in `public/avatar.jpg`).
- **Project images**: In `lib/site.ts`, set `image.src` to your image paths (e.g. `/images/projects/xyz.jpg`) or keep placeholder URLs.
- **Certifications**: Add objects to the `certifications` array in `lib/site.ts`.
