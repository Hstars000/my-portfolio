import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from '../lib/motion.js'

/**
 * 滚动进入视口后逐个渐显。
 * delay 可配合列表索引形成克制的错峰效果；系统开启“减少动态效果”时直接显示。
 */
export function ScrollReveal({
  children,
  delay = 0,
  amount = 0.15,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: 0.42,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
