/**
 * Generates the placeholder photographs in /public/work.
 * Run with: node scripts/generate-placeholders.mjs
 *
 * Each frame is a soft, film-like tonal placeholder so layout and colour can be
 * judged before real photographs are dropped in. Replace the SVGs with your own
 * JPEGs (any filename works — update content/site.ts to match).
 */
import { mkdir, writeFile } from "node:fs/promises"

const frames = [
  { file: "frame-01", w: 2000, h: 1333, tones: ["#ded6c7", "#c3b39b", "#8d7d66"] },
  { file: "frame-02", w: 1600, h: 2000, tones: ["#d8d2cc", "#b3a8a0", "#7d726c"] },
  { file: "frame-03", w: 1600, h: 2000, tones: ["#d3d5cf", "#a9b0a7", "#75806f"] },
  { file: "frame-04", w: 2000, h: 1333, tones: ["#d9d3d6", "#b6a9af", "#837177"] },
  { file: "frame-05", w: 1600, h: 1600, tones: ["#e0d6c4", "#c3a98a", "#8f7458"] },
  { file: "frame-06", w: 1600, h: 2000, tones: ["#d6d8d3", "#aeb3ab", "#7c847a"] },
  { file: "frame-07", w: 2000, h: 1333, tones: ["#dcd7cf", "#bbae9d", "#8a7d6a"] },
  { file: "frame-08", w: 1600, h: 1600, tones: ["#d2d5d9", "#a7adb5", "#777e88"] },
  { file: "frame-09", w: 1600, h: 2000, tones: ["#dcd4c9", "#b6a898", "#83766a"] },
]

const template = ({ w, h, tones: [light, mid, dark] }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Placeholder photograph">
  <defs>
    <linearGradient id="base" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="0.55" stop-color="${mid}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.62" cy="0.28" r="0.85">
      <stop offset="0" stop-color="${light}" stop-opacity="0.95"/>
      <stop offset="0.55" stop-color="${mid}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${dark}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.78">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.16"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="soften" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="${Math.round(Math.min(w, h) / 55)}"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#base)"/>
  <g filter="url(#soften)" opacity="0.9">
    <ellipse cx="${w * 0.68}" cy="${h * 0.3}" rx="${w * 0.42}" ry="${h * 0.4}" fill="${light}"/>
    <ellipse cx="${w * 0.3}" cy="${h * 0.78}" rx="${w * 0.5}" ry="${h * 0.32}" fill="${dark}" opacity="0.55"/>
  </g>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <rect width="${w}" height="${h}" fill="url(#vignette)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.06"/>
</svg>
`

await mkdir(new URL("../public/work/", import.meta.url), { recursive: true })

for (const frame of frames) {
  const svg = template(frame)
  await writeFile(
    new URL(`../public/work/${frame.file}.svg`, import.meta.url),
    svg,
    "utf8",
  )
  console.log(`wrote public/work/${frame.file}.svg (${frame.w}×${frame.h})`)
}
