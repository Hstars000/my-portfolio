import { useEffect, useRef, useState } from 'react'

const ACCENT = 'var(--accent)'
const INK = '#1A1A1A'
const WHITE = '#FFFFFF'
const HOVER_COMPLETE_DELAY = 650

const mascotAnimationCss = `
  @keyframes ip-mascot-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  @keyframes ip-mascot-blink {
    0%, 93%, 100% { transform: scaleY(1); }
    95.5% { transform: scaleY(0.12); }
    97.5% { transform: scaleY(1); }
  }

  @keyframes ip-mascot-complete-pop {
    0% { transform: scale(0.975) translateY(3px); }
    55% { transform: scale(1.012) translateY(-2px); }
    100% { transform: scale(1) translateY(0); }
  }

  .ip-mascot-float {
    animation: ip-mascot-float 3.8s ease-in-out infinite;
  }

  .ip-mascot-blink {
    animation: ip-mascot-blink 4s ease-in-out infinite;
  }

  .ip-mascot-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
  }

  .ip-mascot-frame {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0;
    transform: scale(0.985);
    pointer-events: none;
    user-select: none;
    transition:
      opacity 130ms ease,
      transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ip-mascot-frame[data-active="true"] {
    opacity: 1;
    transform: scale(1);
  }

  .ip-mascot-frame[data-frame="idle"][data-active="true"] {
    z-index: 1;
  }

  .ip-mascot-frame[data-frame="hover"][data-active="true"] {
    z-index: 2;
  }

  .ip-mascot-frame[data-frame="complete"][data-active="true"] {
    z-index: 3;
    animation: ip-mascot-complete-pop 360ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (prefers-reduced-motion: reduce) {
    .ip-mascot-float,
    .ip-mascot-blink,
    .ip-mascot-frame[data-frame="complete"][data-active="true"] {
      animation: none;
    }

    .ip-mascot-frame {
      transition: none;
    }
  }
`

/**
 * 设计师小助手虚拟 IP。
 *
 * 帧素材：
 * - mascot.png：默认待机状态。
 * - mascot-hover.png：鼠标进入后的悬停反馈帧。
 * - mascot-complete.png：短暂停留或点击后的互动完成帧。
 *
 * 换图时保持三个文件名并放入 public/assets/ip/ 即可，无需改代码。
 * 默认图不存在或加载失败时自动显示内联 SVG。
 *
 * 配色只使用 --accent、#1A1A1A 与白色，修改全局 --accent 即可同步换色。
 */
export function IpMascot({
  size = 360,
  animated = true,
  interactive = true,
  src = '/assets/ip/mascot.png',
  hoverSrc = '/assets/ip/mascot-hover.png',
  completeSrc = '/assets/ip/mascot-complete.png',
  alt = '戴圆框眼镜、穿连帽衫并手持数位笔的设计师小助手',
  className = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const [failedFrames, setFailedFrames] = useState([])
  const [frame, setFrame] = useState('idle')
  const hoverTimerRef = useRef(null)
  const resetTimerRef = useRef(null)
  const canShowImage = Boolean(src) && failedSrc !== src
  const hoverAvailable =
    Boolean(hoverSrc) && !failedFrames.includes(hoverSrc)
  const completeAvailable =
    Boolean(completeSrc) && !failedFrames.includes(completeSrc)
  const cssSize = typeof size === 'number' ? `${size}px` : size
  const isFocusable = interactive && Boolean(alt)

  let activeFrame = 'idle'
  if (interactive && canShowImage) {
    if (frame === 'complete') {
      activeFrame = completeAvailable
        ? 'complete'
        : hoverAvailable
          ? 'hover'
          : 'idle'
    } else if (frame === 'hover' && hoverAvailable) {
      activeFrame = 'hover'
    }
  }

  useEffect(
    () => () => {
      window.clearTimeout(hoverTimerRef.current)
      window.clearTimeout(resetTimerRef.current)
    },
    [],
  )

  const clearInteractionTimers = () => {
    window.clearTimeout(hoverTimerRef.current)
    window.clearTimeout(resetTimerRef.current)
  }

  const beginHover = () => {
    if (!interactive || !canShowImage) return
    clearInteractionTimers()
    setFrame('hover')

    if (completeAvailable) {
      hoverTimerRef.current = window.setTimeout(
        () => setFrame('complete'),
        HOVER_COMPLETE_DELAY,
      )
    }
  }

  const endHover = () => {
    if (!interactive) return
    clearInteractionTimers()
    setFrame('idle')
  }

  const completeInteraction = () => {
    if (!interactive || !canShowImage) return
    clearInteractionTimers()
    setFrame(
      completeAvailable ? 'complete' : hoverAvailable ? 'hover' : 'idle',
    )
  }

  const handlePointerUp = (event) => {
    if (!interactive || event.pointerType !== 'touch') return
    window.clearTimeout(resetTimerRef.current)
    resetTimerRef.current = window.setTimeout(() => setFrame('idle'), 850)
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    completeInteraction()
  }

  const markFrameFailed = (source) => {
    setFailedFrames((previous) =>
      previous.includes(source) ? previous : [...previous, source],
    )
  }

  return (
    <>
      {animated || interactive ? <style>{mascotAnimationCss}</style> : null}
      <div
        className={`inline-block max-w-full shrink-0 leading-none ${
          interactive
            ? 'cursor-pointer touch-manipulation select-none'
            : ''
        } ${className}`}
        style={{ width: cssSize }}
        role={isFocusable ? 'button' : undefined}
        tabIndex={isFocusable ? 0 : undefined}
        aria-label={isFocusable ? '与设计师小助手互动' : undefined}
        title={interactive ? '把鼠标放在小助手身上试试' : undefined}
        onPointerEnter={beginHover}
        onPointerLeave={endHover}
        onPointerCancel={endHover}
        onPointerUp={handlePointerUp}
        onPointerDown={completeInteraction}
        onClick={completeInteraction}
        onFocus={beginHover}
        onBlur={endHover}
        onKeyDown={handleKeyDown}
      >
        {canShowImage ? (
          <div
            className={`ip-mascot-stage ${animated ? 'ip-mascot-float' : ''}`}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="ip-mascot-frame"
              data-frame="idle"
              data-active={activeFrame === 'idle'}
              onError={() => setFailedSrc(src)}
            />

            {interactive && hoverAvailable ? (
              <img
                src={hoverSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="ip-mascot-frame"
                data-frame="hover"
                data-active={activeFrame === 'hover'}
                onError={() => markFrameFailed(hoverSrc)}
              />
            ) : null}

            {interactive && completeAvailable ? (
              <img
                src={completeSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="ip-mascot-frame"
                data-frame="complete"
                data-active={activeFrame === 'complete'}
                onError={() => markFrameFailed(completeSrc)}
              />
            ) : null}
          </div>
        ) : (
          <InlineMascot alt={alt} animated={animated} />
        )}
      </div>
    </>
  )
}

function InlineMascot({ alt, animated }) {
  const decorative = !alt

  return (
    <>
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full overflow-visible"
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative || undefined}
        focusable="false"
      >
        {/* 悬浮的小型几何装饰 */}
        <rect x="43" y="107" width="22" height="22" rx="7" fill={ACCENT} />
        <circle cx="370" cy="141" r="8" fill={INK} />
        <path
          d="M354 68H384M369 53V83"
          stroke={ACCENT}
          strokeWidth="6"
          strokeLinecap="round"
        />

        <g
          className={animated ? 'ip-mascot-float' : undefined}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
        {/* 双脚 */}
        <rect x="158" y="386" width="44" height="84" rx="20" fill={INK} />
        <rect x="218" y="386" width="44" height="84" rx="20" fill={INK} />
        <rect x="140" y="438" width="70" height="34" rx="17" fill={INK} />
        <rect x="212" y="438" width="70" height="34" rx="17" fill={INK} />
        <rect x="152" y="459" width="46" height="5" rx="2.5" fill={WHITE} />
        <rect x="224" y="459" width="46" height="5" rx="2.5" fill={WHITE} />

        {/* 手臂与袖子 */}
        <path
          d="M135 297C109 310 91 340 78 371"
          stroke={ACCENT}
          strokeWidth="42"
          strokeLinecap="round"
        />
        <path
          d="M285 297C306 315 314 348 309 381"
          stroke={ACCENT}
          strokeWidth="42"
          strokeLinecap="round"
        />

        {/* 数位笔与握笔的手 */}
        <g transform="rotate(-24 72 382)">
          <path d="M36 382L14 388L36 394V382Z" fill={INK} />
          <rect x="34" y="375" width="94" height="14" rx="7" fill={INK} />
          <rect x="94" y="373" width="8" height="18" rx="3" fill={WHITE} />
          <rect x="114" y="375" width="18" height="14" rx="7" fill={ACCENT} />
        </g>
        <circle cx="72" cy="383" r="19" fill={WHITE} stroke={INK} strokeWidth="5" />
        <circle cx="309" cy="397" r="19" fill={WHITE} stroke={INK} strokeWidth="5" />

        {/* 连帽衫主体 */}
        <rect x="108" y="58" width="204" height="206" rx="102" fill={ACCENT} />
        <path
          d="M129 283C129 261 148 247 176 247H244C272 247 291 261 291 283L305 401H115L129 283Z"
          fill={ACCENT}
        />

        {/* 抽绳、袋鼠兜与胸前小标 */}
        <path
          d="M188 274V307M232 274V307"
          stroke={WHITE}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="188" cy="311" r="4" fill={WHITE} />
        <circle cx="232" cy="311" r="4" fill={WHITE} />
        <path
          d="M167 343H253V374C253 390 238 399 210 399C182 399 167 390 167 374V343Z"
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="246" y="280" width="25" height="18" rx="6" fill={WHITE} />
        <rect x="252" y="286" width="13" height="4" rx="2" fill={ACCENT} />

        {/* 耳朵、脸、头发 */}
        <circle cx="140" cy="177" r="15" fill={WHITE} stroke={INK} strokeWidth="5" />
        <circle cx="280" cy="177" r="15" fill={WHITE} stroke={INK} strokeWidth="5" />
        <rect x="140" y="112" width="140" height="124" rx="58" fill={WHITE} stroke={INK} strokeWidth="5" />
        <path
          d="M128 173C124 107 162 70 211 70C262 70 296 109 292 173C278 156 267 143 255 132C229 145 192 147 153 132C144 146 136 158 128 173Z"
          fill={INK}
        />

        {/* 圆框眼镜 */}
        <circle cx="178" cy="174" r="31" stroke={INK} strokeWidth="8" />
        <circle cx="242" cy="174" r="31" stroke={INK} strokeWidth="8" />
        <path
          d="M209 173C210 168 211 168 212 173M147 171L137 167M273 171L283 167"
          stroke={INK}
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* 每 4 秒眨一次眼；待机时整只角色轻微上下漂浮 */}
        <g
          className={animated ? 'ip-mascot-blink' : undefined}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <rect x="174" y="166" width="8" height="16" rx="4" fill={INK} />
          <rect x="238" y="166" width="8" height="16" rx="4" fill={INK} />
          <circle cx="176" cy="170" r="2" fill={WHITE} />
          <circle cx="240" cy="170" r="2" fill={WHITE} />
        </g>

        {/* 微笑与腮红 */}
        <path
          d="M198 211C204 217 216 217 222 211"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="160" cy="203" r="4.5" fill={ACCENT} />
        <circle cx="260" cy="203" r="4.5" fill={ACCENT} />
        </g>
      </svg>
    </>
  )
}

export default IpMascot
