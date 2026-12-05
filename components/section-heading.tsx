export function SectionHeading({
  index,
  title,
  lead,
}: {
  index: string
  title: string
  lead?: string
}) {
  return (
    <div className="grid gap-6 border-t border-border pt-8 md:grid-cols-12 md:gap-8">
      <p className="label md:col-span-3">{index}</p>
      <div className="md:col-span-9">
        <h2 className="font-heading text-3xl font-light tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {lead ? (
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  )
}
