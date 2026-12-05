# Photographer portfolio

A single-page portfolio for a photographer, built with the shadcn Next.js
template (Next.js 16, Tailwind CSS v4, shadcn/ui). The layout is deliberately
quiet: photographs carry the page, the interface stays out of the way.

Built from the shadcn preset `b5rR41Mtnc` (`--template next --pointer`).

## Running locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint
pnpm typecheck
```

Add or update shadcn components with:

```bash
pnpm dlx shadcn@latest add <component>
```

## What to replace

All copy, pricing and image references live in **`content/site.ts`** — edit that
file first. Every placeholder is marked `[placeholder]` in a comment or inline.

| What                        | Where                                                |
| --------------------------- | ---------------------------------------------------- |
| Name, role, city            | `content/site.ts` → `site`                           |
| Contact email               | `content/site.ts` → `site.email`                     |
| Availability line           | `content/site.ts` → `site.availability`              |
| Intro headline and copy     | `content/site.ts` → `intro`                          |
| What you shoot              | `content/site.ts` → `disciplines`                    |
| Work titles, categories, alt text | `content/site.ts` → `works`                    |
| Prices and inclusions       | `content/site.ts` → `pricing`                        |
| Pricing footnote            | `content/site.ts` → `pricingNote`                    |
| Photos                      | `public/work/*.svg` (see below)                      |
| Site URL for metadata       | `app/layout.tsx` → `metadataBase`                    |
| Favicon                     | `app/favicon.ico`                                    |

### Photographs

Every image on the page is a generated tonal placeholder, so the site can be
reviewed before any real photographs exist. They are deliberately neutral.

To use real photographs:

1. Put your files in `public/work/` (JPEG/WebP/AVIF recommended).
2. Point `src` in `content/site.ts` → `works` at the new file, e.g.
   `src: "/work/coastline-01.jpg"`.
3. Update that entry's `width` and `height` to the file's real pixel dimensions
   (used to reserve space and avoid layout shift).
4. Replace the `alt` text with a short description of the photograph.
5. The hero image is `frame-09` and the about portrait is `frame-08` — swap
   those paths in `app/page.tsx` (search for `/work/frame-09.svg` and
   `/work/frame-08.svg`).
6. Optional: regenerate the placeholders at any time with
   `node scripts/generate-placeholders.mjs`.

Aim for long-edge ~2000px and keep files under a few hundred KB. Next.js
optimises and serves responsive sizes automatically for raster images.

## Structure

```
app/
  layout.tsx          fonts, metadata, <html> setup
  page.tsx            the single page: intro, work, about, pricing, contact
  globals.css         colour tokens, typography, small utilities
components/
  site-header.tsx     sticky header with nav + email
  site-footer.tsx
  section-heading.tsx
  work-gallery.tsx    photo grid + keyboard-accessible lightbox
content/
  site.ts             all editable content
public/work/          placeholder photographs
scripts/
  generate-placeholders.mjs
```

## Design notes

- **Type:** Newsreader (display, light weights and italics) over Inter (body).
  Both are self-hosted by `next/font`, so there are no third-party font requests.
- **Colour:** warm paper (`--background`) and ink (`--foreground`) with a muted
  stone border. The contact section inverts to ink to make the email the
  loudest thing on the page after the photographs.
- **Layout:** 12-column grid, wide margins, hairline rules, and images sized to
  their own aspect ratios. Generous vertical rhythm (`py-24 lg:py-32`).
- **Interaction:** images open in a native `<dialog>` lightbox; arrow keys move
  between photographs, Esc closes. Respects `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, a skip link, visible focus rings,
  descriptive `alt` text, 11px uppercase labels only for metadata.

## Deploying

The page is fully static. Deploy to Vercel (zero config) or any Node host:

```bash
pnpm build && pnpm start
```

Set the real domain in `metadataBase` before launch so social previews resolve.
