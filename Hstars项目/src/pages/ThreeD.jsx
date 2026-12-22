import { AnimatePresence } from 'framer-motion'
import { Box, FolderOpen } from 'lucide-react'
import { useCallback, useState } from 'react'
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

const subCategoryById = new Map(
  workTaxonomy['3d'].subCategories.map((subCategory) => [
    subCategory.id,
    subCategory,
  ]),
)

const sectionContent = {
  '3d-product-model': {
    index: '01',
    eyebrow: 'Modeling',
    hoverLabel: '建模',
    folder: 'public/assets/3d/product/',
    description:
      '从结构比例与硬表面细节出发，建立准确、清晰且便于后续延展的三维产品模型。',
  },
  '3d-product-render': {
    index: '02',
    eyebrow: 'Rendering',
    hoverLabel: '渲染',
    folder: 'public/assets/3d/render/',
    description:
      '通过材质、灯光与镜头控制，让产品的质感、结构与品牌气质在同一画面中被准确感知。',
  },
  '3d-scene-render': {
    index: '03',
    eyebrow: 'Scene',
    hoverLabel: '场景',
    folder: 'public/assets/3d/render/',
    description:
      '围绕产品搭建具有叙事感的空间，用构图、自然光与氛围强化真实的使用情境。',
  },
}

const sectionKeys = [
  '3d-product-model',
  '3d-product-render',
  '3d-scene-render',
]

export default function ThreeD() {
  usePageMeta({
    title: '三维设计',
    description:
      '浏览三维设计作品，包括产品建模、产品渲染与场景渲染，展示结构、材质、光影和空间表现能力。',
  })

  const [lightboxItem, setLightboxItem] = useState(null)

  const closeLightbox = useCallback(() => setLightboxItem(null), [])
  const openWork = useCallback((work, subCategory) => {
    setLightboxItem({ work, subCategory })
  }, [])

  return (
    <>
      <Container className="py-12 sm:py-16 lg:py-20">
        <ScrollReveal>
          <SectionTitle
            as="h1"
            eyebrow={
              <>
                <Box aria-hidden="true" size={15} />
                3D Design
              </>
            }
            title="三维设计"
            description="从产品结构到材质光影与空间氛围，用三维视觉把产品概念转化为可感知的完整画面。"
          />
        </ScrollReveal>

        <div className="mt-10 border-t border-line sm:mt-14">
          {sectionKeys.map((key) => {
            const subCategory = subCategoryById.get(key)
            const content = sectionContent[key]
            if (!subCategory || !content) return null

            const items = works.filter(
              (work) =>
                work.category === '3d' && work.subCategory === subCategory.id,
            )

            return (
              <section
                key={subCategory.id}
                aria-labelledby={`three-d-heading-${subCategory.id}`}
                className="grid gap-8 border-b border-line py-10 lg:grid-cols-[minmax(0,0.74fr)_minmax(0,1.5fr)] lg:gap-12 lg:py-14 xl:gap-16"
              >
                <ScrollReveal className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                  <div className="flex flex-col items-start">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-sm font-semibold tracking-[0.14em] text-accent-strong">
                        {content.index}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-accent" />
                      <Tag tone="outline">{items.length} 件作品</Tag>
                    </div>

                    <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-ink-subtle uppercase">
                      {content.eyebrow}
                    </p>
                    <h2
                      id={`three-d-heading-${subCategory.id}`}
                      className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl"
                    >
                      {subCategory.label}
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted sm:text-base">
                      {content.description}
                    </p>
                    <Tag tone="accent" size="md" className="mt-5">
                      建议画幅 {subCategory.aspectRatio}
                    </Tag>
                  </div>
                </ScrollReveal>

                <div className="min-w-0">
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
                            hoverTags={[
                              content.hoverLabel,
                              ...work.tags.slice(1, 3),
                            ]}
                            onClick={(selectedWork) =>
                              openWork(selectedWork, subCategory)
                            }
                          />
                        </ScrollReveal>
                      ))}
                    </div>
                  ) : (
                    <ScrollReveal>
                      <div
                        role="status"
                        className="flex flex-col gap-4 rounded-2xl border border-dashed border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
                      >
                        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                          <FolderOpen aria-hidden="true" size={22} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-ink">
                            暂无「{subCategory.label}」作品
                          </p>
                          <p className="mt-1.5 text-sm leading-7 text-ink-muted">
                            请将图片放入{' '}
                            <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs break-all text-ink">
                              {content.folder}
                            </code>
                            ，再在 works.js 中添加对应 subCategory 的作品。
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </Container>

      <AnimatePresence>
        {lightboxItem ? (
          <Lightbox
            key={lightboxItem.work.id}
            images={lightboxItem.work.images}
            title={lightboxItem.work.title}
            description={lightboxItem.work.description}
            meta={`三维设计 / ${lightboxItem.subCategory.label} / ${lightboxItem.work.year}`}
            tags={lightboxItem.work.tags}
            suggestedAspectRatio={lightboxItem.subCategory.aspectRatio}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
