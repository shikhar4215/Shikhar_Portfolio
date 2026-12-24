# Shikhar Shah · Portfolio

Personal portfolio site for a data analyst. Built with Next.js 16 (App Router), Tailwind CSS 4 and TypeScript, made for Vercel.

- Sections: Hero, About + skills, Projects (cards + case study pages), Experience timeline + resume PDF, Contact form
- Light/dark mode (remembers the visitor's choice, follows the system by default)
- Subtle scroll animations that switch off for people who prefer reduced motion
- SEO: page titles and descriptions, Open Graph image generated from your data, sitemap.xml, robots.txt

## Edit the content

Everything lives in **`src/data/portfolio.ts`**: name, links, bio, skills, experience, education and projects.

**Add a project:** copy one object in the `projects` array, change the `slug` (it becomes the URL `/projects/<slug>`), and put its images in `public/projects/`. The card and the case study page are created automatically.

**Add your photo:** put a passport-ratio (35:45) photo in `public/` (currently `shikhar-shah.jpg`) and set `photo` in `profile` to its path. Set it to `null` to show your initials instead.

**Update the resume:** replace `public/Shikhar_Shah_Resume.pdf` (keep the same name).

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Contact form (Formspree, free)

1. Sign up at https://formspree.io and create a form. Copy its ID (the part after `formspree.io/f/`).
2. Locally: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID`.
3. On Vercel: Project → Settings → Environment Variables → add `NEXT_PUBLIC_FORMSPREE_ID`, then redeploy.

Without an ID, the form still works by opening the visitor's email app with the message filled in.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new, sign in with GitHub, and import the repository. Vercel detects Next.js; keep the defaults.
3. Add the environment variables:
   - `NEXT_PUBLIC_FORMSPREE_ID`: your Formspree form ID
   - `NEXT_PUBLIC_SITE_URL` (optional): only needed for a custom domain. Otherwise the Vercel production URL is used for SEO automatically.
4. Click **Deploy**. Every push to `main` redeploys automatically, and pull requests get preview links.

To use a custom domain: Vercel project → Settings → Domains.

## Project structure

```
src/
  app/
    page.tsx                  home page (all sections)
    projects/[slug]/page.tsx  case study page
    opengraph-image.tsx       social preview image
    sitemap.ts, robots.ts     SEO
  components/                 Hero, About, Projects, Experience, Contact, ...
  data/portfolio.ts           ALL content
public/
  projects/                   project images
  Shikhar_Shah_Resume.pdf
```
