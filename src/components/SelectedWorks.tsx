import { useRef, useState } from 'react'
import type { Locale } from '../copy'
import { Icon } from './Icon'
import kayar1 from '../assets/projects/kayar1.svg'
import kayar2 from '../assets/projects/kayar2.svg'
import easy1 from '../assets/projects/easysurprise1.png'
import easy2 from '../assets/projects/easysurprise2.png'
import easy3 from '../assets/projects/easysurprise3.png'
import easy4 from '../assets/projects/easysurprise4.png'
import plako from '../assets/projects/plako1.jpg'
import code1 from '../assets/projects/codekilidcourse1.svg'
import code2 from '../assets/projects/codekilidcourse2.svg'
import estate1 from '../assets/projects/realstate1.png'
import estate2 from '../assets/projects/realstate2.png'
import estate3 from '../assets/projects/realstate3.png'
import estate4 from '../assets/projects/realstate4.png'
import estate5 from '../assets/projects/realstate5.png'

const projects = [
  { id: 'codekilid', category: 'academy', fa: 'دوره‌های کد کلید', en: 'Code Kilid courses', images: [code2, code1], faDescription: 'طراحی صفحات دوره‌های آموزشی کد کلید در دسکتاپ و موبایل.', enDescription: 'Desktop and mobile course page designs for Code Kilid.' },
  { id: 'easy', category: 'app', fa: 'ایزی سورپرایز', en: 'Easy Surprise', images: [easy3, easy1, easy2, easy4], faDescription: 'طراحی صفحات و پنل مدیریت ایزی سورپرایز.', enDescription: 'Page designs and the administration dashboard for Easy Surprise.' },
  { id: 'plako', category: 'app', fa: 'پلاکو؛ دستیار هوشمند املاک', en: 'Plako · Real estate assistant', images: [plako], faDescription: 'رابط گفت‌وگو با دستیار هوشمند املاک پلاکو در مشاورینو.', enDescription: 'The conversational interface for Plako, Moshaverino’s real estate assistant.' },
  { id: 'kayar', category: 'app', fa: 'کایار', en: 'Kayar', images: [kayar2, kayar1], faDescription: 'پیش‌نمایش طراحی صفحات کایار.', enDescription: 'A preview of the Kayar page designs.' },
  { id: 'moshaverino', category: 'app', fa: 'مشاورینو', en: 'Moshaverino', images: [estate5, estate2, estate1, estate4, estate3], faDescription: 'طراحی صفحات و پنل مشاورینو برای مدیریت فایل‌های ملک و درخواست‌های مشتریان.', enDescription: 'Page and dashboard designs for managing property listings and customer requests in Moshaverino.' },
] as const

const cardLayouts = [
  "[grid-column:1_/_8] [grid-row:1_/_3] [&_img]:w-[calc(100%_-_28px)] [&_img]:mt-11.5 [&_img]:mb-auto [&_img]:[aspect-ratio:1.15] [&>div]:min-h-23 [&_h3]:text-[clamp(22px,_2vw,_31px)] max-[768px]:col-span-full max-[768px]:row-auto max-[768px]:[&_img]:w-[92%] max-[768px]:[&_img]:max-w-135 max-[768px]:[&_img]:mt-9",
  "[grid-column:8_/_13] [grid-row:1] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:8_/_13] [grid-row:2] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:1_/_7] max-[768px]:col-auto max-[768px]:row-auto",
  "[grid-column:7_/_13] max-[768px]:col-auto max-[768px]:row-auto"
]

type Project = (typeof projects)[number]

const labels = {
  fa: { title: 'کارهایی که به آن‌ها افتخار می‌کنیم', all: 'همه پروژه‌ها', close: 'بستن پیش‌نمایش پروژه', preview: 'پیش‌نمایش پروژه', contact: 'شما هم پروژه‌ای در ذهن دارید؟', action: 'درباره پروژه‌تان صحبت کنیم', categories: { app: 'وب‌اپ و پلتفرم', store: 'فروشگاه آنلاین', brand: 'برند', health: 'درمانی', academy: 'آموزشی' } },
  en: { title: 'Work we’re proud of', all: 'All projects', close: 'Close project preview', preview: 'Project preview', contact: 'Have a project in mind?', action: 'Let’s talk about your project', categories: { app: 'Web app & platform', store: 'Online store', brand: 'Brand', health: 'Healthcare', academy: 'Education' } },
}

function ProjectArtwork({ project, locale }: { project: Project; locale: Locale }) {
  return <img src={project.images[0]} alt={project[locale]} className="group-hover/work:scale-[1.025] block shrink-0 w-[calc(100%_-_40px)] [aspect-ratio:16_/_9] mt-9 mx-auto mb-0 object-cover object-top rounded-[10px] [transition:transform_.45s] max-[768px]:w-[calc(100%_-_20px)] max-[768px]:mt-7 max-[768px]:rounded-[6px] max-[421px]:w-[calc(100%_-_32px)] motion-reduce:transition-none" loading="lazy" decoding="async" />
}

export function SelectedWorks({ locale, onContact }: { locale: Locale; onContact: () => void }) {
  const text = labels[locale]
  const [selected, setSelected] = useState<Project | null>(null)
  const [imageIndex, setImageIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)

  function showProject(project: Project) {
    setSelected(project)
    setImageIndex(0)
    dialog.current?.showModal()
  }

  return (
    <section id="selected-works" aria-labelledby="works-title" className="max-w-280 my-0 mx-auto pt-[clamp(48px,_6vw,_96px)] px-0 pb-24 scroll-mt-25 max-[768px]:pb-14">
      <div className="flex items-end justify-between gap-6 mb-[clamp(28px,_4vw,_56px)] [&_h2]:text-[clamp(26px,_3.6vw,_52px)] [&_h2]:font-black [&_h2]:leading-[1.3] [&_h2]:tracking-[-1.2px] [&_h2]:text-balance max-[768px]:items-start max-[768px]:gap-4 max-[768px]:[&_h2]:max-w-90 max-[421px]:flex-wrap max-[421px]:gap-3">
        <div>
          <p className="text-brand font-[monospace] text-[10px] tracking-[1.8px] text-start w-fit mb-4 max-[768px]:text-[8px] max-[768px]:tracking-[1px] max-[768px]:mb-2.5" dir="ltr" lang="en">[ 05 · SELECTED WORK ]</p>
          <h2 id="works-title">{text.title}<span className="text-brand">.</span></h2>
        </div>
        <a href="#selected-work-grid" className="inline-flex items-center justify-center gap-2 shrink-0 border border-[#dcd5e9] rounded-full py-[13px] px-4.5 text-[12px] [transition:background_.2s,_border-color_.2s] hover:bg-white hover:border-brand max-[768px]:text-[10px] max-[768px]:py-2.5 max-[768px]:px-3 max-[768px]:mt-7 max-[421px]:mt-0">{text.all}<Icon name="arrow" className="size-3 rtl:-scale-x-100" /></a>
      </div>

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

      <dialog data-project-preview ref={dialog} className="w-[min(760px,_calc(100%_-_32px))] max-h-[calc(100dvh_-_40px)] m-auto border-0 rounded-[24px] p-0 bg-canvas text-ink overscroll-contain backdrop:bg-[#100c21aa] backdrop:[backdrop-filter:blur(7px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-labelledby="work-dialog-title" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        {selected && <div className="p-[clamp(20px,_4vw,_36px)]">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-muted">{text.preview} · {text.categories[selected.category]}</p>
            <form method="dialog"><button type="submit" aria-label={text.close} className="grid size-10 place-items-center rounded-full bg-ink/5 hover:bg-brand/10"><Icon name="close" className="size-4" /></button></form>
          </div>
          <h2 id="work-dialog-title" className="mb-5 mt-3 text-2xl font-extrabold sm:text-3xl">{selected[locale]}</h2>
          {selected.images.length > 1 && <div className="flex gap-2.5 mb-4 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label={locale === 'fa' ? 'تصاویر پروژه' : 'Project screenshots'}>
            {selected.images.map((image, index) => <button key={image} type="button" className="[flex:0_0_88px] h-16 overflow-hidden border-[2px] border-transparent rounded-[8px] bg-[#e7e1f3] [transition:border-color_.2s] aria-pressed:border-brand [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_img]:object-top" aria-pressed={imageIndex === index} aria-label={`${selected[locale]} · ${locale === 'fa' ? 'تصویر' : 'Image'} ${index + 1}`} onClick={() => setImageIndex(index)}>
              <img src={image} alt="" loading="lazy" decoding="async" />
            </button>)}
          </div>}
          <a className="block overflow-hidden rounded-[16px] bg-[#151122]" href={selected.images[imageIndex]} target="_blank" rel="noreferrer" aria-label={locale === 'fa' ? 'نمایش تصویر در اندازه اصلی' : 'Open full-size image'}>
            <img className="block w-full max-h-[60dvh] object-contain" src={selected.images[imageIndex]} alt={`${selected[locale]} · ${imageIndex + 1}`} />
          </a>
          <a href={selected.images[imageIndex]} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-brand underline underline-offset-4">{locale === 'fa' ? 'نمایش تصویر در اندازه اصلی' : 'View full-size image'}</a>
          <p className="mt-5 text-sm leading-8 text-muted">{locale === 'fa' ? selected.faDescription : selected.enDescription}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
            <p className="text-sm font-bold">{text.contact}</p>
            <button type="button" className="rounded-full bg-brand px-5 py-3 text-sm font-bold text-white hover:brightness-110" onClick={() => { dialog.current?.close(); onContact() }}>{text.action}</button>
          </div>
        </div>}
      </dialog>
    </section>
  )
}
