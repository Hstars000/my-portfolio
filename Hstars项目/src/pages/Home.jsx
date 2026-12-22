import { AnimatePresence } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Box,
  Mail,
  Palette,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Container,
  IpMascot,
  Lightbox,
  ScrollReveal,
  SectionTitle,
  Tag,
  WorkCard,
} from '../components/index.js'
import { workTaxonomy } from '../data/categories.js'
import { siteConfig } from '../data/site.js'
import { works } from '../data/works.js'
import usePageMeta from '../hooks/usePageMeta.js'

const introCopy = {
  eyebrow: 'HSTARS的作品集 · 平面设计 × 三维设计',
  title: '把复杂的信息，做成清晰而有记忆点的视觉。',
  identity: '我是胡新晨（HSTARS），一名专注于平面设计与三维设计的设计师。',
  focus: '专注平面设计与三维设计，承接品牌视觉、电商内容与三维产品表现项目。',
  strengths: '电商视觉、品牌展陈、产品建模与空间氛围渲染。',
  abilities: ['品牌与电商视觉', '三维产品表现', '创意概念落地'],
}

const categoryMeta = {
  graphic: {
    index: '01',
    eyebrow: 'Graphic Design',
    Icon: Palette,
  },
  '3d': {
    index: '02',
    eyebrow: '3D Design',
    Icon: Box,
  },
}

const featuredWorks = works
  .filter((work) => work.featured)
  .slice(0, 6)
  .map((work) => ({
    work,
    subCategory: workTaxonomy[work.category]?.subCategories.find(
      (item) => item.id === work.subCategory,
    ),
  }))
  .filter((item) => item.subCategory)

export default function Home() {
  const { hash } = useLocation()
  const isContactSection = hash === '#contact'
  const [activeWork, setActiveWork] = useState(null)
  const closeLightbox = useCallback(() => setActiveWork(null), [])

  usePageMeta({
    title: isContactSection ? '联系' : '平面设计 × 三维设计',
    description: isContactSection
      ? '联系胡新晨（HSTARS），洽谈平面设计、三维设计、产品表现与项目合作。'
      : '浏览胡新晨（HSTARS）的作品集，了解平面设计与三维设计能力、代表作品与合作方式。',
  })

  const activeSubCategory = activeWork
    ? workTaxonomy[activeWork.category]?.subCategories.find(
        (item) => item.id === activeWork.subCategory,
      )
    : null

  return (
    <>
      {/* Hero：左侧自我介绍，右侧虚拟 IP */}
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:py-24">
        <ScrollReveal className="min-w-0 space-y-7">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-ink-muted">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {introCopy.eyebrow}
          </p>

          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
            {introCopy.title}
          </h1>

          <div className="max-w-2xl space-y-2.5 text-base leading-8 text-ink-muted">
            <p>
              <strong className="mr-1.5 font-semibold text-ink">我是谁：</strong>
              {introCopy.identity}
            </p>
            <p>
              <strong className="mr-1.5 font-semibold text-ink">做什么：</strong>
              {introCopy.focus}
            </p>
            <p>
              <strong className="mr-1.5 font-semibold text-ink">擅长方向：</strong>
              {introCopy.strengths}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {introCopy.abilities.map((ability, index) => (
              <Tag
                key={ability}
                size="md"
                tone={index === 0 ? 'accent' : 'neutral'}
              >
                {ability}
              </Tag>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#featured-works"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-strong"
            >
              查看作品
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink"
            >
              <Mail aria-hidden="true" size={18} />
              联系我
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="min-w-0">
          <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[2.25rem] border border-line bg-surface px-4 py-6 shadow-card sm:px-8 sm:py-9">
            <span
              aria-hidden="true"
              className="absolute top-7 left-7 size-3 rounded-full bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute right-8 bottom-8 h-2 w-11 rounded-full bg-ink"
            />
            <IpMascot
              size={430}
              animated
              alt="戴圆框眼镜、穿连帽衫并手持数位笔的设计师小助手"
              className="relative z-10"
            />
          </div>
        </ScrollReveal>
      </Container>

      {/* 分类入口 */}
      <Container
        as="section"
        className="space-y-9 border-t border-line py-14 sm:py-18 lg:py-20"
      >
        <ScrollReveal>
          <SectionTitle
            eyebrow="Design disciplines"
            title="选择你的浏览方向"
            description="从平面视觉到三维表现，进入对应分类查看完整作品。"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Object.entries(workTaxonomy).map(([key, category], index) => {
            const meta = categoryMeta[key]
            const Icon = meta.Icon

            return (
              <ScrollReveal key={key} delay={index * 0.05} className="h-full">
                <Link
                  to={`/${key}`}
                  className="group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-ink/20 hover:shadow-card-hover sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                      <Icon aria-hidden="true" size={24} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-6xl leading-none font-semibold tracking-[-0.06em] text-line sm:text-7xl"
                    >
                      {meta.index}
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold tracking-[0.16em] text-ink-subtle uppercase">
                    {meta.eyebrow}
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
                    {category.label}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-ink-muted sm:text-base">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.subCategories.map((item) => (
                      <Tag key={item.id}>{item.label}</Tag>
                    ))}
                  </div>

                  <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-ink transition-colors duration-200 group-hover:text-accent-strong">
                    进入{category.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </Container>

      {/* 精选作品 */}
      <Container
        as="section"
        id="featured-works"
        className="scroll-mt-24 space-y-9 border-t border-line py-14 sm:py-18 lg:py-20"
      >
        <ScrollReveal>
          <SectionTitle
            eyebrow="Featured work"
            title="精选作品"
            description="从平面设计与三维设计项目中选取的六件代表作品，点击卡片可查看大图。"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWorks.map(({ work, subCategory }, index) => (
            <ScrollReveal
              key={work.id}
              delay={index * 0.05}
              className="h-full"
            >
              <WorkCard
                work={work}
                subCategory={subCategory}
                onClick={setActiveWork}
              />
            </ScrollReveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {activeWork && activeSubCategory ? (
          <Lightbox
            key={activeWork.id}
            images={activeWork.images}
            title={activeWork.title}
            description={activeWork.description}
            meta={`${workTaxonomy[activeWork.category].label} / ${activeSubCategory.label} / ${activeWork.year}`}
            tags={activeWork.tags}
            suggestedAspectRatio={activeSubCategory.aspectRatio}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
