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
file first. Personal details still to be filled in are marked `[placeholder]` in
a comment or inline. The photographs are free stock images (see below).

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
| Photos                      | `public/work/*.jpg` (see below)                      |
| Site URL for metadata       | `app/layout.tsx` → `metadataBase`                    |
| Favicon                     | `app/favicon.ico`                                    |

### Photographs

The demo uses **free stock photographs from [Unsplash](https://unsplash.com)**
instead of blank placeholders, so the layout can be judged with real images.
They are free to use under the [Unsplash License](https://unsplash.com/license)
(no attribution required). They are other people's photographs, though — replace
them with your own work before publishing.

To use real photographs:

1. Put your files in `public/work/` (JPEG/WebP/AVIF recommended).
2. Point `src` in `content/site.ts` → `works` at the new file, e.g.
   `src: "/work/coastline-01.jpg"`.
3. Update that entry's `width` and `height` to the file's real pixel dimensions
   (used to reserve space and avoid layout shift).
4. Replace the `alt` text with a short description of the photograph.
5. The hero image is `hero.jpg` and the about image is `about.jpg` — swap those
   paths in `app/page.tsx` (search for `/work/hero.jpg` and `/work/about.jpg`).
6. Once every image is yours, remove the `photoCredits` list in
   `content/site.ts` and this section of the README.

Aim for long-edge ~2000px and keep files under a few hundred KB. Next.js
optimises and serves responsive sizes automatically for raster images. The
crops are 3:2 (landscape), 4:5 (portrait) and 1:1 (detail / about); keeping
those ratios preserves the grid rhythm.

#### Stock photo credits

| File        | Source                                                    |
| ----------- | --------------------------------------------------------- |
| `hero.jpg`     | https://images.unsplash.com/photo-1506794778202-cad84cf45f1d |
| `work-01.jpg`  | https://images.unsplash.com/photo-1454496522488-7a8e488e8606 |
| `work-02.jpg`  | https://images.unsplash.com/photo-1494790108377-be9c29b29330 |
| `work-03.jpg`  | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d |
| `work-04.jpg`  | https://images.unsplash.com/photo-1483985988355-763728e1935b |
| `work-05.jpg`  | https://images.unsplash.com/photo-1495474472287-4d71bcdd2085 |
| `work-06.jpg`  | https://images.unsplash.com/photo-1515886657613-9f3515b0c78f |
| `work-07.jpg`  | https://images.unsplash.com/photo-1507525428034-b723cf961d3e |
| `about.jpg`    | https://images.unsplash.com/photo-1492691527719-9d1e07e534b4 |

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
public/work/          photographs (stock demo images)
```

## Design notes

- **Type:** Newsreader (display, light weights and italics) over Inter (body).
  Both are self-hosted by `next/font`, so there are no third-party font requests.
- **Colour:** warm paper (`--background`) and ink (`--foreground`) with a muted
  stone border. The contact section inverts to ink to make the email the
  loudest thing on the page after the photographs.
- **Layout:** 12-column grid, wide margins, hairline rules, and images cropped
  to consistent ratios (3:2, 4:5, 1:1). Generous vertical rhythm
  (`py-24 lg:py-32`).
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
