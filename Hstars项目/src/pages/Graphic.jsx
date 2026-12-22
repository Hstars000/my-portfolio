import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FolderOpen, Palette } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import {
  Container,
  Lightbox,
  ScrollReveal,
  SectionTitle,
  Tag,
  WorkCard,
} from '../components/index.js'
import { workTaxonomy } from '../data/categories.js'
import { works } from '../data/works.js'
import usePageMeta from '../hooks/usePageMeta.js'
import { EASE_OUT } from '../lib/motion.js'

const SECTION_KEYS = ['ecommerce', 'offline']

const subCategoryById = new Map(
  workTaxonomy.graphic.subCategories.map((subCategory) => [
    subCategory.id,
    subCategory,
  ]),
)

// 空状态提示：works.js 中对应 subCategory 暂无数据时展示。
const assetGuides = {
  'ecommerce-main': {
    folder: 'public/assets/graphic/ecommerce/',
    suggestedSize: '1200 × 1200 px',
  },
  'ecommerce-detail': {
    folder: 'public/assets/graphic/ecommerce/',
    suggestedSize: '750 × 1000 px / 单屏切片',
  },
  'ecommerce-retouch': {
    folder: 'public/assets/graphic/ecommerce/',
    suggestedSize: '1200 × 1200 px',
  },
  'ecommerce-banner': {
    folder: 'public/assets/graphic/ecommerce/',
    suggestedSize: '1920 × 480 px',
  },
  'offline-poster': {
    folder: 'public/assets/graphic/offline/',
    suggestedSize: '1200 × 1800 px',
  },
  'offline-rollup': {
    folder: 'public/assets/graphic/offline/',
    suggestedSize: '900 × 2700 px',
  },
  'offline-trifold': {
    folder: 'public/assets/graphic/offline/',
    suggestedSize: '1800 × 1200 px',
  },
  'offline-dm': {
    folder: 'public/assets/graphic/offline/',
    suggestedSize: '1200 × 1600 px',
  },
  'offline-packaging': {
    folder: 'public/assets/graphic/offline/',
    suggestedSize: '1600 × 1200 px',
  },
}

const graphicSections = {
  ecommerce: {
    label: '电商部分',
    index: '01',
    description:
      '围绕商品转化组织的电商视觉，从首屏主图到详情页与活动 Banner，保持信息层级清晰、品牌语气统一。',
    subCategoryIds: [
      'ecommerce-main',
      'ecommerce-detail',
      'ecommerce-retouch',
      'ecommerce-banner',
    ],
  },
  offline: {
    label: '线下展品部分',
    index: '02',
    description:
      '面向真实空间与印刷场景的线下物料，用版式、字体与图像建立远距离识别和近距离阅读体验。',
    subCategoryIds: [
      'offline-poster',
      'offline-rollup',
      'offline-trifold',
      'offline-dm',
      'offline-packaging',
    ],
  },
}

export default function Graphic() {
  usePageMeta({
    title: '平面设计',
    description:
      '浏览平面设计作品，包括电商主图、详情页、产品精修、Banner、海报、易拉宝、三折页、DM 商单与包装设计。',
  })

  const [activeSection, setActiveSection] = useState('ecommerce')
  const [lightboxItem, setLightboxItem] = useState(null)
  const tabRefs = useRef({})
  const shouldReduceMotion = useReducedMotion()

  const closeLightbox = useCallback(() => setLightboxItem(null), [])
  const openWork = useCallback((work, subCategory) => {
    setLightboxItem({ work, subCategory })
  }, [])

  const section = graphicSections[activeSection]
  const activeSubCategories = section.subCategoryIds
    .map((id) => subCategoryById.get(id))
    .filter(Boolean)

  const handleTabKeyDown = (event, currentKey) => {
    const currentIndex = SECTION_KEYS.indexOf(currentKey)
    let nextIndex

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % SECTION_KEYS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + SECTION_KEYS.length) % SECTION_KEYS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = SECTION_KEYS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextKey = SECTION_KEYS[nextIndex]
    setActiveSection(nextKey)
    tabRefs.current[nextKey]?.focus()
  }

  return (
    <>
      <Container className="py-12 sm:py-16 lg:py-20">
        <ScrollReveal>
          <SectionTitle
            as="h1"
            eyebrow={
              <>
                <Palette aria-hidden="true" size={15} />
                Graphic Design
              </>
            }
            title="平面设计"
            description="用清晰的视觉层级与一致的品牌语言，把商业信息转化为有记忆点的画面。"
          />
        </ScrollReveal>

        <div className="mt-8 sm:mt-10">
          <div
            role="tablist"
            aria-label="平面设计板块"
            className="inline-flex w-full gap-1 rounded-full border border-line bg-surface p-1.5 shadow-card sm:w-auto"
          >
            {SECTION_KEYS.map((key) => {
              const isActive = activeSection === key
              const sectionItem = graphicSections[key]

              return (
                <button
                  key={key}
                  ref={(node) => {
                    tabRefs.current[key] = node
                  }}
                  id={`graphic-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`graphic-panel-${key}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`relative flex-1 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 sm:flex-none ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  onClick={() => setActiveSection(key)}
                  onKeyDown={(event) => handleTabKeyDown(event, key)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="graphic-active-tab"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.24,
                        ease: EASE_OUT,
                      }}
                    />
                  ) : null}
                  <span className="relative z-10">{sectionItem.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSection}
            id={`graphic-panel-${activeSection}`}
            role="tabpanel"
            aria-labelledby={`graphic-tab-${activeSection}`}
            tabIndex={0}
            className="mt-10 space-y-12 outline-none sm:mt-12 sm:space-y-14"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, y: -6 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.24,
              ease: EASE_OUT,
            }}
          >
            <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-ink-subtle uppercase">
                  Board {section.index} / 02
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                  {section.label}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
                {section.description}
              </p>
            </div>

            {activeSubCategories.map((subCategory) => {
              const items = works.filter(
                (work) =>
                  work.category === 'graphic' &&
                  work.subCategory === subCategory.id,
              )
              const guide = assetGuides[subCategory.id]

              return (
                <section
                  key={subCategory.id}
                  aria-labelledby={`graphic-subcategory-${subCategory.id}`}
                  className="space-y-6"
                >
                  <ScrollReveal>
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        id={`graphic-subcategory-${subCategory.id}`}
                        className="text-xl font-semibold tracking-[-0.02em] text-ink"
                      >
                        {subCategory.label}
                      </h3>
                      <Tag tone="outline">{items.length} 件作品</Tag>
                    </div>
                  </ScrollReveal>

                  {items.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {items.map((work, index) => (
                        <ScrollReveal
                          key={work.id}
                          delay={index * 0.05}
                          className="h-full"
                        >
                          <WorkCard
                            work={work}
                            subCategory={subCategory}
                            onClick={(selectedWork) =>
                              openWork(selectedWork, subCategory)
                            }
                          />
                        </ScrollReveal>
                      ))}
                    </div>
                  ) : (
                    <ScrollReveal>
                      <EmptyCategoryState
                        label={subCategory.label}
                        subCategoryId={subCategory.id}
                        guide={guide}
                      />
                    </ScrollReveal>
                  )}
                </section>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </Container>

      <AnimatePresence>
        {lightboxItem ? (
          <Lightbox
            key={lightboxItem.work.id}
            images={lightboxItem.work.images}
            title={lightboxItem.work.title}
            description={lightboxItem.work.description}
            meta={`平面设计 / ${lightboxItem.subCategory.group} / ${lightboxItem.subCategory.label} / ${lightboxItem.work.year}`}
            tags={lightboxItem.work.tags}
            suggestedAspectRatio={lightboxItem.subCategory.aspectRatio}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}

function EmptyCategoryState({ label, subCategoryId, guide }) {
  return (
    <div
      role="status"
      data-empty-state={subCategoryId}
      className="flex flex-col gap-4 rounded-2xl border border-dashed border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
        <FolderOpen aria-hidden="true" size={22} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">暂无「{label}」作品</p>
        <p className="mt-1.5 text-sm leading-7 text-ink-muted">
          请将图片放入{' '}
          <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs break-all text-ink">
            {guide?.folder}
          </code>
          ，再在 works.js 中添加 category 为 graphic、subCategory 为{' '}
          <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs break-all text-ink">
            {subCategoryId}
          </code>{' '}
          的作品。
        </p>
      </div>
      {guide?.suggestedSize ? (
        <Tag tone="accent" size="md" className="w-fit shrink-0">
          建议 {guide.suggestedSize}
        </Tag>
      ) : null}
    </div>
  )
}
