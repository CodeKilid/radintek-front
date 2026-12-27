import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Locale } from '../app/i18n/copy'

const sections = [
  { id: 'intro', fa: 'معرفی', en: 'Introduction' },
  { id: 'studio-stack', fa: 'فناوری‌ها', en: 'Technology stack' },
  { id: 'project-ticker', fa: 'نمایش پروژه‌ها', en: 'Project highlights' },
  { id: 'process', fa: 'فرایند همکاری', en: 'Our process' },
  { id: 'selected-works', fa: 'نمونه‌کارها', en: 'Selected work' },
  { id: 'services', fa: 'خدمات', en: 'Services' },
  { id: 'team', fa: 'تیم ما', en: 'Our team' },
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
      if (progressRef.current) progressRef.current.style.scale = `1 ${progress}`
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
    <nav className="hidden lg:fixed lg:top-1/2 lg:left-[clamp(8px,1.2vw,24px)] lg:z-25 lg:flex lg:w-9 lg:-translate-y-1/2 lg:flex-col lg:items-center" dir="ltr" aria-label={locale === 'fa' ? 'راهبری بخش‌های صفحه' : 'Page sections'}>
      <ol className="lg:w-full">
        {sections.map((section, index) => {
          const number = String(index + 1).padStart(2, '0')
          return <li key={section.id}>
            <a className="group/index lg:relative lg:grid lg:min-h-7.5 lg:place-items-center lg:rounded-md lg:font-[monospace] lg:text-[12px] lg:leading-none lg:text-[#777183] lg:tabular-nums lg:no-underline lg:transition-colors lg:duration-200 lg:hover:text-brand lg:aria-[current=location]:font-bold lg:aria-[current=location]:text-brand motion-reduce:transition-none" href={`#${section.id}`} aria-current={activeIndex === index ? 'location' : undefined} aria-label={`${number} · ${section[locale]}`} onClick={event => navigate(event, section.id)}>
              <span aria-hidden="true">{number}</span>
              <span className="lg:pointer-events-none lg:invisible lg:absolute lg:top-1/2 lg:left-[calc(100%+6px)] lg:-translate-y-1/2 lg:rounded-[10px] lg:border lg:border-[#e6ddf9] lg:bg-[#fdfbff] lg:px-3 lg:py-2 lg:font-sans lg:text-[12px] lg:leading-[1.5] lg:font-semibold lg:whitespace-nowrap lg:text-ink lg:opacity-0 lg:transition-[opacity,visibility] lg:duration-150 lg:group-hover/index:visible lg:group-hover/index:opacity-100 lg:group-focus-visible/index:visible lg:group-focus-visible/index:opacity-100 motion-reduce:transition-none" dir={locale === 'fa' ? 'rtl' : 'ltr'} aria-hidden="true">{section[locale]}</span>
            </a>
          </li>
        })}
      </ol>
      <div className="lg:mt-4 lg:h-37.5 lg:w-px lg:bg-[#dcd7e4]" aria-hidden="true"><span className="lg:block lg:size-full lg:origin-top lg:scale-y-0 lg:bg-brand" ref={progressRef} /></div>
    </nav>
  )
}
