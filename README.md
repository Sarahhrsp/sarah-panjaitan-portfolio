# AI Product Manager Portfolio

A premium, minimal personal portfolio built for an AI Product Manager targeting
FinTech, Financial Services, AI Product Management, Product Strategy, Product
Analytics, and Machine Learning Products.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**,
**Framer Motion**, and **Lucide Icons**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize your content

Almost everything on the site is driven by a single file:

```
lib/data.ts
```

Edit `siteConfig`, `experience`, `featuredProjects`, `projectLibrary`,
`skillGroups`, `education`, `certifications`, and `contactChannels` with your
own information. Types live in `lib/types.ts` if you need to extend a shape.

### Resume

Drop your resume PDF into `public/resume/` and update `resumeHref` in
`lib/data.ts` to point to it (defaults to
`/resume/Alexandra-Reyes-Resume.pdf`).

### Open Graph image

Add a 1200×630 image at `public/images/og-image.png` for link previews on
LinkedIn, X, Slack, etc.

### Colors & type

Design tokens (colors, type scale, shadows, animation) live in
`tailwind.config.ts`. The palette is white / soft gray / near-black ink with a
single blue accent (`accent-500 = #2F6FEE`) — change the `accent` scale to
retheme the entire site.

## Folder structure

```
app/
  layout.tsx        Root layout, SEO metadata, JSON-LD
  page.tsx           Assembles all sections
  globals.css        Design tokens, base styles
  sitemap.ts          Auto-generated sitemap.xml
  robots.ts           Auto-generated robots.txt

components/
  Navbar.tsx
  Hero.tsx
  About.tsx
  Experience.tsx
  FeaturedProjects.tsx
  ProjectLibrary.tsx
  Skills.tsx
  Education.tsx
  Certifications.tsx
  ResumeDownload.tsx
  Contact.tsx
  Footer.tsx
  ui/
    Container.tsx
    Section.tsx
    Button.tsx
    Badge.tsx
    FadeIn.tsx              scroll-reveal + stagger primitives
    AnimatedCounter.tsx     ticking-number stat component
    SignatureMetricCard.tsx the hero's signature drawn-line chart

lib/
  data.ts    all site content (single source of truth)
  types.ts   shared TypeScript interfaces

public/
  resume/    put your resume PDF here
  images/    put your OG image / photos here
```

## Sections included

1. Hero — headline, quantified proof points, signature animated metric card
2. About — narrative bio + career stats
3. Professional Experience — reverse-chronological timeline
4. Featured Projects — deep case studies (problem / approach / outcome / metrics)
5. Project Library — grid of smaller supporting initiatives
6. Skills — grouped by Product Strategy, AI & ML Product, Data & Analytics, Financial Services
7. Education
8. Certifications
9. Resume Download
10. Contact — direct channels + a lightweight mailto-powered form

## Deployment

This is a standard Next.js app — deploy to Vercel, Netlify, or any Node
host:

```bash
npm run build
npm run start
```

## Accessibility & performance notes

- Respects `prefers-reduced-motion`
- Visible focus states on all interactive elements
- Semantic headings and landmark regions throughout
- SEO metadata, Open Graph, Twitter cards, JSON-LD Person schema, sitemap, and robots.txt included out of the box
