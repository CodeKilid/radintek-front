import { useEffect } from 'react'
import type { Locale, Panel, SiteCopy } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'
import { ProjectPreview } from '../components/ProjectPreview'
import { projectCopy, projects } from '../data/projects'

const pageCopy = {
  fa: { title: 'همه‌ی محصولات', back: 'بازگشت به نمونه‌کارها', details: 'مشاهدهٔ پروژه' },
  en: { title: 'All products', back: 'Back to selected work', details: 'View project' },
}

type ProductsPageProps = {
  locale: Locale
  labels: SiteCopy
  onOpenPanel: (panel: Panel) => void
}

export function ProductsPage({ locale, labels, onOpenPanel }: ProductsPageProps) {
  const text = pageCopy[locale]
  const { categories } = projectCopy[locale]

  useEffect(() => {
    document.title = `${text.title} | ${labels.brand}`
  }, [text.title, labels.brand])

  return (
    <section aria-labelledby="products-title" className="mx-auto max-w-[64rem] pt-[clamp(2rem,4vw,4rem)] pb-[clamp(4rem,8vw,7rem)]">
      <a href="/#selected-works" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand/15 bg-white/65 px-3.5 text-sm font-bold text-brand hover:bg-white hover:border-brand/50">
        <Icon name="arrow" className="size-4 -scale-x-100 rtl:scale-x-100" />
        {text.back}
      </a>
      <div className="mt-4 mb-8 flex items-center gap-4 sm:mt-5 sm:mb-10 sm:gap-6">
        <span aria-hidden="true" className="h-px flex-1 bg-linear-to-l from-brand/40 to-transparent rtl:bg-linear-to-r" />
        <h1 id="products-title" className="text-center text-[clamp(1.9rem,5vw,3.75rem)] leading-[1.25] font-black text-ink">
          {text.title}<span aria-hidden="true" className="text-brand">.</span>
        </h1>
        <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-brand/40 to-transparent rtl:bg-linear-to-l" />
      </div>

      <ProjectPreview locale={locale} onContact={() => onOpenPanel('contact')}>
        {showProject => (
          <ul className="grid gap-4 md:gap-5">
            {projects.map((project, index) => (
              <li key={project.id} id={project.id} className="group/product scroll-mt-24">
                <article className="relative isolate flex flex-col gap-1 overflow-hidden rounded-[24px] border border-[#4c3a69] bg-[#171320] p-2 text-[#f5f0ff] shadow-card before:pointer-events-none before:absolute before:inset-y-[24%] before:start-0 before:w-0.5 before:rounded-e-full before:bg-[#a281ff] before:shadow-[0_0_16px_#a281ff] before:content-[''] md:min-h-[226px] md:flex-row md:gap-2 md:group-even/product:flex-row-reverse md:group-even/product:before:start-auto md:group-even/product:before:end-0 md:group-even/product:before:rounded-s-full [background-image:radial-gradient(ellipse_at_50%_-45%,#4a376e,transparent_80%)]">
                  <div className="relative aspect-[2/1] overflow-hidden rounded-[17px] border border-white/12 bg-[#2b2041] md:aspect-auto md:w-[37%] md:shrink-0">
                    <img src={project.images[0]} alt="" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/product:scale-[1.025]" />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#171320]/35 to-transparent" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col items-start px-4 pt-3 pb-3.5 sm:px-6 md:p-5 lg:px-7">
                    <span className="rounded-full border border-[#ad90ff]/40 bg-[#6144a9]/50 px-2.5 py-1 text-[11px] leading-none font-bold text-[#e2d4ff]">
                      {categories[project.category]}
                    </span>
                    <h2 className="mt-2.5 text-xl leading-snug font-extrabold sm:text-2xl">{project[locale]}</h2>
                    <p className="mt-1.5 max-w-[52ch] pb-3.5 text-sm leading-7 text-[#cbc1dd]">{locale === 'fa' ? project.faDescription : project.enDescription}</p>
                    <button type="button" aria-haspopup="dialog" aria-label={`${text.details} · ${project[locale]}`} onClick={() => showProject(project)} className="mt-auto inline-flex min-h-10 items-center gap-2 rounded-full border border-[#ad90ff]/45 bg-white/5 px-3.5 text-sm font-bold text-[#e9ddff] hover:border-[#ad90ff] hover:bg-[#6144a9]/55 focus-visible:outline-[#c5abff]">
                      {text.details}<Icon name="arrow" className="size-4 rtl:-scale-x-100" />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </ProjectPreview>
    </section>
  )
}
