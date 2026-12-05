import { site } from "@/content/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between lg:px-10">
        <div className="space-y-1">
          <p className="font-heading text-lg tracking-tight">{site.name}</p>
          <p className="label">
            {site.role} · {site.location}
          </p>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <a
            href={`mailto:${site.email}`}
            className="text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {site.email}
          </a>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All photographs are the
            property of the photographer.
          </p>
        </div>
      </div>
    </footer>
  )
}
