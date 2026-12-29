import { projects, projectCopy, type Project } from '../data/projects'
import { ProjectPreview } from './ProjectPreview'
import type { Locale } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'

const cardLayouts = [
  "[grid-column:1_/_8] [grid-row:1_/_3] [&_img]:w-[calc(100%_-_28px)] [&_img]:mt-11.5 [&_img]:mb-auto [&_img]:[aspect-ratio:1.15] [&>div]:min-h-23 [&_h3]:text-[clamp(22px,_2vw,_31px)] max-[768px]:col-span-full max-[768px]:row-auto max-[768px]:[&_img]:w-[92%] max-[768px]:[&_img]:max-w-135 max-[768px]:[&_img]:mt-9",
  "[grid-column:8_/_13] [grid-row:1] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:8_/_13] [grid-row:2] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:1_/_7] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:7_/_13] max-[768px]:col-auto max-[768px]:row-auto"
]

function ProjectArtwork({ project, locale }: { project: Project; locale: Locale }) {
  return <img src={project.images[0]} alt={project[locale]} className="group-hover/work:scale-[1.025] block shrink-0 w-[calc(100%_-_40px)] [aspect-ratio:16_/_9] mt-9 mx-auto mb-0 object-cover object-top rounded-[10px] [transition:transform_.45s] max-[768px]:w-[calc(100%_-_20px)] max-[768px]:mt-7 max-[768px]:rounded-[6px] max-[421px]:w-[calc(100%_-_32px)] motion-reduce:transition-none" loading="lazy" decoding="async" />
}

export function SelectedWorks({ locale, onContact }: { locale: Locale; onContact: () => void }) {
  const text = projectCopy[locale]
  return (
    <section id="selected-works" aria-labelledby="works-title" className="max-w-280 my-0 mx-auto pt-[clamp(48px,_6vw,_96px)] px-0 pb-24 scroll-mt-25 max-[768px]:pb-14">
      <div className="flex items-end justify-between gap-6 mb-[clamp(28px,_4vw,_56px)] [&_h2]:text-[clamp(26px,_3.6vw,_52px)] [&_h2]:font-black [&_h2]:leading-[1.3] [&_h2]:tracking-[-1.2px] [&_h2]:text-balance max-[768px]:items-start max-[768px]:gap-4 max-[768px]:[&_h2]:max-w-90 max-[421px]:flex-wrap max-[421px]:gap-3">
        <div>
          <p className="text-brand font-[monospace] text-[10px] tracking-[1.8px] text-start w-fit mb-4 max-[768px]:text-[8px] max-[768px]:tracking-[1px] max-[768px]:mb-2.5" dir="ltr" lang="en">[ 05 · SELECTED WORK ]</p>
          <h2 id="works-title">{text.title}<span className="text-brand">.</span></h2>
        </div>
        <a href="/products" className="inline-flex items-center justify-center gap-2 shrink-0 border border-[#dcd5e9] rounded-full py-[13px] px-4.5 text-[12px] [transition:background_.2s,_border-color_.2s] hover:bg-white hover:border-brand max-[768px]:text-[10px] max-[768px]:py-2.5 max-[768px]:px-3 max-[768px]:mt-7 max-[421px]:mt-0">{text.all}<Icon name="arrow" className="size-3 rtl:-scale-x-100" /></a>
      </div>

      <ProjectPreview locale={locale} onContact={onContact}>
        {showProject => (
          <div id="selected-work-grid" className="grid grid-cols-12 gap-4 scroll-mt-6 max-[768px]:grid-cols-2 max-[768px]:gap-3 max-[421px]:grid-cols-[minmax(0,_1fr)]">
            {projects.map((project, index) => (
              <button key={project.id} type="button" className={`group/work relative isolate flex flex-col justify-end min-w-0 overflow-hidden rounded-[24px] [background:radial-gradient(ellipse_at_60%_-30%,_#493b83,_transparent_70%),_#100f17] text-white text-start [transition:transform_.25s,_box-shadow_.25s] hover:[transform:translateY(-4px)] hover:shadow-[0_15px_32px_-15px_#35245b75] focus-visible:outline-offset-[5px] max-[768px]:rounded-[18px] max-[421px]:[grid-column:1] motion-reduce:transition-none ${cardLayouts[index]}`} onClick={() => showProject(project)} aria-haspopup="dialog">
                <span className="absolute z-3 top-3 start-3 py-1.5 px-[11px] border border-[#ffffff20] rounded-full bg-[#171323e8] text-[11px] leading-[1.4] max-[768px]:text-[9px] max-[768px]:top-2 max-[768px]:start-2 max-[768px]:py-[5px] max-[768px]:px-2">{text.categories[project.category]}</span>
                <ProjectArtwork project={project} locale={locale} />
                <div className="relative z-2 flex items-center justify-between gap-2.5 min-h-17.5 pt-3 px-4.5 pb-4 before:content-[''] before:pointer-events-none before:absolute before:-z-1 before:[inset:-50px_0_0] before:[background:linear-gradient(transparent,_#100f17_60%)] [&_h3]:text-[clamp(16px,_1.4vw,_21px)] [&_h3]:font-extrabold [&_h3]:leading-[1.5] max-[768px]:min-h-16.5 max-[768px]:pt-2 max-[768px]:px-3 max-[768px]:pb-3 max-[768px]:[&_h3]:text-[14px] max-[421px]:[&_h3]:text-[18px]">
                  <h3>{project[locale]}</h3>
                  <span className="group-hover/work:bg-brand group-hover/work:border-brand grid place-items-center w-10.5 h-10.5 shrink-0 border border-[#ffffff38] rounded-full bg-[#ffffff10] [transition:background_.2s,_border-color_.2s] max-[768px]:w-8 max-[768px]:h-8 motion-reduce:transition-none"><Icon name="up" className="size-4 rtl:-scale-x-100" /></span>
                </div>
              </button>
            ))}
          </div>
        )}
      </ProjectPreview>
    </section>
  )
}
