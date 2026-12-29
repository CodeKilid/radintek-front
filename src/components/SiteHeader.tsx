import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import radinLogo from '../assets/radin-logo-128.webp'
import type { Locale, Panel, SiteCopy } from '../app/i18n/copy'
import { ServicesDropdown } from '../features/services/components/ServicesDropdown'
import type { CapabilityId } from '../features/services/data/capabilities'
import { Icon } from './Icon'

const navigation = ['work', 'services', 'contact', 'login'] as const
const utilityButton = 'min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/80 px-2 text-xs font-semibold text-ink min-[375px]:gap-2 min-[375px]:px-2.5 lg:min-h-12 lg:px-3.5 lg:text-sm'
const navButton = 'relative inline-flex min-h-10 items-center justify-between gap-1 whitespace-nowrap rounded-lg text-sm font-medium text-ink/80 hover:text-brand max-lg:px-3 max-lg:hover:bg-canvas'

type SiteHeaderProps = {
  labels: SiteCopy
  locale: Locale
  onToggleLocale: () => void
  onOpenPanel: (panel: Panel) => void
  onSelectService: (capability: CapabilityId) => void
}

export function SiteHeader({ labels, locale, onToggleLocale, onOpenPanel, onSelectService }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const mobileTrigger = useRef<HTMLButtonElement>(null)
  const servicesTrigger = useRef<HTMLButtonElement>(null)

  function closeNavigation() {
    setMobileOpen(false)
    setServicesOpen(false)
  }

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return

    function dismissOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeNavigation()
    }

    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', closeNavigation)
    document.addEventListener('pointerdown', dismissOutside)
    return () => {
      desktop.removeEventListener('change', closeNavigation)
      document.removeEventListener('pointerdown', dismissOutside)
    }
  }, [mobileOpen, servicesOpen])

  function handleEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || (!mobileOpen && !servicesOpen)) return
    event.preventDefault()
    if (servicesOpen) {
      setServicesOpen(false)
      servicesTrigger.current?.focus()
    } else {
      setMobileOpen(false)
      mobileTrigger.current?.focus()
    }
  }

  function openPanel(panel: Panel) {
    if (mobileOpen) mobileTrigger.current?.focus({ preventScroll: true })
    else if (servicesOpen) servicesTrigger.current?.focus({ preventScroll: true })
    closeNavigation()
    onOpenPanel(panel)
  }

  return (
    <header ref={header} onKeyDown={handleEscape} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation()
    }} className={`sticky top-1.5 ${mobileOpen || servicesOpen ? 'z-40' : 'z-20'} mt-1.5 flex min-h-14 items-center justify-between gap-1.5 px-2 before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:border before:border-white/85 before:bg-white/45 before:shadow-navbar before:backdrop-blur-xl min-[375px]:gap-2 min-[375px]:px-2.5 sm:px-4 lg:min-h-[4.5rem] lg:px-6`}>
      <a href="/" className="relative inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-1 text-xs leading-none font-extrabold text-ink hover:text-brand min-[375px]:gap-2 lg:gap-2.5 lg:text-lg">
        <img src={radinLogo} alt="" width="28" height="28" className="size-5 shrink-0 rounded-md min-[375px]:size-6 lg:size-7" />
        <span>{locale === 'en' ? 'radintek' : labels.brand}</span>
      </a>

      <button ref={mobileTrigger} type="button" className={`${utilityButton} relative ms-auto inline-flex bg-white/40 hover:bg-white/70 lg:hidden`} aria-label={labels.menu} aria-expanded={mobileOpen} aria-controls="header-navigation" onClick={() => {
        setMobileOpen(!mobileOpen)
        setServicesOpen(false)
      }}>
        <Icon name={mobileOpen ? 'close' : 'menu'} className="size-4" />
      </button>

      <div className={`${mobileOpen ? 'max-lg:block' : 'max-lg:hidden'} max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:z-10 max-lg:mt-2 max-lg:max-h-[calc(100dvh-9rem-env(safe-area-inset-bottom))] max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:rounded-2xl max-lg:border max-lg:border-white/90 max-lg:bg-[#fcfaff] max-lg:p-2 max-lg:shadow-card`}>
        <nav id="header-navigation" aria-label={labels.menu} className="grid gap-1 lg:flex lg:min-h-14 lg:items-center lg:gap-5 lg:rounded-full lg:border lg:border-white/75 lg:bg-white/35 lg:px-5 lg:shadow-[inset_0_1px_0_#ffffff66] xl:gap-9 xl:px-6">
          {navigation.map((panel) => panel === 'services' ? (
            <div key={panel}>
              <button ref={servicesTrigger} type="button" aria-expanded={servicesOpen} aria-controls="services-dropdown" onClick={() => setServicesOpen(!servicesOpen)} className={`${navButton} w-full aria-expanded:text-brand`}>
                {labels.nav[panel]}
                <Icon name="chevron" className={`size-3 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <ServicesDropdown locale={locale} open={servicesOpen} onOpenPanel={openPanel} onSelectService={(capability) => {
                closeNavigation()
                onSelectService(capability)
              }} />
            </div>
          ) : (
            <Fragment key={panel}>
              <button type="button" onClick={() => openPanel(panel)} className={`${navButton} ${panel === 'login' ? 'lg:hidden' : ''}`}>
                {panel === 'contact' && locale === 'fa' ? 'ارتباط' : labels.nav[panel]}
              </button>
              {panel === 'contact' && (
                <a href="tel:+989111000213" dir="ltr" aria-label={locale === 'fa' ? 'تماس با رادین تک: ۰۹۱۱ ۱۰۰ ۰۲۱۳' : 'Call Radin Tek: 0911 100 0213'} className="relative hidden min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1 text-xs leading-none font-semibold text-muted tabular-nums hover:text-brand lg:inline-flex">
                  <Icon name="phone" className="size-3" />
                  <span>{locale === 'fa' ? '۰۹۱۱ ۱۰۰ ۰۲۱۳' : '0911 100 0213'}</span>
                </a>
              )}
            </Fragment>
          ))}
        </nav>
      </div>

      <div className="relative flex shrink-0 items-center gap-1 min-[375px]:gap-1.5 lg:gap-2.5">
        <button type="button" onClick={onToggleLocale} aria-label={labels.language} className={`${utilityButton} inline-flex bg-white/15 hover:bg-white/60`}>
          <Icon name="globe" className="size-3 lg:size-3.5" />
          <span lang={locale === 'fa' ? 'en' : 'fa'}>{locale === 'fa' ? 'EN' : 'فا'}</span>
        </button>
        <button type="button" onClick={() => openPanel('login')} className={`${utilityButton} hidden bg-white/95 hover:bg-white lg:inline-flex`}>
          <Icon name="user" className="size-4" />
          {labels.nav.login}
        </button>
        <button type="button" onClick={() => openPanel('contact')} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#15131d] py-1 ps-1 pe-2.5 text-[11px] font-bold text-white hover:bg-[#2b2345] lg:min-h-12 lg:gap-2.5 lg:ps-2 lg:pe-5 lg:text-sm">
          <span className="grid size-6 place-items-center rounded-full bg-brand ring-1 ring-white/15 lg:size-8">
            <Icon name="up" className="size-3 rtl:-scale-x-100" />
          </span>
          {labels.start}
        </button>
      </div>
    </header>
  )
}
