import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Locale } from '../copy'
import './SectionIndex.css'

const sections = [
  { id: 'intro', fa: 'معرفی', en: 'Introduction' },
  { id: 'studio-stack', fa: 'فناوری‌ها', en: 'Technology stack' },
  { id: 'project-ticker', fa: 'نمایش پروژه‌ها', en: 'Project highlights' },
  { id: 'process', fa: 'فرایند همکاری', en: 'Our process' },
  { id: 'selected-works', fa: 'نمونه‌کارها', en: 'Selected work' },
  { id: 'services', fa: 'خدمات', en: 'Services' },
  { id: 'project-configurator', fa: 'شروع پروژه', en: 'Start a project' },
] as const

function headerOffset() {
  const header = document.querySelector('header')
  if (!header) return 16
  const style = getComputedStyle(header)
  if (style.position !== 'sticky' && style.position !== 'fixed') return 16
  return header.getBoundingClientRect().height + (parseFloat(style.top) || 0) + 16
}

export function SectionIndex({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const targets = sections.map(section => document.getElementById(section.id))

    function update() {
      frame = 0
      const activationLine = headerOffset() + 2
      const scrollLimit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      let next = 0
      targets.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= activationLine) next = index
      })
      if (scrollLimit > 0 && window.scrollY >= scrollLimit - 2) next = sections.length - 1
      setActiveIndex(next)
      const progress = scrollLimit > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollLimit)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleY(${progress})`
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    targets.forEach(target => { if (target) observer.observe(target) })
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
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    // Keep normal link behavior for modified clicks and opening a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    window.scrollTo({
      top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset()),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <nav className="section-index" dir="ltr" aria-label={locale === 'fa' ? 'راهبری بخش‌های صفحه' : 'Page sections'}>
      <ol>
        {sections.map((section, index) => {
          const number = String(index + 1).padStart(2, '0')
          return <li key={section.id}>
            <a href={`#${section.id}`} aria-current={activeIndex === index ? 'location' : undefined} aria-label={`${number} · ${section[locale]}`} onClick={event => navigate(event, section.id)}>
              <span aria-hidden="true">{number}</span>
              <span className="section-index-label" dir={locale === 'fa' ? 'rtl' : 'ltr'} aria-hidden="true">{section[locale]}</span>
            </a>
          </li>
        })}
      </ol>
      <div className="section-index-track" aria-hidden="true"><span ref={progressRef} /></div>
    </nav>
  )
}
