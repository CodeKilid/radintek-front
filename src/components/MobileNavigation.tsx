import { useEffect, useState, type MouseEvent } from 'react'
import type { Locale, Panel, SiteCopy } from '../app/i18n/copy'
import { Icon } from './Icon'

const navigation = [
  { id: 'home', icon: 'home', section: 'intro' },
  { id: 'services', icon: 'appGrid', section: 'services' },
  { id: 'work', icon: 'briefcase', section: 'selected-works' },
  { id: 'articles', icon: 'article', section: null },
  { id: 'contact', icon: 'message', section: 'project-configurator' },
] as const

type NavigationItem = (typeof navigation)[number]

export function MobileNavigation({ labels, locale, isHome, onOpenPanel }: {
  labels: SiteCopy
  locale: Locale
  isHome: boolean
  onOpenPanel: (panel: Panel) => void
}) {
  const [activeSection, setActiveSection] = useState('intro')

  useEffect(() => {
    if (!isHome) return

    let frame = 0
    const targets = navigation.flatMap(item => {
      const target = item.section ? document.getElementById(item.section) : null
      return target ? [target] : []
    })

    function update() {
      frame = 0
      const header = document.querySelector('header')
      const activationLine = header ? header.getBoundingClientRect().bottom + 24 : 24
      const visibleSections = targets.filter(target => target.getBoundingClientRect().top <= activationLine)
      visibleSections.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)
      setActiveSection(visibleSections[0]?.id ?? 'intro')
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    const main = document.querySelector('main')
    if (main) observer.observe(main)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [isHome])

  function navigate(event: MouseEvent<HTMLAnchorElement>, item: NavigationItem) {
    if (!isHome || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (item.id === 'home') {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    } else {
      onOpenPanel(item.id)
    }
  }

  return (
    <nav aria-label={labels.mobileMenu} dir={locale === 'fa' ? 'rtl' : 'ltr'} className="flex h-14 min-w-0 flex-1 items-center rounded-full border border-[#e9e5ee] bg-white/95 p-1 shadow-[0_4px_24px_-8px_#30204340] backdrop-blur-xl lg:hidden">
      {navigation.map(item => {
        const label = labels.nav[item.id]
        const className = 'inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full text-[#8b8791] transition-colors hover:bg-[#f5f3f8] hover:text-ink aria-[current=location]:bg-[#f3f1f6] aria-[current=location]:text-ink motion-reduce:transition-none'
        const content = <><Icon name={item.icon} className="size-[21px]" /><span className="sr-only">{label}</span></>

        return item.section ? (
          <a key={item.id} href={`${isHome ? '' : '/'}#${item.section}`} aria-current={isHome && activeSection === item.section ? 'location' : undefined} title={label} className={className} onClick={event => navigate(event, item)}>{content}</a>
        ) : (
          <button key={item.id} type="button" aria-haspopup="dialog" title={label} className={className} onClick={() => onOpenPanel(item.id)}>{content}</button>
        )
      })}
    </nav>
  )
}
