import { useEffect } from 'react'
import { siteConfig } from '../data/site.js'

function updateMeta(selector, content) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute('content', content)
}

/**
 * 同步当前页面的浏览器标题、description 与 OG 标题/描述。
 * 路由页面传入自己的 title 与 description；省略 title 时使用站点默认值。
 */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title}｜${siteConfig.brand}`
      : siteConfig.title
    const metaDescription = description || siteConfig.description

    document.title = fullTitle
    updateMeta('meta[name="description"]', metaDescription)
    updateMeta('meta[property="og:title"]', fullTitle)
    updateMeta('meta[property="og:description"]', metaDescription)
  }, [description, title])
}
