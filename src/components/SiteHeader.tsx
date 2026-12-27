import radinLogo from '../assets/radin-logo-128.webp'
import type { Locale, Panel, SiteCopy } from '../app/i18n/copy'
import { Icon } from './Icon'

const navigation = ['work', 'services', 'articles', 'contact'] as const
const utilityButton = 'min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/80 px-2 text-xs font-semibold text-ink min-[375px]:gap-2 min-[375px]:px-2.5 lg:min-h-12 lg:px-3.5 lg:text-sm'

type SiteHeaderProps = {
  labels: SiteCopy
  locale: Locale
  onToggleLocale: () => void
  onOpenPanel: (panel: Panel) => void
}

export function SiteHeader({ labels, locale, onToggleLocale, onOpenPanel }: SiteHeaderProps) {
  return (
    <header className="sticky top-1.5 z-20 mt-1.5 flex min-h-14 items-center justify-between gap-1.5 px-2 before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:border before:border-white/85 before:bg-white/45 before:shadow-navbar before:backdrop-blur-xl min-[375px]:gap-2 min-[375px]:px-2.5 sm:px-4 lg:min-h-[4.5rem] lg:px-6">
      <a href="./" className="relative inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-1 text-xs leading-none font-extrabold text-ink hover:text-brand min-[375px]:gap-2 lg:gap-2.5 lg:text-lg">
        <img src={radinLogo} alt="" width="28" height="28" className="size-5 shrink-0 rounded-md min-[375px]:size-6 lg:size-7" />
        <span>{locale === 'en' ? 'radintek' : labels.brand}</span>
      </a>

      <nav className="relative hidden min-h-14 shrink-0 items-center gap-5 rounded-full border border-white/75 bg-white/35 px-5 shadow-[inset_0_1px_0_#ffffff66] backdrop-blur-xl lg:flex xl:gap-9 xl:px-6" aria-label={labels.menu}>
        {navigation.map((panel) => (
          <button key={panel} type="button" onClick={() => onOpenPanel(panel)} className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap text-sm font-medium text-ink/80 hover:text-brand">
            {labels.nav[panel]}
            {panel === 'services' && <Icon name="chevron" className="size-2.5" />}
          </button>
        ))}
      </nav>

      <div className="relative flex shrink-0 items-center gap-1 min-[375px]:gap-1.5 lg:gap-2.5">
        <details className="relative lg:hidden">
          <summary className={`${utilityButton} inline-flex bg-white/40 hover:bg-white/70`} aria-label={labels.menu}><Icon name="menu" className="size-4" /></summary>
          <nav aria-label={labels.menu} className="absolute end-0 top-full mt-2 grid w-36 gap-1 rounded-2xl border border-white/80 bg-white/85 p-2 shadow-card backdrop-blur-xl">
            {[...navigation, 'login' as const].map((panel) => (
              <button key={panel} type="button" className="rounded-lg px-3 py-1.5 text-start text-xs hover:bg-canvas" onClick={(event) => {
                event.currentTarget.closest('details')?.removeAttribute('open')
                onOpenPanel(panel)
              }}>{labels.nav[panel]}</button>
            ))}
          </nav>
        </details>

        <button type="button" onClick={onToggleLocale} aria-label={labels.language} className={`${utilityButton} inline-flex bg-white/15 hover:bg-white/60`}>
          <Icon name="globe" className="size-3 lg:size-3.5" />
          <span lang={locale === 'fa' ? 'en' : 'fa'}>{locale === 'fa' ? 'EN' : 'فا'}</span>
        </button>
        <button type="button" onClick={() => onOpenPanel('login')} className={`${utilityButton} hidden bg-white/95 hover:bg-white lg:inline-flex`}>
          <Icon name="user" className="size-4" />
          {labels.nav.login}
        </button>
        <button type="button" onClick={() => onOpenPanel('contact')} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#15131d] py-1 ps-1 pe-2.5 text-[11px] font-bold text-white hover:bg-[#2b2345] lg:min-h-12 lg:gap-2.5 lg:ps-2 lg:pe-5 lg:text-sm">
          <span className="grid size-6 place-items-center rounded-full bg-brand ring-1 ring-white/15 lg:size-8">
            <Icon name="up" className="size-3 rtl:-scale-x-100" />
          </span>
          {labels.start}
        </button>
      </div>
    </header>
  )
}
