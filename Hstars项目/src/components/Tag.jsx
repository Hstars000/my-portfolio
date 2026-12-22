const toneClasses = {
  neutral: 'border-line bg-canvas text-ink-muted',
  accent: 'border-transparent bg-accent-soft text-accent-strong',
  outline: 'border-line bg-transparent text-ink-muted',
}

export function Tag({
  children,
  tone = 'neutral',
  size = 'sm',
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${
        size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-1 text-[11px]'
      } ${toneClasses[tone] ?? toneClasses.neutral} ${className}`}
    >
      {children}
    </span>
  )
}

export default Tag
