import { useRef, useState, type CSSProperties } from 'react'
import type { Locale } from '../copy'
import { Icon } from './Icon'
import './SelectedWorks.css'

const projects = [
  { id: 'giva', category: 'app', fa: 'اپ مشتریان سالن‌های گیوا', en: 'Giva salon customer app', crop: [898, 170, 465, 319], faDescription: 'نگاهی به طراحی اپ مشتریان سالن‌های زیبایی گیوا، با فضایی لطیف و رابطی متناسب با هویت برند.', enDescription: 'A preview of Giva’s salon customer app, with a soft visual palette and an interface shaped around the brand.' },
  { id: 'besima', category: 'store', fa: 'به سیما', en: 'Be Sima', crop: [545, 175, 310, 110], faDescription: 'طراحی فروشگاه آنلاین به سیما؛ نمایش محصولات در فضایی روشن با رنگ‌های گرم و دسته‌بندی‌های در دسترس.', enDescription: 'An online storefront with a bright layout, warm colors, and accessible product categories.' },
  { id: 'rastak', category: 'brand', fa: 'اکسیر تجارت رستاک', en: 'Exir Tejarat Rastak', crop: [545, 384, 310, 112], faDescription: 'طراحی وب‌سایت اکسیر تجارت رستاک، با هویت بصری صنعتی و ترکیب رنگ‌های سرمه‌ای و آبی.', enDescription: 'A website concept with an industrial visual identity and a deep navy and blue palette.' },
  { id: 'vaziran', category: 'health', fa: 'آکادمی وزیران', en: 'Vaziran Academy', crop: [1116, 596, 247, 106], faDescription: 'طراحی وب‌سایت آکادمی وزیران؛ ترکیبی از تصویرسازی شطرنج، فضای روشن و رنگ سبز.', enDescription: 'An academy website combining chess imagery, a light layout, and a fresh green palette.' },
  { id: 'negah', category: 'health', fa: 'بیمارستان چشم‌پزشکی نگاه', en: 'Negah Eye Hospital', crop: [828, 596, 247, 106], faDescription: 'طراحی وب‌سایت بیمارستان چشم‌پزشکی نگاه، با تمرکز بصری بر معرفی مجموعه و دسترسی به خدمات.', enDescription: 'A hospital website preview presenting the institution and providing clear access to its services.' },
  { id: 'attar', category: 'store', fa: 'عطربار', en: 'Atrbar', crop: [540, 596, 247, 106], faDescription: 'طراحی فروشگاه آنلاین عطربار؛ نمایش عطرها با رنگ‌های خنثی و چیدمانی آرام و مینیمال.', enDescription: 'A fragrance storefront featuring neutral colors and a calm, minimal product presentation.' },
] as const

type Project = (typeof projects)[number]

const labels = {
  fa: { title: 'کارهایی که به آن‌ها افتخار می‌کنیم', all: 'همه پروژه‌ها', close: 'بستن پیش‌نمایش پروژه', preview: 'پیش‌نمایش پروژه', contact: 'شما هم پروژه‌ای در ذهن دارید؟', action: 'درباره پروژه‌تان صحبت کنیم', categories: { app: 'وب‌اپ و پلتفرم', store: 'فروشگاه آنلاین', brand: 'برند', health: 'درمانی', academy: 'آموزشی' } },
  en: { title: 'Work we’re proud of', all: 'All projects', close: 'Close project preview', preview: 'Project preview', contact: 'Have a project in mind?', action: 'Let’s talk about your project', categories: { app: 'Web app & platform', store: 'Online store', brand: 'Brand', health: 'Healthcare', academy: 'Education' } },
}

function ProjectArtwork({ project }: { project: Project }) {
  const [x, y, width, height] = project.crop
  // Display only the relevant project artwork from the supplied reference.
  const style = {
    aspectRatio: `${width} / ${height}`,
    backgroundSize: `${1909 / width * 100}% ${841 / height * 100}%`,
    backgroundPosition: `${x / (1909 - width) * 100}% ${y / (841 - height) * 100}%`,
  } satisfies CSSProperties
  return <div aria-hidden="true" className="work-artwork" style={style} />
}

export function SelectedWorks({ locale, onContact }: { locale: Locale; onContact: () => void }) {
  const text = labels[locale]
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  function showProject(project: Project) {
    setSelected(project)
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
        {projects.map((project) => (
          <button key={project.id} type="button" className={`work-card work-card--${project.id}`} onClick={() => showProject(project)} aria-haspopup="dialog">
            <span className="work-category">{text.categories[project.id === 'vaziran' ? 'academy' : project.category]}</span>
            <ProjectArtwork project={project} />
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
            <p className="text-xs font-semibold text-muted">{text.preview} · {text.categories[selected.id === 'vaziran' ? 'academy' : selected.category]}</p>
            <form method="dialog"><button type="submit" aria-label={text.close} className="grid size-10 place-items-center rounded-full bg-ink/5 hover:bg-brand/10"><Icon name="close" className="size-4" /></button></form>
          </div>
          <h2 id="work-dialog-title" className="mb-5 mt-3 text-2xl font-extrabold sm:text-3xl">{selected[locale]}</h2>
          <div className="work-dialog-art"><ProjectArtwork project={selected} /></div>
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
