import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { EASE_OUT } from '../lib/motion.js'
import ImagePlaceholder from './ImagePlaceholder.jsx'
import Tag from './Tag.jsx'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'

/**
 * 通用作品灯箱。
 * 由父级使用 AnimatePresence 按需挂载：传入 images、标题和说明即可展示，
 * 支持多图切换、Esc 关闭、方向键切换、焦点约束与背景滚动锁定。
 */
export function Lightbox({
  images = [],
  title = '作品大图',
  description = '',
  meta = '',
  tags = [],
  suggestedAspectRatio = '4 / 3',
  onClose,
}) {
  const safeImages = images.length > 0 ? images : ['']
  const [currentIndex, setCurrentIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const titleId = useId()
  const descriptionId = useId()
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  const safeIndex = Math.min(currentIndex, safeImages.length - 1)
  const currentImage = safeImages[safeIndex]
  const hasMultipleImages = safeImages.length > 1
  const imageCount = safeImages.length

  const goToPrevious = useCallback(() => {
    setCurrentIndex((index) => (index - 1 + imageCount) % imageCount)
  }, [imageCount])

  const goToNext = useCallback(() => {
    setCurrentIndex((index) => (index + 1) % imageCount)
  }, [imageCount])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }

      if (event.key === 'ArrowLeft' && hasMultipleImages) {
        event.preventDefault()
        goToPrevious()
        return
      }

      if (event.key === 'ArrowRight' && hasMultipleImages) {
        event.preventDefault()
        goToNext()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = panelRef.current?.querySelectorAll(
        FOCUSABLE_SELECTOR,
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [goToNext, goToPrevious, hasMultipleImages, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="关闭作品灯箱"
        className="absolute inset-0 cursor-default bg-[#101010]/90 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-keyshortcuts="Escape ArrowLeft ArrowRight"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className="relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[1120px] flex-col overflow-hidden rounded-2xl bg-surface text-ink shadow-lightbox sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl"
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.99 }
        }
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: EASE_OUT }}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <div className="min-w-0">
            {meta ? (
              <p className="text-xs font-medium tracking-[0.12em] text-ink-subtle uppercase">
                {meta}
              </p>
            ) : null}
            <h2
              id={titleId}
              className="mt-1 text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl"
            >
              {title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="关闭灯箱"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-muted transition-colors duration-200 hover:border-ink hover:text-ink"
            onClick={onClose}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#171717] p-3 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${safeIndex}-${currentImage || 'empty'}`}
              className="flex min-h-0 w-full justify-center"
              initial={
                shouldReduceMotion ? false : { opacity: 0, scale: 0.99 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.22,
                ease: EASE_OUT,
              }}
            >
              <ImagePlaceholder
                src={currentImage}
                alt={`${title} 第 ${safeIndex + 1} 张大图`}
                label={`${title} · 第 ${safeIndex + 1} 张`}
                suggestedAspectRatio={suggestedAspectRatio}
                theme="dark"
                loading="lazy"
                className="max-h-[58dvh] w-full max-w-5xl rounded-xl sm:max-h-[64dvh]"
                imageClassName="object-contain"
              />
            </motion.div>
          </AnimatePresence>

          {hasMultipleImages ? (
            <>
              <button
                type="button"
                aria-label="查看上一张图片"
                className="absolute top-1/2 left-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-accent hover:text-white sm:left-4"
                onClick={goToPrevious}
              >
                <ChevronLeft aria-hidden="true" size={22} />
              </button>
              <button
                type="button"
                aria-label="查看下一张图片"
                className="absolute top-1/2 right-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-accent hover:text-white sm:right-4"
                onClick={goToNext}
              >
                <ChevronRight aria-hidden="true" size={22} />
              </button>
            </>
          ) : null}
        </div>

        {description || tags.length > 0 || hasMultipleImages ? (
          <footer className="shrink-0 border-t border-line px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0 space-y-2.5">
                {description ? (
                  <p
                    id={descriptionId}
                    className="text-sm leading-6 text-ink-muted"
                  >
                    {description}
                  </p>
                ) : null}
                {tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                ) : null}
              </div>

              {hasMultipleImages ? (
                <p
                  aria-live="polite"
                  className="shrink-0 text-sm tabular-nums text-ink-subtle"
                >
                  {safeIndex + 1} / {safeImages.length}
                </p>
              ) : null}
            </div>
          </footer>
        ) : null}
      </motion.section>
    </motion.div>,
    document.body,
  )
}

export default Lightbox
