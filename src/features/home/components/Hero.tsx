import type { Locale, Panel, SiteCopy } from '../../../app/i18n/copy'
import { HeroArtwork } from './HeroArtwork'
import { Icon } from '../../../components/Icon'
import { StudioStack } from './StudioStack'
import { ProcessTimeline } from './ProcessTimeline'

const headlineAccent = 'bg-linear-to-bl from-[#9275fb] to-[#5336db] bg-clip-text text-transparent'

export function Hero({ labels, locale, onOpenPanel }: { labels: SiteCopy; locale: Locale; onOpenPanel: (panel: Panel) => void }) {
  return (
    <>
      <section id="intro" aria-labelledby="hero-title" className="scroll-mt-25 flex flex-col items-center pb-8 pt-8 text-center sm:pt-9 xl:pt-10 2xl:pt-12 xl:[@media(max-height:900px)]:pb-2 xl:[@media(780px<height<=900px)]:pt-5 xl:[@media(max-height:780px)]:pt-2">
        <div dir="ltr" lang="en" className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1 font-mono text-[8px] font-semibold tracking-[0.07em] text-muted lg:text-[9px] 2xl:px-3 2xl:text-[10px]">
          AI-NATIVE PRODUCT STUDIO
          <span className="font-bold text-brand">· V26</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b98177]" />
        </div>

        <h1 id="hero-title" className="mt-4 text-balance text-[clamp(1.75rem,8.5cqw,3rem)] leading-[1.12] font-extrabold sm:text-[clamp(2.5rem,6.6cqw,3.25rem)] lg:text-[5.3cqw] xl:[@media(max-height:780px)]:mt-3">
          <span className="block">
            <span className={headlineAccent}>{labels.brand}</span>{labels.firstLine}
          </span>{' '}
          <span className="mt-1 block">
            {labels.secondStart}{' '}
            <span className={headlineAccent}>{labels.highlight}</span><span className="text-brand">.</span>
          </span>
        </h1>

        <p className="mt-4 max-w-md px-2 text-sm leading-relaxed text-muted xl:max-w-xl xl:text-base xl:[@media(max-height:780px)]:mt-3">
          {labels.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 xl:gap-3 xl:[@media(max-height:780px)]:mt-3">
          <button type="button" onClick={() => onOpenPanel('contact')} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[9px] bg-linear-to-b from-[#8269f3] to-[#563adf] px-4 text-xs font-bold text-white shadow-[0_8px_15px_-6px_#6543efaa] hover:brightness-110 xl:min-h-12 xl:px-6 xl:text-sm 2xl:min-h-[3.25rem] 2xl:px-7">
            {labels.booking}
            <Icon name="arrow" className="size-3 rtl:-scale-x-100" />
          </button>
          <button type="button" onClick={() => onOpenPanel('work')} className="min-h-11 rounded-[9px] bg-white/85 px-4 text-xs font-extrabold shadow-card hover:bg-white xl:min-h-12 xl:px-6 xl:text-sm 2xl:min-h-[3.25rem] 2xl:px-7">
            {labels.nav.work}
          </button>
        </div>

        <HeroArtwork />
      </section>
      <StudioStack locale={locale} />
      <ProcessTimeline labels={labels.process} />
    </>
  )
}
