import { useRef, useState } from 'react'
import { ChatWidget } from './components/ChatWidget'
import { Hero } from './components/Hero'
import { Icon } from './components/Icon'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SelectedWorks } from './components/SelectedWorks'
import { Services } from './components/Services'
import { SectionIndex } from './components/SectionIndex'
import { ProjectConfigurator } from './components/ProjectConfigurator'
import { copy, type Locale, type Panel } from './copy'

function App() {
  const [locale, setLocale] = useState<Locale>('fa')
  const [panel, setPanel] = useState<Panel>('contact')
  const dialog = useRef<HTMLDialogElement>(null)
  const labels = copy[locale]

  function openPanel(nextPanel: Panel) {
    if (nextPanel === 'work' || nextPanel === 'services' || nextPanel === 'contact') {
      const sectionId = nextPanel === 'work' ? 'selected-works' : nextPanel === 'services' ? 'services' : 'project-configurator'
      const section = document.getElementById(sectionId)
      const header = document.querySelector('header')
      const offset = header ? header.getBoundingClientRect().height + (parseFloat(getComputedStyle(header).top) || 0) + 16 : 16
      if (section) window.scrollTo({ top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      return
    }
    setPanel(nextPanel)
    dialog.current?.showModal()
  }

  function toggleLocale() {
    const nextLocale = locale === 'fa' ? 'en' : 'fa'
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'fa' ? 'rtl' : 'ltr'
    setLocale(nextLocale)
  }

  return (
    <>
    <div className="@container mx-auto w-[calc(100%-2*var(--page-gutter))] max-w-(--page-max-width) [--page-gutter:clamp(0.75rem,2.1vw,2rem)] [--page-max-width:var(--container-desktop)] lg:[--page-gutter:max(3.5rem,2.1vw)] lg:[--page-max-width:var(--container-5xl)] xl:[--page-max-width:var(--container-7xl)] 2xl:[--page-max-width:var(--container-desktop)]">
      <SiteHeader labels={labels} locale={locale} onToggleLocale={toggleLocale} onOpenPanel={openPanel} />
      <main>
        <Hero labels={labels} onOpenPanel={openPanel} />
        <SelectedWorks locale={locale} onContact={() => openPanel('contact')} />
        <Services locale={locale} onStartProject={() => openPanel('contact')} />
        <ProjectConfigurator locale={locale} onRequireLogin={() => openPanel('login')} />
      </main>
      <ChatWidget labels={labels} onOpenPanel={openPanel} />

      <dialog ref={dialog} aria-labelledby="panel-title" className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-white p-6 text-ink shadow-card backdrop:bg-ink/35">
        <div className="flex items-start justify-between gap-3">
          <h2 id="panel-title" className="text-xl font-extrabold">{panel === 'contact' ? labels.booking : labels.nav[panel]}</h2>
          <form method="dialog">
            <button type="submit" aria-label={labels.close} className="grid size-8 place-items-center rounded-full bg-canvas hover:bg-brand/10">
              <Icon name="close" className="size-4" />
            </button>
          </form>
        </div>
        <p className="mt-3 leading-relaxed text-muted">{labels.panels[panel]}</p>
      </dialog>
    </div>
    <SiteFooter labels={labels} locale={locale} />
    <SectionIndex locale={locale} />
    </>
  )
}

export default App
