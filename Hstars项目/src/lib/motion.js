// 全站统一使用克制、简短的缓出曲线。
export const EASE_OUT = [0.22, 1, 0.36, 1]

export const pageMotion = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
}
