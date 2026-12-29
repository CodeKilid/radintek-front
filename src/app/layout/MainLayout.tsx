import { useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { ChatWidget } from '../../components/ChatWidget'
import { Icon } from '../../components/Icon'
import { MobileNavigation } from '../../components/MobileNavigation'
import { SiteFooter } from '../../components/SiteFooter'
import { SiteHeader } from '../../components/SiteHeader'
import { SectionIndex } from '../../components/SectionIndex'
import { capabilities, type CapabilityId, type CapabilitySelection } from '../../features/services/data/capabilities'
import { copy, type Locale, type Panel, type SiteCopy } from '../i18n/copy'

type MainLayoutProps = {
  isHome: boolean
  page: ComponentType<{
    labels: SiteCopy
    locale: Locale
    onOpenPanel: (panel: Panel) => void
    capabilitySelection: CapabilitySelection | null
  }>
}

const sectionIds: Partial<Record<Panel, string>> = {
  work: 'selected-works',
  services: 'services',
  team: 'team',
  contact: 'project-configurator',
}

export function MainLayout({ page: Page, isHome }: MainLayoutProps) {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      return sessionStorage.getItem('radintek-locale') === 'en' ? 'en' : 'fa'
    } catch {
      return 'fa'
    }
  })
  const [panel, setPanel] = useState<Panel>('contact')
  const [capabilitySelection, setCapabilitySelection] = useState<CapabilitySelection | null>(() => {
    if (!isHome) return null
    const requested = new URLSearchParams(window.location.search).get('capability')
    const capability = capabilities.find(({ id }) => id === requested)
    return capability ? { id: capability.id } : null
  })
  const dialog = useRef<HTMLDialogElement>(null)
  const labels = copy[locale]

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'
  }, [locale])

  useLayoutEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView()
  }, [])

  function openPanel(nextPanel: Panel) {
    const sectionId = sectionIds[nextPanel]
    if (sectionId) {
      if (!isHome) {
        window.location.assign(`/#${sectionId}`)
        return
      }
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
    setLocale(nextLocale)
    try {
      sessionStorage.setItem('radintek-locale', nextLocale)
    } catch {
      // The current page can still switch languages if storage is unavailable.
    }
  }

  function selectService(id: CapabilityId) {
    if (isHome) setCapabilitySelection({ id })
    else window.location.assign(`/?capability=${id}`)
  }

  return (
    <>
      <div id="top" className="@container mx-auto w-[calc(100%-2*var(--page-gutter))] max-w-(--page-max-width) [--page-gutter:clamp(0.75rem,2.1vw,2rem)] [--page-max-width:1440px] lg:[--page-gutter:max(3.5rem,2.1vw)] lg:[--page-max-width:var(--container-5xl)] xl:[--page-max-width:var(--container-7xl)] 2xl:[--page-max-width:1440px]">
        <SiteHeader labels={labels} locale={locale} onToggleLocale={toggleLocale} onOpenPanel={openPanel} onSelectService={selectService} />
        <main>
          <Page labels={labels} locale={locale} onOpenPanel={openPanel} capabilitySelection={capabilitySelection} />
        </main>
        <div dir="ltr" className="fixed inset-x-3 bottom-[calc(.75rem+env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-md items-end gap-2.5 lg:inset-x-auto lg:bottom-3.5 lg:left-[max(var(--page-gutter),calc((100%-var(--page-max-width))/2))] lg:m-0 lg:max-w-none">
          <ChatWidget labels={labels} onOpenPanel={openPanel} />
          <MobileNavigation labels={labels} locale={locale} isHome={isHome} onOpenPanel={openPanel} />
        </div>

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
      {isHome && <SectionIndex locale={locale} />}
    </>
  )
}
