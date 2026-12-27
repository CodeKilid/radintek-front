import { useEffect, useId, useRef, useState } from 'react'
import panel from '../../../assets/process-workflow-panel.webp'

const rearRoute = 'M 114 91 C 60 105 3 139 18 168 C 34 197 99 203 161 201 C 234 199 290 188 342 207'
const frontRoute = 'M 342 207 C 391 224 403 251 377 274 C 345 302 263 290 182 309 C 135 320 96 335 85 350'
const routeClasses = "motion-safe:[stroke-dasharray:1] fill-none [stroke-linecap:round]"
const rearRouteClasses = `${routeClasses} motion-safe:[stroke-dashoffset:calc(1px_*_(1_-_clamp(0,_var(--workflow-progress)_/_.38,_1)))]`
const frontRouteClasses = `${routeClasses} motion-safe:[stroke-dashoffset:calc(1px_*_(1_-_clamp(0,_(var(--workflow-progress)_-_.38)_/_.32,_1)))]`

export function ProcessWorkflow() {
  const id = useId()
  const art = useRef<SVGSVGElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = art.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      setPlaying(entry.intersectionRatio >= 0.4)
    }, { threshold: 0.4 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={art}
      viewBox="0 18 410 344"
      className="motion-safe:animate-[workflow-sequence_5s_linear_infinite_paused] motion-safe:data-[playing=true]:[animation-play-state:running] relative w-[98%]"
      data-playing={playing ? 'true' : undefined}
    >
      <defs>
        <linearGradient id={`${id}-track`} x1="0%" y1="0%" x2="95%" y2="100%">
          <stop offset="0" stopColor="#c1a8ff" />
          <stop offset=".43" stopColor="#6740bf" />
          <stop offset=".74" stopColor="#d2bbff" />
          <stop offset="1" stopColor="#8960de" />
        </linearGradient>
        <radialGradient id={`${id}-node`} cx="40%" cy="28%" r="77%">
          <stop stopColor="#f4eaff" />
          <stop offset=".26" stopColor="#ac8aee" />
          <stop offset=".63" stopColor="#6d42ba" />
          <stop offset="1" stopColor="#482382" />
        </radialGradient>
        <linearGradient id={`${id}-edge`} x1="0%" y1="10%" x2="20%" y2="100%">
          <stop stopColor="#dec8ff" />
          <stop offset=".48" stopColor="#8c63d4" />
          <stop offset="1" stopColor="#5933a4" />
        </linearGradient>
        <linearGradient id={`${id}-tile`} x1="6%" y1="0%" x2="95%" y2="100%">
          <stop stopColor="#a783ee" />
          <stop offset=".44" stopColor="#7145c9" />
          <stop offset="1" stopColor="#8e63e4" />
        </linearGradient>
      </defs>

      <path d={rearRoute} pathLength="1" className={rearRouteClasses} stroke={`url(#${id}-track)`} strokeWidth="8" />
      <path d={rearRoute} pathLength="1" className={rearRouteClasses} stroke="#f3e8ff" strokeOpacity=".7" strokeWidth="1.25" />
      <circle className="motion-safe:opacity-[clamp(0,_(var(--workflow-progress)_-_var(--node-start))_/_.08,_1)] motion-safe:[--node-start:.10]" cx="39" cy="127" r="9" fill={`url(#${id}-node)`} stroke="#e6d3ff" strokeWidth="1.2" />

      <image href={panel} x="80" y="33" width="270" height="291" />

      <g className="motion-safe:[--seat-progress:clamp(0,_(var(--workflow-progress)_-_.70)_/_.30,_1)] motion-safe:[--seat-offset:calc(1_-_var(--seat-progress))] motion-safe:opacity-[clamp(0,_var(--seat-progress)_*_4,_1)] motion-safe:[transform-box:fill-box] motion-safe:[transform-origin:center] motion-safe:[transform:translate(calc(-43px_*_var(--seat-offset)),_calc(26px_*_var(--seat-offset)))_scale(calc(1_+_.14_*_var(--seat-offset)))]">
        <path d="M181 113.5L225 126.9Q232 129 232 138V250Q232 259.7 224.8 257.5L180 243.8Q173.8 241.9 173.8 234V122Q173.8 111.3 181 113.5Z" fill={`url(#${id}-edge)`} />
        <path d="M182.5 115L224.8 128Q231 130 231 138V249.8Q231 257.8 225 256L183 243Q177 241.1 177 234V122Q177 113.3 182.5 115Z" fill={`url(#${id}-tile)`} stroke="#e3c9ff" strokeWidth=".9" />
        <path d="M182.5 116L225 129" fill="none" stroke="#f6eaff" strokeWidth="1" strokeLinecap="round" />
      </g>

      <path d={frontRoute} pathLength="1" className={frontRouteClasses} stroke={`url(#${id}-track)`} strokeWidth="8" />
      <path d={frontRoute} pathLength="1" className={frontRouteClasses} stroke="#f3e8ff" strokeOpacity=".75" strokeWidth="1.25" />
      <circle className="motion-safe:opacity-[clamp(0,_(var(--workflow-progress)_-_var(--node-start))_/_.08,_1)] motion-safe:[--node-start:.50]" cx="385" cy="262" r="10" fill={`url(#${id}-node)`} stroke="#e6d3ff" strokeWidth="1.2" />
      <circle className="motion-safe:opacity-[clamp(0,_(var(--workflow-progress)_-_var(--node-start))_/_.08,_1)] motion-safe:[--node-start:.62]" cx="174" cy="311" r="9" fill={`url(#${id}-node)`} stroke="#e6d3ff" strokeWidth="1.2" />
    </svg>
  )
}
