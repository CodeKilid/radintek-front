import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Locale } from '../../../app/i18n/copy'
import radinLogo from '../../../assets/radin-logo-128.webp'
import { Icon } from '../../../components/Icon'
import { members, teamCopy } from '../data/members'

type OpenProfile = {
  id: string
  source: 'hover' | 'focus' | 'press'
  shift: number
  width: number
  placement: 'above' | 'below'
}

export function TeamOrbit({ locale }: { locale: Locale }) {
  const text = teamCopy[locale]
  const stageRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [profile, setProfile] = useState<OpenProfile | null>(null)
  const running = visible && !paused && !profile

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!profile) return
    const memberId = profile.id

    function dismissOutside(event: PointerEvent) {
      const member = stageRef.current?.querySelector(`[data-team-member="${memberId}"]`)
      if (event.target instanceof Node && !member?.contains(event.target)) setProfile(null)
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setProfile(null)
    }

    function dismissOnResize() { setProfile(null) }

    document.addEventListener('pointerdown', dismissOutside, true)
    document.addEventListener('keydown', dismissOnEscape)
    window.addEventListener('resize', dismissOnResize)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true)
      document.removeEventListener('keydown', dismissOnEscape)
      window.removeEventListener('resize', dismissOnResize)
    }
  }, [profile])

  function openProfile(id: string, source: OpenProfile['source'], element: HTMLElement) {
    const stage = stageRef.current?.getBoundingClientRect()
    if (!stage) return
    const portrait = element.getBoundingClientRect()
    const width = Math.min(288, stage.width - 16)
    const center = portrait.left + portrait.width / 2
    const cardCenter = Math.max(stage.left + width / 2 + 8, Math.min(center, stage.right - width / 2 - 8))

    setProfile({ id, source, width, shift: cardCenter - center, placement: portrait.top - 200 < stage.top ? 'below' : 'above' })
  }

  return (
    <section id="team" aria-labelledby="team-title" className="relative mx-auto max-w-320 scroll-mt-25 py-10 sm:py-16">
      <div className="relative z-1 text-center">
        <p dir="ltr" lang="en" className="mb-4 font-mono text-[10px] tracking-[1.8px] text-brand">[ 07 · OUR PEOPLE ]</p>
        <h2 id="team-title" className="text-balance text-[clamp(28px,4vw,54px)] leading-[1.4] font-black tracking-[-1px]">
          {text.titleStart}{' '}<span className="text-brand">{text.brand}</span>{text.titleEnd && <> {text.titleEnd}</>}
        </h2>
        <p className="mx-auto mt-3 max-w-125 text-pretty px-2 text-sm leading-7 text-muted sm:text-base">{text.subtitle}</p>
      </div>

      <div ref={stageRef} data-team-stage data-running={running} className="relative isolate mx-auto mt-3 h-[440px] w-full max-w-260 [--member-size:clamp(64px,11vw,132px)] sm:mt-6 sm:h-[clamp(500px,54vw,650px)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] inset-y-[14%] rounded-[50%] border border-[#a58be8] before:absolute before:top-0 before:left-1/2 before:size-2.5 before:-translate-1/2 before:rounded-full before:bg-brand before:shadow-[0_0_0_5px_#f5f2fd] before:content-[''] after:absolute after:top-full after:left-1/2 after:size-2.5 after:-translate-1/2 after:rounded-full after:bg-brand after:shadow-[0_0_0_5px_#f5f2fd] after:content-['']" />
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 grid size-[clamp(176px,30vw,340px)] -translate-1/2 place-items-center rounded-full bg-brand/[.035]">
          <div className="grid size-[78%] place-items-center rounded-full bg-brand/5"><div className="size-[76%] rounded-full border border-brand/8 bg-brand/5" /></div>
        </div>

        <div className="pointer-events-none absolute top-1/2 left-1/2 flex size-[clamp(108px,18vw,200px)] -translate-1/2 flex-col items-center justify-center gap-2 rounded-full border-[3px] border-white bg-[radial-gradient(circle_at_35%_10%,#8b64f1,#32156b_85%)] shadow-[0_18px_40px_-12px_#6738b85c] sm:gap-3">
          <img src={radinLogo} width="72" height="72" alt="" className="size-[38%] rounded-[24%] shadow-[0_3px_15px_#250c4730]" />
          <span className="text-[clamp(16px,2.4vw,28px)] leading-none font-extrabold text-white">{text.brand}</span>
        </div>

        <ul aria-label={text.people} className="absolute inset-0" dir="ltr">
          {members.map((member, index) => {
            const active = profile?.id === member.id
            const cardId = `team-profile-${member.id}`
            return (
              <li key={member.id} data-team-member={member.id} data-active={active}
                className="absolute top-0 left-0 size-(--member-size) [offset-path:ellipse(38%_36%_at_50%_50%)] [offset-distance:var(--orbit-start)] [offset-rotate:0deg] [offset-anchor:50%_50%] data-[active=true]:z-10 motion-safe:animate-[team-orbit_100s_linear_infinite]"
                style={{ '--orbit-start': `${index / members.length * 100}%`, animationPlayState: running ? 'running' : 'paused' } as CSSProperties}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse' && profile?.source !== 'press') openProfile(member.id, 'hover', event.currentTarget)
                }}
                onPointerLeave={() => setProfile(current => current?.id === member.id && current.source === 'hover' ? null : current)}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setProfile(current => current?.id === member.id && current.source === 'focus' ? null : current)
                }}
              >
                <div id={cardId} role="region" aria-labelledby={`${cardId}-name`} hidden={!active} dir={locale === 'fa' ? 'rtl' : 'ltr'} data-placement={profile?.placement}
                  className="absolute left-1/2 -translate-x-1/2 rounded-[22px] border border-[#e7dbfa] bg-[#fefcff] px-5 text-start shadow-[0_16px_40px_-12px_#44248040] data-[placement=above]:bottom-[calc(50%-12px)] data-[placement=above]:origin-bottom data-[placement=above]:pt-6 data-[placement=above]:pb-[calc(var(--member-size)/2+28px)] data-[placement=below]:top-[calc(50%-12px)] data-[placement=below]:origin-top data-[placement=below]:pt-[calc(var(--member-size)/2+28px)] data-[placement=below]:pb-6 motion-safe:animate-[team-profile-enter_.18s_ease-out]"
                  style={{ width: profile?.width, left: `calc(50% + ${active ? profile.shift : 0}px)` }}
                >
                  <button type="button" aria-label={text.close} className="absolute top-2 end-2 grid size-7 place-items-center rounded-full text-muted hover:bg-brand/8 hover:text-brand" onClick={() => setProfile(null)}><Icon name="close" className="size-3" /></button>
                  <p className="pe-3 text-xs font-bold text-brand">{member.role[locale]}</p>
                  <h3 id={`${cardId}-name`} className="mt-1 text-xl leading-8 font-extrabold text-ink">{member.name[locale]}</h3>
                  <p id={`${cardId}-description`} className="mt-2 text-[13px] leading-6 text-muted">{member.description[locale]}</p>
                </div>

                <button type="button" data-team-trigger aria-label={`${member.name[locale]} · ${member.role[locale]}`} aria-expanded={active} aria-controls={cardId} aria-describedby={active ? `${cardId}-description` : undefined}
                  className="relative z-1 block size-full touch-manipulation rounded-full border-4 border-white bg-[#ebe3f6] p-1 shadow-[0_0_0_1px_#c7adef,0_10px_24px_-8px_#7249ba40] transition-[box-shadow,background-color] duration-200 hover:bg-brand/15 aria-expanded:bg-brand/15 aria-expanded:shadow-[0_0_0_2px_#8a5ae7,0_12px_28px_-8px_#7249ba66] motion-reduce:transition-none"
                  onFocus={event => { if (event.currentTarget.matches(':focus-visible')) openProfile(member.id, 'focus', event.currentTarget) }}
                  onClick={event => {
                    if (active && profile.source === 'press') setProfile(null)
                    else openProfile(member.id, 'press', event.currentTarget)
                  }}
                >
                  <span role="img" aria-label={member.name[locale]} className="block size-full rounded-full bg-cover bg-center" style={{ backgroundImage: `url("${member.image.src}")`, backgroundPosition: member.image.position, backgroundSize: member.image.size }} />
                  <span aria-hidden="true" className="absolute right-0 bottom-0 grid size-5 place-items-center rounded-full border-2 border-white bg-brand text-[13px] leading-none text-white sm:size-6">{active ? '−' : '+'}</span>
                </button>

                <span aria-hidden="true" dir={locale === 'fa' ? 'rtl' : 'ltr'} className={`pointer-events-none absolute top-full left-1/2 mt-2 hidden -translate-x-1/2 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-center text-[11px] leading-5 font-bold whitespace-nowrap text-ink shadow-[0_4px_14px_-6px_#6842ac22] sm:block ${active ? 'invisible' : ''}`}>{member.role[locale]}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="relative z-1 -mt-2 flex flex-col items-center gap-4 text-center sm:mt-6">
        <p className="text-xs leading-6 text-muted sm:text-sm">{text.hint}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" aria-pressed={paused} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-4 text-xs font-semibold text-muted hover:border-brand/40 hover:text-brand motion-reduce:hidden" onClick={() => setPaused(current => !current)}>
            <svg viewBox="0 0 16 16" fill="currentColor" className="size-3" aria-hidden="true">{paused ? <path d="M4 2.5v11L13 8Z" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" />}</svg>
            {paused ? text.resume : text.pause}
          </button>
          <a href="#project-configurator" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand/40 px-5 text-sm font-bold text-brand hover:bg-brand/5">{text.together}<Icon name="arrow" className="size-3.5 rtl:-scale-x-100" /></a>
        </div>
      </div>
    </section>
  )
}
