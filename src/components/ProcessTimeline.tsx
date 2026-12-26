import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { SiteCopy } from '../copy'
import { ProcessIllustration } from './ProcessIllustration'

const numberLabel = (index: number) => String(index + 1).padStart(2, '0')

function ProcessSlide({ labels, stage }: { labels: SiteCopy['process']; stage: number }) {
  const { headline, description } = labels.steps[stage]

  return (
    <article className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
      <div>
        <p className="flex items-center gap-3 text-sm font-bold text-brand">
          <span>{labels.label}</span>
          <span aria-hidden="true" className="h-px w-5 bg-brand/35" />
          <span dir="ltr" className="font-[system-ui] text-xs font-medium tabular-nums">{numberLabel(stage)} / {String(labels.steps.length).padStart(2, '0')}</span>
        </p>
        <h2 className="mt-4 max-w-3xl text-pretty text-[clamp(2rem,4.7cqw,4rem)] leading-[1.2] font-black">
          {headline}<span className="text-brand">.</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base lg:mt-6">{description}</p>
      </div>
      <ProcessIllustration labels={labels} stage={stage} />
    </article>
  )
}

export function ProcessTimeline({ labels }: { labels: SiteCopy['process'] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const panel = panelRef.current
    if (!section || !panel) return

    let frame = 0

    function update() {
      if (!section || !panel) return
      const panelStyle = getComputedStyle(panel)
      if (panelStyle.position !== 'sticky') return

      const { top, height } = section.getBoundingClientRect()
      const start = parseFloat(panelStyle.top)
      const travel = Math.max(1, height - panel.offsetHeight)
      setProgress(Math.max(0, Math.min(1, (start - top) / travel)))
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(section)
    resizeObserver.observe(panel)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    update()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  const position = progress * labels.steps.length
  const activeStage = Math.min(labels.steps.length - 1, Math.floor(position + 0.001))

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label={labels.label}
      className="mx-auto max-w-7xl lg:motion-safe:[@media(min-height:700px)]:min-h-[170svh]"
    >
      <div className="divide-y divide-brand/15 px-1 pt-6 pb-12 sm:px-4 lg:motion-safe:[@media(min-height:700px)]:hidden">
        {labels.steps.map(({ title }, index) => (
          <div key={title} className="py-9">
            <ProcessSlide labels={labels} stage={index} />
          </div>
        ))}
      </div>

      <div
        ref={panelRef}
        className="hidden min-h-[calc(100svh-5.5rem)] flex-col justify-center gap-10 pt-8 pb-12 lg:motion-safe:[@media(min-height:700px)]:sticky lg:motion-safe:[@media(min-height:700px)]:top-[5.5rem] lg:motion-safe:[@media(min-height:700px)]:flex"
      >
        <div key={activeStage} className="process-slide min-h-72 xl:min-h-80">
          <ProcessSlide labels={labels} stage={activeStage} />
        </div>

        <ol className="grid grid-cols-3">
          {labels.steps.map(({ title }, index) => {
            const reached = index <= activeStage
            const fill = Math.max(0, Math.min(1, position - index))

            return (
              <li key={title} aria-current={index === activeStage ? 'step' : undefined} className="relative min-w-0 pe-8 pt-6">
                {index < labels.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-1.5 top-1.5 h-px w-full bg-brand/20"
                    style={{ '--process-fill': `${fill * 100}%` } as CSSProperties}
                  >
                    <span className="absolute start-0 top-0 h-full w-(--process-fill) bg-brand" />
                  </span>
                )}
                <span aria-hidden="true" className={`absolute start-0 top-0 size-3 rounded-full border transition-colors ${reached ? 'border-brand bg-brand ring-4 ring-brand/10' : 'border-brand/25 bg-canvas'}`} />
                <span aria-hidden="true" dir="ltr" className={`block w-fit font-[system-ui] text-5xl leading-none font-light tabular-nums transition-colors xl:text-6xl ${reached ? 'text-brand' : 'text-[#aaa0bc]'}`}>
                  {numberLabel(index)}
                </span>
                <span className="mt-3 block text-lg font-extrabold">{title}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
