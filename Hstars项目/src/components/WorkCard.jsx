import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2, Star } from 'lucide-react'
import { EASE_OUT } from '../lib/motion.js'
import ImagePlaceholder from './ImagePlaceholder.jsx'
import Tag from './Tag.jsx'

const cardVariants = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
}

const mediaVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.035,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

/**
 * 作品卡片：整卡可点击并触发父级传入的 onClick(work)。
 * hover 时卡片轻微上移、阴影加深，封面轻微放大；减少动态效果时自动关闭变换。
 */
export function WorkCard({
  work,
  subCategory,
  hoverTags = [],
  onClick,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      variants={cardVariants}
      initial="rest"
      animate="rest"
      whileHover={shouldReduceMotion ? undefined : 'hover'}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-[border-color,box-shadow] duration-300 hover:border-ink/20 hover:shadow-card-hover focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-canvas ${className}`}
    >
      <div className="relative overflow-hidden rounded-t-2xl">
        <motion.div variants={mediaVariants} className="will-change-transform">
          <ImagePlaceholder
            src={work.cover}
            alt={work.title}
            label={work.title}
            suggestedAspectRatio={subCategory.aspectRatio}
          />
        </motion.div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-ink/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <Maximize2 size={16} />
        </span>

        {hoverTags.length > 0 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 flex-wrap gap-2 bg-ink/85 p-4 opacity-0 backdrop-blur-sm transition-[opacity,transform] duration-200 ease-smooth group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none"
          >
            {hoverTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
          <span className="font-medium tracking-[0.08em] uppercase">
            {subCategory.label} · {work.year}
          </span>
          {work.featured ? (
            <span className="inline-flex items-center gap-1 font-medium text-accent-strong">
              <Star aria-hidden="true" size={13} />
              精选
            </span>
          ) : null}
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-ink">
          {work.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">
          {work.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {work.tags.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      {onClick ? (
        <button
          type="button"
          aria-label={`查看作品大图：${work.title}`}
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none"
          onClick={() => onClick(work)}
        />
      ) : null}
    </motion.article>
  )
}

export default WorkCard
