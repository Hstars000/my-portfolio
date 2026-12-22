import { ImageOff } from 'lucide-react'
import { useState } from 'react'

const placeholderThemes = {
  light: {
    surface: 'bg-placeholder',
    icon: 'border-placeholder-strong bg-white text-ink-muted',
    label: 'text-ink',
    meta: 'text-ink-muted',
  },
  dark: {
    surface: 'bg-neutral-800',
    icon: 'border-neutral-700 bg-neutral-900 text-neutral-300',
    label: 'text-neutral-100',
    meta: 'text-neutral-400',
  },
}

/**
 * 图片与缺图占位组件。
 *
 * - 图片存在时渲染图片，加载失败或 src 为空时自动切换为灰色占位块。
 * - suggestedAspectRatio 用于约束容器比例并提示素材建议宽高比。
 * - 替换真实图片：把文件放入 public/assets 对应目录，再更新 works.js 的路径。
 */
export function ImagePlaceholder({
  src,
  alt = '',
  label = '作品图片',
  suggestedAspectRatio = '4 / 3',
  theme = 'light',
  loading = 'lazy',
  className = '',
  imageClassName = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const isUnavailable = !src || failedSrc === src
  const colors = placeholderThemes[theme] ?? placeholderThemes.light

  return (
    <div
      className={`relative isolate w-full overflow-hidden rounded-[inherit] bg-placeholder ${className}`}
      style={{ aspectRatio: suggestedAspectRatio }}
    >
      {isUnavailable ? (
        <div
          role="img"
          aria-label={`${label}，图片待补充，建议宽高比 ${suggestedAspectRatio}`}
          className={`flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 py-5 text-center ${colors.surface}`}
        >
          <span
            aria-hidden="true"
            className={`inline-flex size-10 items-center justify-center rounded-full border ${colors.icon}`}
          >
            <ImageOff size={18} strokeWidth={1.75} />
          </span>
          <span
            className={`line-clamp-2 max-w-full break-words text-sm font-medium ${colors.label}`}
          >
            {label}
          </span>
          <span className={`text-xs leading-5 ${colors.meta}`}>
            图片待补充 · 建议宽高比 {suggestedAspectRatio}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          draggable="false"
          className={`h-full w-full object-cover ${imageClassName}`}
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  )
}

export default ImagePlaceholder
