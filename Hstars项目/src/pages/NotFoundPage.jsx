import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'

export default function NotFoundPage() {
  usePageMeta({
    title: '页面未找到',
    description: '你访问的页面不存在，请返回 HSTARS的作品集首页继续浏览。',
  })

  return (
    <section className="mx-auto max-w-3xl space-y-5 px-6 py-20 text-center text-ink">
      <p className="text-sm font-medium tracking-[0.16em] text-accent-strong">
        404
      </p>
      <h1 className="text-3xl font-semibold tracking-[-0.03em]">
        页面暂未找到
      </h1>
      <p className="text-ink-muted">请返回首页，或从导航进入作品分类。</p>
      <Link
        to="/"
        aria-label="返回 HSTARS的作品集首页"
        className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors duration-200 hover:text-accent-strong"
      >
        <ArrowLeft aria-hidden="true" size={18} />
        返回首页
      </Link>
    </section>
  )
}
