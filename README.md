# Dev Portfolio II

Personal portfolio for Richard Haar. Next.js (App Router) + Tailwind CSS v4 + Framer Motion, deployed on Vercel.

## Scripts

```bash
npm run dev     # local dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint (flat config from eslint-config-next)
```

> If `npm run build` fails with `<Html> should not be imported outside of pages/_document`,
> your shell has `NODE_ENV=development` set (some Electron dev terminals do this). Run
> `NODE_ENV=production npm run build` or unset it.

## Where things live

| Path | What |
|---|---|
| `data/projects.ts` | Every project: archive rows, home page featured cards, project pages |
| `data/site.ts` | Home page section nav and work experience |
| `app/page.tsx` | Home page (server component) — About copy lives here |
| `app/archive/page.tsx` | Full project archive table |
| `app/projects/[slug]/page.tsx` | One template for all project pages |
| `components/HomeShell.tsx` | Two-column home layout, scroll spy, nav (client) |
| `app/globals.css` | Theme tokens (`bg`, `copy`, `heading`, `highlight`, `accent`) and shared styles |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | Site icons (Next.js file conventions) |

## Adding a project

Add an entry to `projects` in `data/projects.ts`. It automatically gets a row in the archive and a
simple page at `/projects/<slug>`.

- `featured: true` + `featuredOrder` puts it on the home page.
- `images[0]` is the card thumbnail and page hero. Images go in `public/images/` and need their
  pixel `width`/`height` (`sips -g pixelWidth -g pixelHeight public/images/file.png`).

## Case studies (extended project pages)

Add a `caseStudy` block to a project to get the long-form layout: feature sections with
paragraphs and screenshots, plus previous/next links across featured projects.

```ts
caseStudy: {
  draft: true,             // only renders in `npm run dev`; remove to publish
  role: "Lead engineer",
  sections: [
    {
      heading: "Cost analytics",
      body: ["Paragraph one…", "Paragraph two…"],
      images: [{ src: "/images/x.png", alt: "…", width: 1600, height: 900, caption: "Optional" }],
    },
  ],
},
```

While `draft: true` is set, production builds show the simple page and the dev server shows the
full layout with TODO placeholders for empty sections.
