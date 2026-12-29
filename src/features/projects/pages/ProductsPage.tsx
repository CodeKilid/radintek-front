import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import type { Locale, Panel, SiteCopy } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'
import { ProjectPreview } from '../components/ProjectPreview'
import { projectCopy, projects, type Project } from '../data/projects'

const pageCopy = {
  fa: {
    title: 'همه‌ی محصولات', back: 'بازگشت به نمونه‌کارها', details: 'مشاهدهٔ پروژه',
    images: 'تصویر', readTime: 'دقیقه مطالعه', comment: 'نظر', comments: 'نظرها', bookmark: 'نشانک',
    commentPrompt: 'نظر شما', submitComment: 'ثبت نظر', noComments: 'هنوز نظری ثبت نشده است.',
    commentStorage: 'نظرها در همین مرورگر ذخیره می‌شوند.',
  },
  en: {
    title: 'All products', back: 'Back to selected work', details: 'View project',
    images: 'screenshots', readTime: 'min to read', comment: 'comment', comments: 'Comments', bookmark: 'Bookmark',
    commentPrompt: 'Your comment', submitComment: 'Add comment', noComments: 'No comments yet.',
    commentStorage: 'Comments are saved in this browser.',
  },
}

type ProjectActivity = { bookmarked: boolean; comments: string[] }
type ActivityByProject = Partial<Record<Project['id'], ProjectActivity>>
const activityKey = 'radintek-project-activity'
const emptyActivity: ProjectActivity = { bookmarked: false, comments: [] }

function readActivity(): ActivityByProject {
  try {
    const stored = JSON.parse(localStorage.getItem(activityKey) ?? '{}') as ActivityByProject | null
    const activity: ActivityByProject = {}
    for (const { id } of projects) {
      const entry = stored?.[id]
      if (entry && typeof entry.bookmarked === 'boolean' && Array.isArray(entry.comments)) {
        activity[id] = { bookmarked: entry.bookmarked, comments: entry.comments.filter(comment => typeof comment === 'string') }
      }
    }
    return activity
  } catch {
    return {}
  }
}

const actionClass = 'relative z-10 inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-bold hover:text-white focus-visible:outline-[#c5abff]'

type ProductsPageProps = {
  locale: Locale
  labels: SiteCopy
  onOpenPanel: (panel: Panel) => void
}

export function ProductsPage({ locale, labels, onOpenPanel }: ProductsPageProps) {
  const text = pageCopy[locale]
  const { categories } = projectCopy[locale]
  const [activity, setActivity] = useState(readActivity)
  const [commentProject, setCommentProject] = useState<Project | null>(null)
  const commentsDialog = useRef<HTMLDialogElement>(null)
  const numbers = new Intl.NumberFormat(locale)
  const openComments = commentProject ? activity[commentProject.id]?.comments ?? [] : []

  useEffect(() => {
    document.title = `${text.title} | ${labels.brand}`
  }, [text.title, labels.brand])

  useEffect(() => {
    try {
      localStorage.setItem(activityKey, JSON.stringify(activity))
    } catch {
      // The controls still work during this visit if browser storage is unavailable.
    }
  }, [activity])

  useLayoutEffect(() => {
    if (commentProject) commentsDialog.current?.showModal()
  }, [commentProject])

  function toggleBookmark(id: Project['id']) {
    setActivity(current => {
      const entry = current[id] ?? emptyActivity
      return { ...current, [id]: { ...entry, bookmarked: !entry.bookmarked } }
    })
  }

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!commentProject) return
    const { id } = commentProject
    const comment = String(new FormData(event.currentTarget).get('comment') ?? '').trim()
    if (!comment) return

    setActivity(current => {
      const entry = current[id] ?? emptyActivity
      return { ...current, [id]: { ...entry, comments: [...entry.comments, comment] } }
    })
    event.currentTarget.reset()
  }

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
          <ul className="mx-auto grid w-full max-w-[919px] gap-5 px-[9px]">
            {projects.map((project, index) => {
              const { bookmarked, comments } = activity[project.id] ?? emptyActivity
              const description = locale === 'fa' ? project.faDescription : project.enDescription
              const readMinutes = Math.max(1, Math.ceil(description.split(/\s+/).length / 200))
              const imageLabel = locale === 'en' && project.images.length === 1 ? 'screenshot' : text.images
              const commentLabel = locale === 'en' && comments.length !== 1 ? text.comments.toLowerCase() : text.comment

              return (
                <li key={project.id} id={project.id} className="group/product scroll-mt-24">
                  <article
                    dir="ltr"
                    className={[
                      'relative isolate grid gap-2 rounded-[14px] border border-[#fafafa33] p-2 text-[#fbf8ff] shadow-[0_14px_28px_-16px_#2c1c4966] bg-[linear-gradient(150deg,#30283b,#211d28_68%)]',
                      '[grid-template-areas:"art"_"copy"] md:grid-cols-[minmax(0,1fr)_34.2%] md:[grid-template-areas:"copy_art"] md:gap-4',
                      'before:absolute before:inset-y-[18.8%] before:-left-2.5 before:w-[9px] before:bg-[#9c8baf] before:[clip-path:polygon(100%_0,0_8%,0_92%,100%_100%)]',
                      'md:group-even/product:grid-cols-[34.2%_minmax(0,1fr)] md:group-even/product:[grid-template-areas:"art_copy"]',
                      'md:group-even/product:before:-right-2.5 md:group-even/product:before:left-auto md:group-even/product:before:-scale-x-100 md:group-even/product:before:bg-[#a578dc]',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        'pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-30',
                        '[background-image:radial-gradient(circle_at_5px_7px,#fff8_0.4px,transparent_0.85px),radial-gradient(circle_at_13px_23px,#fff6_0.45px,transparent_0.95px),radial-gradient(circle_at_19px_11px,#fffc_0.35px,transparent_0.8px),radial-gradient(circle_at_23px_15px,#fff7_0.45px,transparent_0.9px)]',
                        '[background-size:17px_19px,23px_29px,31px_23px,37px_31px] [mask-image:linear-gradient(black,#0003_48%,black)]',
                      ].join(' ')}
                    />
                    <div className="relative aspect-square overflow-hidden rounded-[9px] bg-[#191523] [grid-area:art] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_14%,#201c2666_62%,#18151dee)]">
                      <img src={project.images[0]} alt="" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 size-full object-cover object-top" />
                    </div>
                    <div className="flex min-w-0 flex-col px-3 pt-[11px] pb-3 [grid-area:copy] md:px-[19px] md:pt-4 md:pb-[9px]" dir={locale === 'fa' ? 'rtl' : 'ltr'}>
                      <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5">
                        <span className="rounded-full bg-[linear-gradient(100deg,#7a29b7,#9a48d2)] px-2.5 py-1 text-[13px] leading-4 font-bold tracking-wide text-white uppercase">
                          {categories[project.category]}
                        </span>
                        <span className="text-sm font-semibold text-[#d3c9df]">{numbers.format(project.images.length)} {imageLabel}</span>
                      </div>
                      <h2 className="mt-4 text-[clamp(1.25rem,2.4vw,1.5rem)] leading-tight font-extrabold">
                        <button type="button" aria-haspopup="dialog" aria-label={`${text.details} · ${project[locale]}`} onClick={() => showProject(project)} className="rounded-sm text-start after:absolute after:inset-0 after:z-1 hover:text-[#efe0ff] focus-visible:outline-[#c5abff]">
                          {project[locale]}
                        </button>
                      </h2>
                      <p className="mt-1.5 max-w-[62ch] pb-3 text-base leading-[1.35] text-[#eee7f5]">{description}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-[clamp(14px,3.2vw,32px)] gap-y-1 text-[#b7adbf]">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                          <Icon name="hourglass" className="size-6 shrink-0" />
                          {numbers.format(readMinutes)} {text.readTime}
                        </span>
                        <button type="button" aria-haspopup="dialog" aria-label={`${numbers.format(comments.length)} ${commentLabel} · ${project[locale]}`} onClick={() => setCommentProject(project)} className={actionClass}>
                          <Icon name="comment" className="size-6 shrink-0" />
                          {numbers.format(comments.length)} {commentLabel}
                        </button>
                        <button type="button" aria-label={`${text.bookmark} · ${project[locale]}`} aria-pressed={bookmarked} onClick={() => toggleBookmark(project.id)} className={`${actionClass} aria-pressed:text-[#d4adff]`}>
                          <Icon name={bookmarked ? 'bookmark' : 'bookmarkAdd'} fill={bookmarked ? 'currentColor' : 'none'} className="size-6 shrink-0" />
                          {text.bookmark}
                        </button>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </ProjectPreview>

      <dialog id="product-comments" ref={commentsDialog} onClose={() => setCommentProject(null)} aria-labelledby="product-comments-title" className="m-auto max-h-[85dvh] w-[min(30rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-white bg-canvas p-5 text-ink shadow-card backdrop:bg-ink/60 sm:p-6">
        {commentProject && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="product-comments-title" className="text-xl font-extrabold">{text.comments}</h2>
                <p className="mt-1 text-sm text-muted">{commentProject[locale]}</p>
              </div>
              <form method="dialog">
                <button type="submit" aria-label={labels.close} className="grid size-9 place-items-center rounded-full bg-white hover:bg-brand/10">
                  <Icon name="close" className="size-4" />
                </button>
              </form>
            </div>
            <div className="my-4" aria-live="polite">
              {openComments.length ? (
                <ul className="grid gap-2">
                  {openComments.map((comment, index) => (
                    <li key={index} dir="auto" className="rounded-lg bg-white p-3 text-sm wrap-break-word whitespace-pre-wrap">{comment}</li>
                  ))}
                </ul>
              ) : <p className="text-sm text-muted">{text.noComments}</p>}
            </div>
            <form onSubmit={addComment} className="grid gap-2.5">
              <label htmlFor="product-comment" className="text-sm font-bold">{text.commentPrompt}</label>
              <textarea id="product-comment" name="comment" required maxLength={500} rows={3} dir="auto" className="w-full rounded-xl border border-brand/20 bg-white p-3 text-base" />
              <p className="text-xs text-muted">{text.commentStorage}</p>
              <button type="submit" className="justify-self-start rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white hover:brightness-110">{text.submitComment}</button>
            </form>
          </>
        )}
      </dialog>
    </section>
  )
}
