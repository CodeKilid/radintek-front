import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Locale } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'
import { members, type TeamMember } from '../data/members'
import { TeamPortrait } from './TeamPortrait'

const spotlightCopy = {
  fa: {
    title: 'آدم‌های پشت ایده‌ها',
    subtitle: 'هر چهره، یک نگاه تازه.',
    previous: 'عضو قبلی تیم',
    next: 'عضو بعدی تیم',
    choose: 'انتخاب عضو تیم',
    profile: 'معرفی عضو تیم',
    carousel: 'اسلایدر اعضای تیم',
    hint: 'با آدم‌هایی آشنا شوید که ایده‌ها را به واقعیت تبدیل می‌کنند.',
  },
  en: {
    title: 'The people behind the ideas',
    subtitle: 'Every face, a fresh perspective.',
    previous: 'Previous team member',
    next: 'Next team member',
    choose: 'Choose a team member',
    profile: 'Team member profile',
    carousel: 'Team carousel',
    hint: 'Get to know the people who turn ideas into something real.',
  },
}

export function TeamSpotlight({ locale }: { locale: Locale }) {
  const text = spotlightCopy[locale]
  const rtl = locale === 'fa'
  const [selectedIndex, setSelectedIndex] = useState(() => Math.max(0, members.findIndex(member => member.image)))
  const profileRef = useRef<HTMLElement>(null)
  const thumbnailsRef = useRef<HTMLUListElement>(null)
  const selected = members[selectedIndex]
  const leftNeighborCount = Math.floor((members.length - 1) / 2)
  const neighbors = Array.from({ length: members.length - 1 }, (_, index) => {
    const offset = index < leftNeighborCount ? index - leftNeighborCount : index - leftNeighborCount + 1
    return (selectedIndex + offset + members.length) % members.length
  })

  useEffect(() => {
    const list = thumbnailsRef.current
    if (!list) return

    const centerActiveThumbnail = () => {
      const active = list.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      if (!active || !list.clientWidth) return
      list.scrollTo({
        left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    }

    centerActiveThumbnail()
    const observer = new ResizeObserver(centerActiveThumbnail)
    observer.observe(list)
    return () => observer.disconnect()
  }, [selectedIndex])

  function select(index: number, focusProfile = false) {
    setSelectedIndex((index + members.length) % members.length)
    if (focusProfile) profileRef.current?.focus({ preventScroll: true })
  }

  function navigateWithKeyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const step = event.key === 'ArrowRight' ? 1 : -1
      select(selectedIndex + step, true)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      select(event.key === 'Home' ? 0 : members.length - 1, true)
    }
  }

  function thumbnail(member: TeamMember, index: number, mobile = false) {
    return (
      <button
        type="button"
        data-spotlight-thumbnail={member.id}
        aria-label={`${member.name[locale]} · ${member.role[locale]}`}
        aria-pressed={selectedIndex === index}
        aria-controls="team-spotlight-profile"
        className={`group/teammate relative shrink-0 touch-manipulation rounded-full border border-[#ded7e7] bg-white p-1 transition-[border-color,box-shadow] hover:border-brand/50 hover:shadow-[0_8px_24px_-12px_#6144e666] aria-pressed:border-brand aria-pressed:shadow-[0_0_0_3px_#6144e61a] motion-reduce:transition-none ${mobile ? 'size-12 sm:size-16' : 'size-[clamp(60px,6.2vw,88px)]'}`}
        onClick={event => select(index, !mobile && event.detail === 0)}
      >
        <TeamPortrait member={member} locale={locale} decorative className="rounded-full opacity-65 grayscale transition-[filter,opacity] duration-300 group-hover/teammate:opacity-100 group-hover/teammate:grayscale-0 group-focus-visible/teammate:opacity-100 group-focus-visible/teammate:grayscale-0 group-aria-pressed/teammate:opacity-100 group-aria-pressed/teammate:grayscale-0 motion-reduce:transition-none" />
      </button>
    )
  }

  return (
    <section id="team" aria-labelledby="team-spotlight-title" aria-roledescription={text.carousel} className="mx-auto max-w-320 scroll-mt-25 py-10 sm:py-16">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-white bg-[#fcfbfe] shadow-[0_20px_70px_-45px_#533c8850] sm:rounded-[36px]" onKeyDown={navigateWithKeyboard}>
        <div className="relative z-10 flex items-start justify-between gap-6 px-6 pt-8 sm:px-12 sm:pt-10">
          <div>
            <p dir="ltr" lang="en" className="mb-3 w-fit font-mono text-[9px] tracking-[1.6px] text-brand">[ 07 · A CLOSER LOOK ]</p>
            <h2 id="team-spotlight-title" className="max-w-75 text-balance text-[22px] leading-[1.45] font-bold tracking-[-.4px] sm:text-[26px]">{text.title}</h2>
            <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">{text.subtitle}</p>
          </div>
          <span aria-hidden="true" className="mt-1 hidden items-center gap-2 rounded-full border border-[#e9e3f0] bg-white/70 px-3 py-1.5 font-mono text-[10px] tracking-[1px] text-muted sm:inline-flex"><span className="size-1.5 rounded-full bg-brand/65" />RADIN TEK</span>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-37 z-0 overflow-hidden text-center sm:top-29">
          <p key={`${selected.id}-${locale}`} data-spotlight-backdrop-name className="whitespace-nowrap px-4 text-[clamp(64px,11vw,156px)] leading-[1.2] font-black tracking-[-3px] text-[#eeebf3] motion-safe:animate-[team-profile-enter_.35s_ease-out] sm:tracking-[-5px]">{selected.name[locale]}</p>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute top-24 left-1/2 z-1 aspect-square w-[min(100%,400px)] -translate-x-1/2 [mask-image:linear-gradient(#000_45%,transparent_95%)] sm:top-0 sm:w-[min(64%,600px)]">
          <div className="size-full bg-[#fcfbfe] [mask-image:radial-gradient(ellipse_65%_75%_at_50%_40%,#000_25%,transparent_73%)]">
            <div className="size-full opacity-30 grayscale">
              <TeamPortrait key={selected.id} member={selected} locale={locale} decorative className="motion-safe:animate-[team-profile-enter_.4s_ease-out]" />
            </div>
          </div>
        </div>

        <div className="relative z-5 mt-45 grid items-center gap-5 px-5 pb-10 sm:mt-55 sm:px-10 lg:mt-55 lg:grid-cols-[minmax(0,1fr)_300px_minmax(0,1fr)] lg:gap-6 lg:pb-20" dir="ltr">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(50%-40px)] hidden border-t border-dashed border-[#d8d0e2] lg:block" />

          <ul aria-label={text.choose} className="relative hidden items-center justify-around gap-2 lg:flex">
            {neighbors.slice(0, leftNeighborCount).map(index => <li key={members[index].id}>{thumbnail(members[index], index)}</li>)}
          </ul>

          <article id="team-spotlight-profile" ref={profileRef} tabIndex={0} aria-label={text.profile} className="relative mx-auto w-full max-w-75 rounded-[14px] border border-[#ece5f5] bg-white p-5 text-start shadow-[0_12px_40px_-15px_#7052b640]" dir={rtl ? 'rtl' : 'ltr'}>
            <div aria-live="polite" aria-atomic="true" className="motion-reduce:[&_*]:animate-none">
              <div key={selected.id} data-spotlight-profile-content className="relative motion-safe:animate-[team-profile-enter_.25s_ease-out]">
                <div className="absolute -top-10 start-0 size-20 overflow-hidden rounded-[10px] border-4 border-white bg-[#f0eaf8] shadow-[0_6px_18px_-8px_#4f32704d]">
                  <TeamPortrait member={selected} locale={locale} />
                </div>
                <div className="min-h-16 ps-24">
                  <h3 data-spotlight-name className="text-[19px] leading-[1.4] font-extrabold text-ink">{selected.name[locale]}</h3>
                  <p data-spotlight-role className="mt-1.5 text-xs leading-5 text-brand">{selected.role[locale]}</p>
                </div>
                <p data-spotlight-description className="mt-2 min-h-18 text-[13px] leading-[22px] text-muted">{selected.description[locale]}</p>
              </div>
            </div>

            <div className="mt-2 border-t border-[#eee8f5] pt-2.5">
              <p dir="ltr" className="w-fit font-mono text-xs text-[#8d849d]"><span data-spotlight-counter className="font-bold text-brand">{String(selectedIndex + 1).padStart(2, '0')}</span><span className="px-2 text-[#d0c7dc]">/</span>{String(members.length).padStart(2, '0')}</p>
            </div>

            <div dir="ltr" className={`absolute -bottom-5 ${rtl ? 'left-5' : 'right-5'} flex overflow-hidden rounded-full border border-[#7959ee] bg-brand text-white shadow-[0_6px_15px_-6px_#6144e699]`}>
              <button type="button" data-spotlight-previous aria-label={text.previous} aria-controls="team-spotlight-profile" className="grid h-10 w-12 place-items-center transition-colors hover:bg-white/15 motion-reduce:transition-none" onClick={() => select(selectedIndex - 1)}><Icon name="arrow" className="size-5 rotate-180" /></button>
              <span aria-hidden="true" className="my-2 w-px bg-white/25" />
              <button type="button" data-spotlight-next aria-label={text.next} aria-controls="team-spotlight-profile" className="grid h-10 w-12 place-items-center transition-colors hover:bg-white/15 motion-reduce:transition-none" onClick={() => select(selectedIndex + 1)}><Icon name="arrow" className="size-5" /></button>
            </div>
          </article>

          <ul aria-label={text.choose} className="relative hidden items-center justify-around gap-2 lg:flex">
            {neighbors.slice(leftNeighborCount).map(index => <li key={members[index].id}>{thumbnail(members[index], index)}</li>)}
          </ul>
        </div>

        <ul ref={thumbnailsRef} aria-label={text.choose} dir="ltr" className="relative z-10 mx-5 flex gap-3 overflow-x-auto px-1 pt-2 pb-4 [scrollbar-width:thin] [scrollbar-color:#d6c9ee_transparent] sm:mx-10 sm:justify-center lg:hidden">
          {members.map((member, index) => <li key={member.id} className="shrink-0">{thumbnail(member, index, true)}</li>)}
        </ul>
        <p className="relative z-10 px-6 pt-2 pb-8 text-center text-xs leading-6 text-muted sm:pb-10">{text.hint}</p>
      </div>
    </section>
  )
}
