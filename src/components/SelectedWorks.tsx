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
import './SelectedWorks.css'

const projects = [
  { id: 'kayar', category: 'app', fa: 'کایار', en: 'Kayar', images: [kayar2, kayar1], faDescription: 'پیش‌نمایش طراحی صفحات کایار.', enDescription: 'A preview of the Kayar page designs.' },
  { id: 'easy', category: 'app', fa: 'ایزی سورپرایز', en: 'Easy Surprise', images: [easy3, easy1, easy2, easy4], faDescription: 'طراحی صفحات و پنل مدیریت ایزی سورپرایز.', enDescription: 'Page designs and the administration dashboard for Easy Surprise.' },
  { id: 'plako', category: 'app', fa: 'پلاکو؛ دستیار هوشمند املاک', en: 'Plako · Real estate assistant', images: [plako], faDescription: 'رابط گفت‌وگو با دستیار هوشمند املاک پلاکو در مشاورینو.', enDescription: 'The conversational interface for Plako, Moshaverino’s real estate assistant.' },
  { id: 'codekilid', category: 'academy', fa: 'دوره‌های کد کلید', en: 'Code Kilid courses', images: [code2, code1], faDescription: 'طراحی صفحات دوره‌های آموزشی کد کلید در دسکتاپ و موبایل.', enDescription: 'Desktop and mobile course page designs for Code Kilid.' },
  { id: 'moshaverino', category: 'app', fa: 'مشاورینو', en: 'Moshaverino', images: [estate5, estate2, estate1, estate4, estate3], faDescription: 'طراحی صفحات و پنل مشاورینو برای مدیریت فایل‌های ملک و درخواست‌های مشتریان.', enDescription: 'Page and dashboard designs for managing property listings and customer requests in Moshaverino.' },
] as const

type Project = (typeof projects)[number]

const labels = {
  fa: { title: 'کارهایی که به آن‌ها افتخار می‌کنیم', all: 'همه پروژه‌ها', close: 'بستن پیش‌نمایش پروژه', preview: 'پیش‌نمایش پروژه', contact: 'شما هم پروژه‌ای در ذهن دارید؟', action: 'درباره پروژه‌تان صحبت کنیم', categories: { app: 'وب‌اپ و پلتفرم', store: 'فروشگاه آنلاین', brand: 'برند', health: 'درمانی', academy: 'آموزشی' } },
  en: { title: 'Work we’re proud of', all: 'All projects', close: 'Close project preview', preview: 'Project preview', contact: 'Have a project in mind?', action: 'Let’s talk about your project', categories: { app: 'Web app & platform', store: 'Online store', brand: 'Brand', health: 'Healthcare', academy: 'Education' } },
}

function ProjectArtwork({ project, locale }: { project: Project; locale: Locale }) {
  return <img src={project.images[0]} alt={project[locale]} className="work-artwork" loading="lazy" decoding="async" />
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
    <section id="selected-works" aria-labelledby="works-title" className="selected-works">
      <div className="works-heading">
        <div>
          <p className="works-eyebrow" dir="ltr" lang="en">[ 01 · SELECTED WORK ]</p>
          <h2 id="works-title">{text.title}<span className="text-brand">.</span></h2>
        </div>
        <a href="#selected-work-grid" className="works-all">{text.all}<Icon name="arrow" className="size-3 rtl:-scale-x-100" /></a>
      </div>

      <div id="selected-work-grid" className="works-grid">
        {projects.map((project, index) => (
          <button key={project.id} type="button" className={`work-card work-card--slot-${index + 1}`} onClick={() => showProject(project)} aria-haspopup="dialog">
            <span className="work-category">{text.categories[project.category]}</span>
            <ProjectArtwork project={project} locale={locale} />
            <div className="work-caption">
              <h3>{project[locale]}</h3>
              <span className="work-arrow"><Icon name="up" className="size-4 rtl:-scale-x-100" /></span>
            </div>
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="work-dialog" aria-labelledby="work-dialog-title" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        {selected && <div className="work-dialog-content">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-muted">{text.preview} · {text.categories[selected.category]}</p>
            <form method="dialog"><button type="submit" aria-label={text.close} className="grid size-10 place-items-center rounded-full bg-ink/5 hover:bg-brand/10"><Icon name="close" className="size-4" /></button></form>
          </div>
          <h2 id="work-dialog-title" className="mb-5 mt-3 text-2xl font-extrabold sm:text-3xl">{selected[locale]}</h2>
          {selected.images.length > 1 && <div className="work-gallery" role="group" aria-label={locale === 'fa' ? 'تصاویر پروژه' : 'Project screenshots'}>
            {selected.images.map((image, index) => <button key={image} type="button" className="work-thumbnail" aria-pressed={imageIndex === index} aria-label={`${selected[locale]} · ${locale === 'fa' ? 'تصویر' : 'Image'} ${index + 1}`} onClick={() => setImageIndex(index)}>
              <img src={image} alt="" loading="lazy" decoding="async" />
            </button>)}
          </div>}
          <a className="work-dialog-art" href={selected.images[imageIndex]} target="_blank" rel="noreferrer" aria-label={locale === 'fa' ? 'نمایش تصویر در اندازه اصلی' : 'Open full-size image'}>
            <img className="work-preview-image" src={selected.images[imageIndex]} alt={`${selected[locale]} · ${imageIndex + 1}`} />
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
