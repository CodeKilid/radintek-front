import radinLogo from '../assets/radin-logo-128.webp'
import type { Locale, Panel, SiteCopy } from '../app/i18n/copy'
import { Icon } from './Icon'

const navigation = ['work', 'services', 'team', 'articles', 'contact'] as const
const utilityButton = 'min-h-9 items-center justify-center gap-1.5 rounded-full border border-ink/8 px-2.5 text-[11px] font-semibold text-ink hover:bg-brand/5 xl:min-h-10 xl:px-3 xl:text-xs 2xl:min-h-11'

type SiteHeaderProps = {
  labels: SiteCopy
  locale: Locale
  onToggleLocale: () => void
  onOpenPanel: (panel: Panel) => void
}

export function SiteHeader({ labels, locale, onToggleLocale, onOpenPanel }: SiteHeaderProps) {
  return (
    <header className="sticky top-2.5 z-20 mt-2.5 grid min-h-12 grid-cols-[auto_1fr] items-center gap-2 rounded-full border border-white/80 bg-white/50 px-2.5 shadow-navbar backdrop-blur-[40px] sm:px-3.5 lg:grid-cols-[1fr_auto_1fr] lg:min-h-14 lg:px-4 xl:min-h-16 xl:px-5 2xl:min-h-[4.5rem] 2xl:px-6">
      <a href="./" dir="rtl" lang="fa" className="inline-flex h-9 items-center gap-1.5 justify-self-start whitespace-nowrap rounded-full border border-ink/10 bg-white/70 px-2 text-xs leading-none font-extrabold text-[#151c30] hover:bg-white min-[375px]:h-[46px] min-[375px]:gap-2.5 min-[375px]:px-4 min-[375px]:text-[15px]">
        <img src={radinLogo} alt="" width="24" height="24" className="size-[18px] shrink-0 rounded-[5px] min-[375px]:size-6" />
        <span>رادین تک</span>
      </a>

      <nav className="hidden items-center gap-4 lg:flex lg:gap-6 xl:gap-8 2xl:gap-10" aria-label={labels.menu}>
        {navigation.map((panel) => (
          <button key={panel} type="button" onClick={() => onOpenPanel(panel)} className="inline-flex min-h-9 items-center gap-1 text-xs text-muted hover:text-brand xl:text-sm">
            {labels.nav[panel]}
            {panel === 'services' && <Icon name="chevron" className="size-2.5" />}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-1 justify-self-end xl:gap-1.5">
        <details className="relative lg:hidden">
          <summary className={`${utilityButton} inline-flex`} aria-label={labels.menu}><Icon name="menu" className="size-4" /></summary>
          <nav aria-label={labels.menu} className="absolute end-0 top-full mt-2 grid w-36 gap-1 rounded-2xl bg-white p-2 shadow-card">
            {[...navigation, 'login' as const].map((panel) => (
              <button key={panel} type="button" className="rounded-lg px-3 py-1.5 text-start text-xs hover:bg-canvas" onClick={(event) => {
                event.currentTarget.closest('details')?.removeAttribute('open')
                onOpenPanel(panel)
              }}>{labels.nav[panel]}</button>
            ))}
          </nav>
        </details>

        <button type="button" onClick={onToggleLocale} aria-label={labels.language} className={`${utilityButton} inline-flex`}>
          <Icon name="globe" className="size-3" />
          <span lang={locale === 'fa' ? 'en' : 'fa'}>{locale === 'fa' ? 'EN' : 'فا'}</span>
        </button>
        <button type="button" onClick={() => onOpenPanel('login')} className={`${utilityButton} hidden lg:inline-flex`}>
          <Icon name="user" className="size-3" />
          {labels.nav.login}
        </button>
        <button type="button" onClick={() => onOpenPanel('contact')} className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#15131d] py-1 ps-1 pe-2.5 text-[11px] font-bold text-white hover:bg-[#2b2345] xl:min-h-10 xl:ps-1.5 xl:pe-3 xl:text-xs 2xl:min-h-11">
          <span className="grid size-5 place-items-center rounded-full bg-brand ring-1 ring-white/15 xl:size-6 2xl:size-7">
            <Icon name="up" className="size-3 rtl:-scale-x-100" />
          </span>
          {labels.start}
        </button>
      </div>
    </header>
  )
}
