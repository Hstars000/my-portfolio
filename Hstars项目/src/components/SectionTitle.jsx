export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto items-center text-center' : 'items-start'} flex max-w-3xl flex-col ${className}`}
    >
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          {eyebrow}
        </p>
      ) : null}

      <Heading className="text-balance text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
        {title}
      </Heading>

      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
