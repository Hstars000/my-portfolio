import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion'
import {
  Box,
  ExternalLink,
  House,
  Mail,
  Menu,
  Palette,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useOutlet } from 'react-router-dom'
import { siteConfig } from '../data/site.js'
import { EASE_OUT, pageMotion } from '../lib/motion.js'
import Container from './Container.jsx'
import IpMascot from './IpMascot.jsx'

const navigation = [
  { to: '/', label: '首页', icon: House, match: 'home' },
  { to: '/graphic', label: '平面设计', icon: Palette, match: 'graphic' },
  { to: '/3d', label: '三维设计', icon: Box, match: '3d' },
  { to: '/#contact', label: '联系', icon: Mail, match: 'contact' },
]

function isNavigationItemActive(item, location) {
  if (item.match === 'contact') {
    return location.pathname === '/' && location.hash === '#contact'
  }
  if (item.match === 'home') {
    return location.pathname === '/' && location.hash !== '#contact'
  }
  return location.pathname === item.to
}

function desktopLinkClass(isActive) {
  return [
    'relative inline-flex min-h-11 items-center gap-2 text-sm transition-colors duration-200 after:absolute after:bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-200',
    isActive
      ? 'font-semibold text-ink after:scale-x-100'
      : 'text-ink-muted after:scale-x-0 hover:text-ink',
  ].join(' ')
}

export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const menuButtonRef = useRef(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const routeKey = `${location.pathname}${location.hash}`
  const [menuState, setMenuState] = useState({ open: false, routeKey })
  const isMenuOpen = menuState.open && menuState.routeKey === routeKey

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 8)
  })

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuState({ open: false, routeKey })
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen, routeKey])

  useEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1))
      const behavior = shouldReduceMotion ? 'auto' : 'smooth'
      const timer = window.setTimeout(
        () => {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior, block: 'start' })
        },
        shouldReduceMotion ? 0 : 260,
      )
      return () => window.clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [location.hash, location.pathname, shouldReduceMotion])

  const closeMenu = () => {
    setMenuState({ open: false, routeKey })
  }

  const toggleMenu = () => {
    setMenuState({ open: !isMenuOpen, routeKey })
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas pt-[65px] text-ink lg:pt-[73px]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        跳到主要内容
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled || isMenuOpen
            ? 'border-line bg-canvas/85 shadow-card backdrop-blur-xl'
            : 'border-transparent bg-canvas'
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link
            to="/"
            aria-label={`返回${siteConfig.brand}首页`}
            className="inline-flex min-h-11 shrink-0 items-center gap-2.5 font-semibold tracking-[-0.02em] text-ink"
            onClick={closeMenu}
          >
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
            {siteConfig.brand}
          </Link>

          <nav
            aria-label="主导航"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = isNavigationItemActive(item, location)

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={desktopLinkClass(isActive)}
                >
                  <Icon aria-hidden="true" size={18} />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-ink md:hidden"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" size={21} />
            ) : (
              <Menu aria-hidden="true" size={21} />
            )}
          </button>
        </Container>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              id="mobile-navigation"
              aria-label="移动端主导航"
              className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-card md:hidden"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: EASE_OUT,
              }}
            >
              <Container className="py-3">
                <ul className="divide-y divide-line">
                  {navigation.map((item) => {
                    const Icon = item.icon
                    const isActive = isNavigationItemActive(item, location)

                    return (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex min-h-12 items-center justify-between gap-4 px-1 text-base font-medium transition-colors duration-200 ${
                            isActive
                              ? 'text-ink'
                              : 'text-ink-muted hover:text-ink'
                          }`}
                          onClick={closeMenu}
                        >
                          <span className="inline-flex items-center gap-3">
                            <Icon
                              aria-hidden="true"
                              size={19}
                              className={isActive ? 'text-accent' : undefined}
                            />
                            {item.label}
                          </span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="size-2 rounded-full bg-accent"
                            />
                          ) : null}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </Container>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          id="main-content"
          tabIndex={-1}
          className="flex-1 overflow-x-clip outline-none"
          initial={shouldReduceMotion ? false : pageMotion.initial}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : pageMotion.animate}
          exit={shouldReduceMotion ? undefined : pageMotion.exit}
        >
          {outlet}
        </motion.main>
      </AnimatePresence>

      <footer
        id="contact"
        className="scroll-mt-24 border-t border-line bg-surface"
      >
        <Container className="py-8 sm:py-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-canvas p-1.5">
                <IpMascot size={54} animated={false} alt="" />
              </div>
              <div>
                <p className="font-semibold tracking-[-0.02em] text-ink">
                  {siteConfig.brand}
                </p>
                <p className="mt-0.5 text-sm text-ink-subtle">
                  {siteConfig.name} · 平面设计 · 三维设计
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`发送邮件至 ${siteConfig.email}`}
                className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-accent-strong"
              >
                <Mail aria-hidden="true" size={17} />
                {siteConfig.email}
              </a>

              <div
                aria-label="社交链接占位"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-subtle"
              >
                {siteConfig.socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`打开 ${social.label} 主页`}
                      className="inline-flex min-h-11 items-center gap-1.5 transition-colors duration-200 hover:text-accent-strong"
                    >
                      {social.label}
                      <ExternalLink aria-hidden="true" size={14} />
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      title="链接待补充"
                      className="inline-flex items-center gap-1"
                    >
                      {social.label}
                      <span className="text-xs">待补充</span>
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.brand}. 保留所有权利。
            </p>
            <p>平面设计 / 三维设计 · {siteConfig.brand}</p>
          </div>
        </Container>
      </footer>
    </div>
  )
}
