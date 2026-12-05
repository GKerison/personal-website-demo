import Image from "next/image"
import Link from "next/link"

import { SectionHeading } from "@/components/section-heading"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WorkGallery } from "@/components/work-gallery"
import {
  disciplines,
  intro,
  pricing,
  pricingNote,
  site,
} from "@/content/site"

const headingFont =
  "font-heading font-light tracking-[-0.02em] leading-[0.98] text-balance"

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        {/* Introduction */}
        <section
          id="top"
          className="mx-auto w-full max-w-6xl px-6 pb-24 pt-14 sm:pt-20 lg:px-10 lg:pb-32 lg:pt-24"
        >
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="label">{intro.eyebrow}</p>
              <h1
                className={`mt-8 text-[clamp(2.75rem,7vw,5.25rem)] ${headingFont}`}
              >
                {intro.headline[0]}
                <br />
                <em className="italic">{intro.headline[1]}</em>
              </h1>
              <p className="mt-8 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground text-pretty sm:text-base">
                {intro.body}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm tracking-tight transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Enquire about a commission
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
                <Link
                  href="#work"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  View selected work
                  <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src="/work/frame-09.svg"
                  alt="Placeholder for a portrait photograph — replace with your own work."
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="label">Portrait</span>
                <span className="text-sm text-muted-foreground">Frame 09</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Selected work */}
        <section
          id="work"
          className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32"
        >
          <SectionHeading
            index="01 — Selected work"
            title="A short edit, made on location."
            lead="Portraits, editorial stories and landscape made in available light. Seven frames from recent commissions and personal walks."
          />
          <div className="mt-12 lg:mt-16">
            <WorkGallery />
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-24 border-y border-border/70 bg-secondary/50"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-32">
            <figure className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src="/work/frame-08.svg"
                  alt="Placeholder for a photograph of the photographer at work — replace with your own image."
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 label">
                In the field — replace with a photograph of yourself
              </figcaption>
            </figure>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="label">02 — About</p>
              <h2 className={`mt-6 text-4xl sm:text-5xl ${headingFont}`}>
                Working slowly,
                <br />
                <em className="italic">looking closely.</em>
              </h2>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
                <p>{intro.second}</p>
                <p>
                  I work alone or with a small assistant, keep direction light,
                  and send a first edit within a week. Prints are made in small
                  runs on archival paper.
                </p>
              </div>

              <ul className="mt-12 divide-y divide-border border-t border-border">
                {disciplines.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <span className="text-sm tracking-tight">{item.title}</span>
                    <span className="text-sm text-muted-foreground sm:text-right">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32"
        >
          <SectionHeading
            index="03 — Pricing"
            title="Rates, kept simple."
            lead="Three ways to work together. Each includes editing, a private online gallery and travel within [region]."
          />

          <div className="mt-14 grid gap-px border-t border-border bg-border sm:grid-cols-3">
            {pricing.map((tier, index) => (
              <div
                key={tier.name}
                className="flex flex-col bg-background px-0 pb-10 pt-8 sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="label text-foreground">{tier.name}</h3>
                  <span className="label">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-6 font-heading text-4xl tracking-tight">
                  {tier.price}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{tier.unit}</p>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.includes.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 text-border sm:w-5"
                      >
                        —
                      </span>
                      <span className="text-foreground/80">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {pricingNote}{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Ask for a quote
            </a>
            .
          </p>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 bg-foreground text-background"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
            <p className="label text-background/55">04 — Contact</p>
            <h2
              className={`mt-6 max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] ${headingFont}`}
            >
              Have a story in mind?
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="group mt-10 inline-flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-background/40 pb-2 font-heading text-[clamp(1.6rem,4.2vw,3rem)] tracking-tight transition-colors hover:border-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
            >
              <span className="break-all">{site.email}</span>
              <span
                aria-hidden="true"
                className="text-[0.5em] text-background/60 transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <div className="mt-16 flex flex-col gap-3 border-t border-background/15 pt-6 text-sm text-background/60 sm:flex-row sm:items-center sm:justify-between">
              <p>{site.availability}</p>
              <p>{site.location}</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
