"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

import { works } from "@/content/site"
import { cn } from "@/lib/utils"

export function WorkGallery() {
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const activeWork = active === null ? null : works[active]

  const close = useCallback(() => setActive(null), [])

  const step = useCallback((direction: 1 | -1) => {
    setActive((current) => {
      if (current === null) return current
      return (current + direction + works.length) % works.length
    })
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (active !== null && !dialog.open) {
      dialog.showModal()
    } else if (active === null && dialog.open) {
      dialog.close()
    }
  }, [active])

  useEffect(() => {
    if (active === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault()
        step(1)
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        step(-1)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [active, step])

  return (
    <>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
        {works.map((work, index) => (
          <li
            key={work.id}
            className={cn(
              "min-w-0",
              work.span === "lg:col-span-12" && "sm:col-span-2",
              work.span,
            )}
          >
            <figure className="group">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`View ${work.title}, ${work.category}`}
                className="relative block w-full overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <Image
                  src={work.src}
                  alt={work.alt}
                  width={work.width}
                  height={work.height}
                  sizes={
                    work.span === "lg:col-span-12"
                      ? "(min-width: 1024px) 1152px, 100vw"
                      : "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                  }
                  className="h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/5" />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="label">{work.category}</span>
                <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  {work.title}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        aria-label="Selected work viewer"
        className="w-full max-w-[min(92vw,1200px)] bg-transparent p-0 text-background backdrop:bg-foreground/85 backdrop:backdrop-blur-sm"
      >
        {activeWork ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 text-xs text-background/70">
              <span className="label text-background/60">
                {String((active ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(works.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                className="label text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
              >
                Close
              </button>
            </div>

            <Image
              key={activeWork.id}
              src={activeWork.src}
              alt={activeWork.alt}
              width={activeWork.width}
              height={activeWork.height}
              sizes="92vw"
              className="mx-auto h-auto max-h-[74vh] w-auto max-w-full object-contain"
              priority
            />

            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="font-heading text-lg text-background">
                  {activeWork.title}
                </p>
                <p className="label text-background/60">{activeWork.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photograph"
                  className="grid size-10 place-items-center border border-background/30 text-background transition-colors hover:border-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photograph"
                  className="grid size-10 place-items-center border border-background/30 text-background transition-colors hover:border-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
