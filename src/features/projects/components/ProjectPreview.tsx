import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Locale } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'
import { projectCopy, type Project } from '../data/projects'

type ProjectPreviewProps = {
  locale: Locale
  onContact: () => void
  children: (showProject: (project: Project) => void) => ReactNode
}

export function ProjectPreview({ locale, onContact, children }: ProjectPreviewProps) {
  const text = projectCopy[locale]
  const [selected, setSelected] = useState<Project | null>(null)
  const [imageIndex, setImageIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  function showProject(project: Project) {
    setSelected(project)
    setImageIndex(0)
  }

  return (
    <>
      {children(showProject)}
      <dialog data-project-preview ref={dialog} className="w-[min(760px,_calc(100%_-_32px))] max-h-[calc(100dvh_-_40px)] m-auto border-0 rounded-[24px] p-0 bg-canvas text-ink overscroll-contain backdrop:bg-[#100c21aa] backdrop:[backdrop-filter:blur(7px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-labelledby="work-dialog-title" onClose={() => setSelected(null)} onClick={(event) => {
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
    </>
  )
}
